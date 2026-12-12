import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const SHOT = fileURLToPath(new URL('./shot.mjs', import.meta.url))
const VIEWPORT = '1280x747'
const OUT_DIR = 'public/landing'
const RELABELS = [
  'QA Owner=>Maya Reyes',
  'Good afternoon=>Good morning',
  'Good evening=>Good morning',
  ', QA=>, Maya',
  'QO=>MR'
]
const COLOR_MODES = [
  { name: 'light', flags: [] },
  { name: 'dark', flags: ['--dark'] }
]

const extraArgs = process.argv.slice(2)

for (const mode of COLOR_MODES) {
  const args = [
    SHOT,
    'dashboard',
    '--size', VIEWPORT,
    '--out', OUT_DIR,
    '--name', `dashboard-${mode.name}`,
    '--do', 'sleep:7500',
    ...RELABELS.flatMap(pair => ['--relabel', pair]),
    ...mode.flags,
    ...extraArgs
  ]
  const { status } = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (status !== 0) process.exit(status ?? 1)
}
