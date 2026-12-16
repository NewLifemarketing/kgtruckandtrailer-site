// Tells Bing, Yandex, Seznam and Naver (and through Bing, ChatGPT search and Copilot) about every page right away.
// Run AFTER launch, on the real domain, whenever pages change:  node scripts/indexnow.mjs
// Reads the live sitemap, so it only submits URLs that are actually published.
import { readFileSync } from 'node:fs'

const site = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8')
const SITE_URL = site.match(/SITE_URL = '([^']+)'/)[1]
const key = site.match(/INDEXNOW_KEY = '([^']+)'/)[1]
const host = new URL(SITE_URL).host

const xml = await (await fetch(`${SITE_URL}/sitemap.xml`)).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error(`No URLs found in ${SITE_URL}/sitemap.xml`)

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${SITE_URL}/${key}.txt`, urlList }),
})
console.log(`IndexNow: submitted ${urlList.length} URLs for ${host}, response ${res.status} ${res.statusText}`)
