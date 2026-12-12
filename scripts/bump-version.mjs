#!/usr/bin/env node
/**
 * HuGo-Web Versioning Helper (x.y.z)
 * - Default (`node scripts/bump-version.mjs` or `--patch`): increments z (x.y.z -> x.y.(z+1))
 * - Increase build (`node scripts/bump-version.mjs --build`): increments y and resets z to 0 (x.y.z -> x.(y+1).0)
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const versionPath = path.join(root, 'VERSION')
const pkgPath = path.join(root, 'package.json')

const raw = fs.readFileSync(versionPath, 'utf8').trim()
const parts = raw.split('.').map(Number)
if (parts.length !== 3 || parts.some((n) => Number.isNaN(n) || n < 0)) {
  console.error(`Invalid VERSION format "${raw}". Expected x.y.z`)
  process.exit(1)
}

let [major, minor, patch] = parts
const isBuildBump = process.argv.includes('--build')

if (isBuildBump) {
  minor += 1
  patch = 0
} else {
  patch += 1
}

const nextVersion = `${major}.${minor}.${patch}`
fs.writeFileSync(versionPath, `${nextVersion}\n`, 'utf8')

if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  pkg.version = nextVersion
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
}

console.log(`${raw} -> ${nextVersion}`)
