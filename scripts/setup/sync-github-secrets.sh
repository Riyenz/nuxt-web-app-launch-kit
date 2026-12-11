#!/usr/bin/env bash
set -euo pipefail

if ! command -v gh &>/dev/null; then
  echo "Error: gh CLI not found. Install from: https://cli.github.com"
  exit 1
fi

if ! gh auth status &>/dev/null; then
  echo "Error: Not logged into gh CLI. Run: gh auth login"
  exit 1
fi

if [ ! -f .env ]; then
  echo "Error: .env file not found. Run: cp .env.example .env"
  exit 1
fi

# Print the value .env assigns to $1, with surrounding quotes removed. A later line wins.
# No associative arrays: macOS ships bash 3.2, which has none.
env_value() {
  local wanted="$1" found="" line trimmed value
  while IFS= read -r line || [ -n "$line" ]; do
    trimmed="${line#"${line%%[![:space:]]*}"}"
    [[ -z "$trimmed" || "$trimmed" == \#* ]] && continue
    if [[ "$trimmed" =~ ^([^=]+)=(.*)$ ]] && [ "${BASH_REMATCH[1]}" = "$wanted" ]; then
      value="${BASH_REMATCH[2]}"
      value="${value%\"}"
      value="${value#\"}"
      value="${value%\'}"
      value="${value#\'}"
      found="$value"
    fi
  done < .env
  printf '%s' "$found"
}

# The build and e2e jobs sign in to Clerk, and preview-db.yml deletes a Neon branch when a
# pull request closes. Nothing else in CI needs a secret: the Vercel build reads its own
# variables from Vercel, not from here.
SECRETS=(
  NUXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  NUXT_CLERK_SECRET_KEY
  NEON_PROJECT_ID
  NEON_API_KEY
)

echo "Syncing secrets to GitHub Actions..."
echo ""

synced=0
skipped=0

for secret in "${SECRETS[@]}"; do
  value="$(env_value "$secret")"
  if [ -n "$value" ]; then
    printf "  Setting %-30s" "$secret..."
    # On stdin, not --body: a command-line argument is visible to every process on the machine.
    printf '%s' "$value" | gh secret set "$secret"
    echo "done"
    ((synced++)) || true
  else
    echo "  Skipping $secret (not set in .env)"
    ((skipped++)) || true
  fi
done

echo ""
echo "Done: $synced secret(s) synced, $skipped skipped."
echo ""
echo "View secrets at: $(gh repo view --json url -q .url)/settings/secrets/actions"
