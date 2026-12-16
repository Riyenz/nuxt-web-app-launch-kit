# App Screenshots (`pnpm shot`)

One command turns a code change into a picture of that change in the running app:

```bash
pnpm shot dashboard
# .shots/owner-dashboard.png
```

It exists because the slow part of "show me the change" was never the screenshot. It
was booting a server, signing in, and clicking from the landing page to the
screen. All three are cached or named here, so a warm capture takes a few seconds.

## Let the subagent do it

`.claude/agents/screenshot.md` defines a `screenshot` subagent that runs on a fast
model. Taking a screenshot is one deterministic command, so it does not need the main
model. Ask it in plain words — "the dashboard as the owner, desktop and mobile" — and
it returns the file paths, what each shot shows, and the timings.

Drive `pnpm shot` yourself when the screenshot is one step inside a longer task, or when
a new screen has to be added to the `SCREENS` map first.

## Usage

```bash
pnpm shot <screen|path> [more ...] [options]
```

`screen` is a name from `pnpm shot --list`. Anything starting with `/` is treated as a
path, so a screen that has no name yet still works. Several targets share one browser
and one server.

```bash
pnpm shot landing dashboard                    # two screens, one run
pnpm shot /app/dashboard                       # any path
pnpm shot dashboard --mobile --dark            # phone, dark mode
pnpm shot dashboard --responsive               # desktop + mobile in one run
```

## Options

| Option | What it does |
|---|---|
| `--as <role>` | `owner` (default) or `anon` for the signed-out visitor |
| `--size <WxH>` | Viewport, default `1440x900` |
| `--mobile` | 390x844 with a touch profile |
| `--responsive` | Capture each screen twice: `-desktop.png` and `-mobile.png` |
| `--dark` | Dark mode |
| `--reduced-motion` | Ask the page for reduced motion, so animations show their resting state at once |
| `--full` | Full page instead of the viewport |
| `--clip <selector>` | Screenshot one element, e.g. `--clip "[role=dialog]"` |
| `--do <action>` | Act before the shot; repeatable, runs in order |
| `--relabel <a=>b>` | Replace the text `a` with `b` just before the shot; repeatable |
| `--name <basename>` | Output file name |
| `--quality <1-100>` | Write a JPEG at this quality instead of a PNG |
| `--out <dir>` | Output directory, default `.shots` |
| `--port <n>` / `--base-url <url>` | Choose the port, or point at a server you already run |
| `--fresh` | Sign in again instead of reusing the cached session |
| `--list` / `--status` / `--stop` | Screens; server and session state; stop the server |

### `--do` actions

`click:<selector>` `text:<visible text>` `fill:<selector>=<value>` `press:<key>`
`type:<text>` `hover:<selector>` `wait:<selector>` `scroll:<selector>` `sleep:<ms>`

```bash
pnpm shot dashboard --do "click:button[aria-label^='Notifications']" --clip "[role=dialog]"
pnpm shot dashboard --do "click:[role=tab]:has-text('Orders')" --name orders-chart
```

### `--relabel`

Swaps text in every text node and pre-filled field after the actions and just before the
shot, so text a click revealed is covered too. For a hand-out or mockup where the seeded
name and address would be wrong:

```bash
pnpm shot dashboard --relabel 'Alice Johnson=>Maria Santos' --relabel 'alice@example.com=>maria@tindahan.ph'
```

## What it costs

Every run prints its own timings, so read those rather than trusting a number here.
Roughly: a cold run pays for the dev server (~10-30s, more on a first-ever boot with an
empty `.nuxt` cache) plus one sign-in per role. Both then serve every later shot for
the rest of the session. A warm capture is one page load, so extra screens in the same
run cost a few seconds each.

## What it handles for you

- **Dev server.** Reuses this working copy's server if it is up, otherwise starts one on
  a free port from 4180 and leaves it running for the next shot. The lock file records
  the directory, because another checkout's server answers on its port exactly like ours.
- **Sessions.** Each role signs in once through `/api/auth/sign-in/email`, the same call
  the E2E setup makes. Its cookies are stored in `.shots/auth/<role>.json` and replayed
  for 6 hours. `--fresh` re-mints the session.
- **A clean frame.** The Nuxt devtools badge is hidden, the color mode is fixed before
  first paint so a dark shot has no light flash, skeletons are waited out, and the locale
  and timezone are pinned (`LOCALE` / `TIMEZONE` at the top of `scripts/shot.mjs`).

Everything lands in `.shots/`, which is gitignored. A screenshot that ships (docs,
marketing) gets copied out and edited.

## Adding a screen or a role

Screens live in the `SCREENS` map at the top of `scripts/shot.mjs`. Add one whenever a
screenshot needs clicks to reach it — that click sequence is the part worth saving.
Roles come from `tests/e2e/helpers/qa-accounts.mjs`, shared with the E2E suite. The first
sign-in creates the account in the local database the app runs on. See [Test Accounts](test-accounts.md).
