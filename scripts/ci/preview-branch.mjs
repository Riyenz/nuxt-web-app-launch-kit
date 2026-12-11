const NEON_API = 'https://console.neon.tech/api/v2'

export const PERMANENT_BRANCHES = ['production', 'development']
export const BRANCH_LIMIT = 10

export const RESERVED_PREFIXES = ['sw-', 'local-']

export const SHARED_DATABASE_REFS = ['develop']

export function isPreviewBranchName(name) {
  return !PERMANENT_BRANCHES.includes(name) && !RESERVED_PREFIXES.some(prefix => name.startsWith(prefix))
}

function isOwnedPreview(branch, parent) {
  return branch.parent_id === parent.id && !branch.default && !branch.protected
}

export async function neonFetch(path, apiKey, options = {}) {
  const maxRetries = 3

  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    const response = await fetch(`${NEON_API}${path}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        ...options.headers
      }
    })

    if (response.ok || (response.status === 404 && options.allow404)) {
      return response
    }

    const isRetryable = response.status >= 500 || response.status === 429 || response.status === 423

    if (attempt < maxRetries && isRetryable) {
      await new Promise(resolve => setTimeout(resolve, attempt * 1000))
      continue
    }

    throw new Error(`Neon API ${options.method || 'GET'} ${path} returned ${response.status}: ${await response.text()}`)
  }
}

export async function listBranches(projectId, apiKey) {
  const response = await neonFetch(`/projects/${projectId}/branches`, apiKey)
  const { branches } = await response.json()

  return branches
}

export function getPreviewBranchName(gitRef) {
  return gitRef
}

function formatSlotError(branches) {
  const previews = branches.filter(branch => isPreviewBranchName(branch.name))
  const reserved = branches.filter(branch => !isPreviewBranchName(branch.name))

  return [
    `Neon has no free branch slot: the plan allows ${BRANCH_LIMIT} branches and ${branches.length} exist.`,
    '',
    `Preview databases (${previews.length}):`,
    previews.map(branch => `  - ${branch.name}`).join('\n') || '  (none)',
    '',
    `Permanent and reserved (${reserved.length}):`,
    reserved.map(branch => `  - ${branch.name}`).join('\n') || '  (none)',
    '',
    'Merge or close a pull request to release its database, then redeploy. Nothing was deleted.'
  ].join('\n')
}

export async function resolvePreviewBranch(projectId, apiKey, gitRef, parentBranchName) {
  const branchName = getPreviewBranchName(gitRef)

  if (!isPreviewBranchName(branchName) || branchName === parentBranchName) {
    throw new Error(
      `Refusing to use "${branchName}" as a preview database: that name is permanent or reserved. `
      + 'Rename the git branch.'
    )
  }

  const branches = await listBranches(projectId, apiKey)
  const parent = branches.find(branch => branch.name === parentBranchName)

  if (!parent) {
    throw new Error(`Parent branch "${parentBranchName}" not found in project ${projectId}`)
  }

  const existing = branches.find(branch => branch.name === branchName)

  if (existing) {
    if (!isOwnedPreview(existing, parent)) {
      throw new Error(
        `Refusing to use "${branchName}" as a preview database: it is not a preview branch of `
        + `"${parentBranchName}". Rename the git branch.`
      )
    }

    return { branch: existing, isCreated: false }
  }

  if (branches.length >= BRANCH_LIMIT) {
    throw new Error(formatSlotError(branches))
  }

  const response = await neonFetch(`/projects/${projectId}/branches`, apiKey, {
    method: 'POST',
    body: JSON.stringify({
      branch: { name: branchName, parent_id: parent.id },
      endpoints: [{ type: 'read_write' }]
    })
  })
  const { branch } = await response.json()

  return { branch, isCreated: true }
}

export async function getConnectionString(projectId, apiKey, branchId) {
  const response = await neonFetch(
    `/projects/${projectId}/connection_uri?branch_id=${branchId}&database_name=neondb&role_name=neondb_owner&pooled=false`,
    apiKey
  )
  const { uri } = await response.json()

  return uri
}

export async function deletePreviewBranch(projectId, apiKey, gitRef, parentBranchName) {
  const branchName = getPreviewBranchName(gitRef)

  if (SHARED_DATABASE_REFS.includes(branchName)) {
    return null
  }

  if (!isPreviewBranchName(branchName) || branchName === parentBranchName) {
    throw new Error(`Refusing to delete "${branchName}": that name is permanent or reserved`)
  }

  const branches = await listBranches(projectId, apiKey)
  const branch = branches.find(candidate => candidate.name === branchName)

  if (!branch) {
    return null
  }

  const parent = branches.find(candidate => candidate.name === parentBranchName)

  if (!parent || !isOwnedPreview(branch, parent)) {
    throw new Error(`Refusing to delete "${branchName}": it is not a preview branch of "${parentBranchName}"`)
  }

  await neonFetch(`/projects/${projectId}/branches/${branch.id}`, apiKey, {
    method: 'DELETE',
    allow404: true
  })

  return branch.name
}
