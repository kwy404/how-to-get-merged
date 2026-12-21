// Opens the built site in real browsers. Fails on overflow, console errors, broken links, low contrast or a dark light theme.
import { chromium, webkit } from 'playwright'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'

const [site, langsFile, part] = process.argv.slice(2) // part: checks, chromium or webkit
const langs = JSON.parse(fs.readFileSync(langsFile, 'utf8'))
const BASE = '/how-to-get-merged/'
const bad = []
const notes = []
fs.mkdirSync('out', { recursive: true })

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' }
function find(url) {
  const p = decodeURIComponent(url.split(/[?#]/)[0])
  if (!p.startsWith(BASE)) return null
  let f = path.join(site, p.slice(BASE.length))
  if (f.endsWith('/') || (fs.existsSync(f) && fs.statSync(f).isDirectory())) f = path.join(f, 'index.html')
  return fs.existsSync(f) ? f : null
}
const server = http.createServer((q, r) => {
  const f = find(q.url)
  r.writeHead(f ? 200 : 404, { 'content-type': MIME[path.extname(f || '.html')] || 'application/octet-stream' })
  r.end(f ? fs.readFileSync(f) : 'not found')
}).listen(8080)
const HOST = 'http://localhost:8080'

// Static checks on every page.
if (part === 'checks') {
const pages = []
;(function walk(d) {
  for (const n of fs.readdirSync(d)) {
    const f = path.join(d, n)
    if (fs.statSync(f).isDirectory()) walk(f)
    else if (n.endsWith('.html')) pages.push(f)
  }
})(site)
const ids = f => new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))
const titles = new Map()
for (const f of pages) {
  const s = fs.readFileSync(f, 'utf8')
  const name = path.relative(site, f)
  const here = BASE + name.replace(/index\.html$/, '')
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) bad.push(`${name}: h1 count`)
  if (/\{\{|\{%|\{merged\}|\{repos\}/.test(s)) bad.push(`${name}: template text left`)
  if (name === '404.html') continue
  const title = (s.match(/<title>(.*?)<\/title>/) || [])[1]
  if (titles.has(title)) bad.push(`${name}: same title as ${titles.get(title)}`)
  titles.set(title, name)
  for (const need of ['rel="canonical"', 'name="description"', 'og:image', 'twitter:card', 'hreflang="x-default"', 'application/ld+json']) if (!s.includes(need)) bad.push(`${name}: no ${need}`)
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(m[1]) } catch (e) { bad.push(`${name}: structured data ${e.message}`) }
  for (const m of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let u = m[1].replace(/&amp;/g, '&')
    if (u.startsWith('https://kwy404.github.io' + BASE)) u = u.slice(24)
    if (/^(https?:|data:|mailto:)/.test(u)) continue
    const abs = new URL(u, HOST + here)
    const t = find(abs.pathname)
    if (!t) { bad.push(`${name}: broken ${u}`); continue }
    const id = decodeURIComponent(abs.hash.slice(1))
    if (id && t.endsWith('.html') && !/^s\d+$/.test(id) && !ids(t).has(id)) bad.push(`${name}: no anchor ${u}`)
  }
}
notes.push(`${pages.length} pages`)
}

const sample = ['', 'guide/choose-an-open-source-project/', 'guide/find-issues-to-work-on/', 'case-studies/', 'checklist/', 'templates/']
const rest = ['guide/why-was-my-pull-request-rejected/', 'guide/fix-failing-ci-checks/', 'glossary/', 'first-merges/', 'contributing/', 'using-ai/', 'what-not-to-do/']
const watch = (p, tag) => {
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') bad.push(`${tag} console: ${m.text().slice(0, 200)}`) })
  p.on('pageerror', e => bad.push(`${tag} error: ${e.message.slice(0, 200)}`))
}
const overflow = async (p, tag) => {
  const r = await p.evaluate(() => {
    const w = document.documentElement.clientWidth
    return [document.scrollingElement.scrollWidth, w, [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > w + 1 && !e.closest('pre,table,.hm-skip')).slice(0, 4).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className)).join(' | ')]
  })
  if (r[0] > r[1]) bad.push(`${tag}: width ${r[0]} over ${r[1]} ${r[2]}`)
}

for (const [engine, type] of [['chromium', chromium], ['webkit', webkit]].filter(e => e[0] === part)) {
  const b = await type.launch()
  await Promise.all([320, 360, 768, 1440, 2560].map(async width => {
    const p = await b.newPage({ viewport: { width, height: 800 } })
    watch(p, `${engine} ${width}`)
    for (const l of langs) for (const s of l.code === 'en' ? [...sample, ...rest] : sample) {
      await p.goto(HOST + BASE + l.path + s, { waitUntil: 'load' })
      await overflow(p, `${engine} ${width} ${l.path + s || 'home'}`)
    }
    await p.close()
  }))
  await Promise.all(['dark', 'light'].flatMap(c => (engine === 'chromium' ? [360, 390, 768, 1440] : [390]).map(w => [c, w])).map(async ([colorScheme, width]) => {
    const p = await b.newPage({ viewport: { width, height: width < 800 ? 800 : 900 }, colorScheme })
    for (const l of langs) {
      if (l.code !== 'en' && width !== 390 && width !== 1440) continue
      for (const [k, s] of [['home', ''], ['doc', sample[2]], ['checklist', 'checklist/'], ['cases', 'case-studies/']]) {
        if (l.code !== 'en' && k !== 'home' && k !== 'doc') continue
        await p.goto(HOST + BASE + l.path + s, { waitUntil: 'load' })
        await p.waitForTimeout(400)
        await p.evaluate(() => { document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager' }); return Promise.all([...document.images].map(i => i.decode().catch(() => {}))) })
        await p.screenshot({ path: `out/${engine}-${l.code}-${k}-${width}-${colorScheme}.png`, fullPage: k === 'home' || k === 'doc' })
      }
    }
    await p.close()
  }))
  await b.close()
}

if (part === 'checks') {
// Contrast and accessibility.
const b = await chromium.launch()
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
for (const colorScheme of ['dark', 'light']) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, colorScheme })
  for (const s of [...sample, ...rest]) {
    await p.goto(HOST + BASE + s, { waitUntil: 'load' })
    await p.evaluate(axe)
    const v = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }).then(r => r.violations.map(x => x.id + ' ' + x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' ; '))))
    v.forEach(x => bad.push(`axe ${colorScheme} ${s || 'home'}: ${x}`))
  }
  await p.close()
}

// Behavior.
const ok = (name, v) => { if (!v) bad.push('behavior: ' + name) }
{
  const c = await b.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] })
  await c.addInitScript(() => { Object.defineProperty(navigator, 'deviceMemory', { value: 8 }); Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8 }) })
  const p = await c.newPage()
  watch(p, 'behavior')
  let bytes = 0
  const cdp = await c.newCDPSession(p)
  await cdp.send('Network.enable')
  cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength })
  await p.goto(HOST + BASE, { waitUntil: 'networkidle' })
  notes.push(`home ${Math.round(bytes / 1024)} kB, own files not compressed`)
  if (bytes > 300 * 1024) bad.push(`home is ${Math.round(bytes / 1024)} kB`)
  ok('drawings move even with reduced motion', (await p.locator('.hm-art.hm-on-light').getAttribute('src')).includes('/art/'))
  await p.locator('.hm-motion').click()
  ok('pause swaps the drawing', (await p.locator('.hm-art.hm-on-light').getAttribute('src')).includes('/still/'))
  await p.reload(); await p.waitForTimeout(200)
  ok('pause is remembered', await p.evaluate(() => document.documentElement.classList.contains('still')))
  await p.locator('.hm-motion').click()
  await p.getByRole('button', { name: 'feat', exact: true }).click()
  ok('type filter', await p.locator('.hm-cards li:visible').count() === 6)
  await p.locator('.hm-filter summary').click()
  await p.screenshot({ path: 'out/state-project-menu.png' })
  await p.locator('.hm-filter .hm-menu button', { hasText: 'budoux' }).click()
  ok('project filter', await p.locator('.hm-cards li:visible').count() === 1)
  await p.keyboard.press('/')
  await p.locator('#hm-q').fill('failing test')
  await p.waitForTimeout(400)
  ok('search', await p.locator('.hm-result').count() > 1)
  await p.screenshot({ path: 'out/state-search.png' })
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForURL(/guide|checklist/, { timeout: 5000 }).catch(() => {})
  ok('search opens a page', p.url() !== HOST + BASE)
  await p.locator('header button[aria-pressed]').click()
  ok('theme', await p.evaluate(() => getComputedStyle(document.documentElement).colorScheme === 'dark' && document.querySelector('meta[name=color-scheme]').content === 'dark'))
  await p.goto(HOST + BASE + 'checklist/')
  ok('theme is remembered', await p.evaluate(() => document.documentElement.classList.contains('dark')))
  await p.locator('.task-list-item label').first().click()
  await p.reload()
  ok('checklist is saved', await p.locator('.task-list-item input').first().isChecked())
  await p.goto(HOST + BASE + 'templates/')
  await p.locator('.hm-copy').first().click()
  ok('copy', (await p.evaluate(() => navigator.clipboard.readText())).startsWith('## Problem'))
  const m = await b.newPage({ viewport: { width: 390, height: 800 } })
  await m.goto(HOST + BASE + sample[1])
  await m.locator('.hm-side-btn').click()
  await m.screenshot({ path: 'out/state-mobile-menu.png' })
  ok('mobile menu', await m.locator('#hm-nav a').first().isVisible())
  const small = await m.evaluate(() => [...document.querySelectorAll('header a,header button,header summary,#hm-nav a,.hm-pager a,footer a,footer button')].filter(e => e.offsetParent && !e.closest('dialog')).filter(e => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5 }).map(e => e.textContent.trim().slice(0, 30) + ' ' + Math.round(e.getBoundingClientRect().height)))
  if (small.length) bad.push('small targets: ' + small.join(' | '))
  const n = await (await b.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } })).newPage()
  await n.goto(HOST + BASE + sample[1])
  ok('readable without scripts', await n.locator('article h2').first().isVisible())
}
await b.close()

// The light theme stays light in a browser that forces dark mode.
{
  const f = await chromium.launch({ args: ['--enable-features=WebContentsForceDark'] })
  const p = await f.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  for (const s of ['', sample[1]]) {
    await p.goto(HOST + BASE + s, { waitUntil: 'load' })
    await p.waitForTimeout(400)
    const png = await p.screenshot({ path: `out/forced-dark-${s ? 'doc' : 'home'}.png` })
    const px = await p.evaluate(async d => {
      const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode()
      const c = document.createElement('canvas'); c.width = i.width; c.height = i.height
      const x = c.getContext('2d'); x.drawImage(i, 0, 0)
      return [[4, 400], [1270, 700], [640, 90]].map(([a, b]) => Math.min(...x.getImageData(a, b, 1, 1).data.slice(0, 3)))
    }, png.toString('base64'))
    if (px.some(v => v < 200)) bad.push(`forced dark mode changed the light theme: ${px}`)
  }
  await f.close()
}
}
server.close()
const text = [...notes, ...(bad.length ? [...new Set(bad)] : ['no problems'])].join('\n')
fs.writeFileSync('out/report.txt', text)
console.log(text)
process.exit(bad.length ? 1 : 0)
