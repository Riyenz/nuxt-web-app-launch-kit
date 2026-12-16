import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const SHOT = fileURLToPath(new URL('./shot.mjs', import.meta.url))
const VIEWPORT = '1280x747'
const JPEG_QUALITY = '80'
const OUT_DIR = 'public/landing'
const RELABELS = [
  'QA Owner=>Maya Reyes',
  'Good afternoon, QA=>Good morning, Maya',
  'Good evening, QA=>Good morning, Maya',
  'Good morning, QA=>Good morning, Maya',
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
    '--quality', JPEG_QUALITY,
    '--reduced-motion',
    ...RELABELS.flatMap(pair => ['--relabel', pair]),
    ...mode.flags,
    ...extraArgs
  ]
  const { status } = spawnSync(process.execPath, args, { stdio: 'inherit' })
  if (status !== 0) process.exit(status ?? 1)
}
