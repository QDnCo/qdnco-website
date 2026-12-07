import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const ROOT = path.resolve(import.meta.dirname, '..')

test('backlog is valid and ids are unique', () => {
  const b = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/editorial/backlog.json'), 'utf8'))
  const ids = b.items.map((i) => i.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const i of b.items) assert.ok(['india', 'uae'].includes(i.country), i.id)
})

test('every published post passes the gate', () => {
  const p = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/editorial/published.json'), 'utf8'))
  for (const post of p.posts) {
    const file = path.join(ROOT, post.file)
    assert.ok(fs.existsSync(file), `${post.file} missing`)
    execFileSync('node', ['scripts/content-engine/check-post.mjs', file], { cwd: ROOT, stdio: 'pipe' })
  }
})

test('hook lets non-commit commands through', () => {
  const out = execFileSync('node', ['scripts/content-engine/hook-pre-commit.mjs'], { cwd: ROOT, input: JSON.stringify({ tool_input: { command: 'ls' } }) })
  assert.equal(String(out), '')
})
