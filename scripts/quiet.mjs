#!/usr/bin/env node

import { spawn } from 'node:child_process'

const [, , label, command, ...args] = process.argv

if (!command) {
  console.error('quiet.mjs: missing command (usage: quiet.mjs <label> <command> [args...])')
  process.exit(1)
}

const chunks = []
const started = Date.now()

const child = spawn(command, args, {
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: false
})

child.stdout.on('data', function collectStdout(chunk) {
  chunks.push(chunk)
})

child.stderr.on('data', function collectStderr(chunk) {
  chunks.push(chunk)
})

child.on('error', function onError(error) {
  process.stderr.write(`${label}: failed to start — ${error.message}\n`)
  process.exit(1)
})

child.on('close', function onClose(code, signal) {
  const seconds = ((Date.now() - started) / 1000).toFixed(1)

  if (code === 0) {
    process.stdout.write(`✓ ${label} passed (${seconds}s)\n`)
    process.exit(0)
  }

  const reason = signal ? `killed by ${signal}` : `exit ${code}`
  process.stdout.write(`✗ ${label} failed (${reason}, ${seconds}s) — output below:\n`)
  process.stdout.write(Buffer.concat(chunks))
  process.exit(code ?? 1)
})
