import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
const origin = new URL(siteUrl).origin
const isProduction = origin === 'https://www.caitlinhawley.com'
const output = new URL('../.output/public/', import.meta.url)

for (const [file, route] of [
  ['index.html', '/'],
  ['resume/index.html', '/resume/'],
  ['200.html'],
  ['404.html'],
]) {
  const html = readFileSync(new URL(file, output), 'utf8')
  const head = html.slice(0, html.indexOf('</head>'))
  const robotsTags = head.match(/<meta\b[^>]*\bname="robots"[^>]*>/gi) ?? []
  const hasNoindex = robotsTags.some(tag => /\bcontent="[^"]*\bnoindex\b[^"]*"/i.test(tag))

  assert.equal(hasNoindex, !isProduction, `${file}: unexpected indexing policy for ${origin}`)

  if (route) {
    assert.ok(head.includes(`<link rel="canonical" href="${origin}${route}">`), `${file}: wrong canonical URL`)
    for (const tag of ['<meta property="og:image"', '<meta name="twitter:card"']) {
      assert.ok(head.includes(tag), `${file}: missing ${tag}`)
    }
  }
}

console.log(`Verified generated indexing policy for ${origin}`)
