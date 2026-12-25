// node scripts/cek-kunci.mjs                -> cek file terkunci
// node scripts/cek-kunci.mjs kunci <file..> -> kunci file yang sudah di-approve
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const db = 'docs/kunci.json'
const locks = existsSync(db) ? JSON.parse(readFileSync(db, 'utf8')) : {}
const hash = (f) =>
  existsSync(f) ? createHash('sha256').update(readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex') : 'hilang'
const [cmd, ...files] = process.argv.slice(2)

if (cmd === 'kunci') {
  for (const f of files) {
    if (!existsSync(f)) throw new Error(`File tidak ada: ${f}`)
    locks[f] = hash(f)
  }
  writeFileSync(db, JSON.stringify(locks, null, 2) + '\n')
  console.log('Terkunci:', Object.keys(locks).join(', '))
} else {
  const changed = Object.keys(locks).filter((f) => hash(f) !== locks[f])
  if (changed.length) {
    console.error('DILARANG: file yang sudah di-approve berubah:\n- ' + changed.join('\n- '))
    process.exit(1)
  }
  console.log(`Aman, ${Object.keys(locks).length} file terkunci tidak berubah.`)
}
