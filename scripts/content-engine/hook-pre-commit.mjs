#!/usr/bin/env node
/* Claude Code PreToolUse hook (Bash). Before any `git commit`, run the post
   quality gate on newly added posts. Exit 2 blocks the commit and shows why. */
import { execFileSync } from 'node:child_process'
import path from 'node:path'
let input = ''
process.stdin.on('data', (c) => (input += c))
process.stdin.on('end', () => {
  let cmd = ''
  try { cmd = JSON.parse(input)?.tool_input?.command || '' } catch { process.exit(0) }
  if (!/\bgit\b[^\n]*\bcommit\b/.test(cmd)) process.exit(0)
  const root = path.resolve(import.meta.dirname, '../..')
  try {
    execFileSync('node', ['scripts/content-engine/check-post.mjs', '--staged'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' })
    process.exit(0)
  } catch (e) {
    process.stderr.write(`Blocked: a staged post failed the quality gate.\n${e.stdout || ''}${e.stderr || ''}`)
    process.exit(2)
  }
})
