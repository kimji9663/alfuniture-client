/**
 * 빌드 결과 측정: 번들 크기 + 페이지 로드 지표 (CRA → Vite 이전 비교에 사용, docs/IMPROVEMENTS.md 14번)
 *   npm run build && node scripts/measure-perf.js docs/logs/perf-xxx.json
 * - build/ 의 JS·CSS 원본/gzip 크기
 * - gzip 정적 서버로 띄워서 Chromium(모바일, CPU 4x, Slow 4G, 캐시 끔)으로 경로마다 5회 로드 → 중앙값
 */
const path = require("path"), fs = require("fs"), http = require("http"), zlib = require("zlib")
const proj = path.resolve(__dirname, ".."); const out = process.argv[2]
const { chromium } = require("@playwright/test")
const root = path.join(proj, "build")
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4" }

function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) }
const files = walk(root)
const sum = (ext) => files.filter((f) => f.endsWith(ext) && !f.includes(".map")).reduce((a, f) => { const b = fs.readFileSync(f); a.raw += b.length; a.gzip += zlib.gzipSync(b, { level: 9 }).length; a.n++; return a }, { raw: 0, gzip: 0, n: 0 })
const sizes = { js: sum(".js"), css: sum(".css"), totalBytes: files.reduce((a, f) => a + fs.statSync(f).size, 0) }

const server = http.createServer((req, res) => {
  let file = path.join(root, decodeURIComponent(req.url.split("?")[0]))
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, "index.html")
  const ext = path.extname(file); const body = fs.readFileSync(file)
  const gz = [".html", ".js", ".css", ".json", ".svg"].includes(ext) && /gzip/.test(req.headers["accept-encoding"] || "")
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream", ...(gz ? { "Content-Encoding": "gzip" } : {}) })
  res.end(gz ? zlib.gzipSync(body) : body)
}).listen(4199)

const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }
;(async () => {
  const browser = await chromium.launch()
  const result = { conditions: "mobile 412x823 DPR1.75, CPU 4x, Slow 4G (150ms RTT, 1.6Mbps down, 750Kbps up), cache disabled, gzip, 5 loads median", sizes, routes: {} }
  for (const route of ["/", "/shop", "/shop/product/camelfton"]) {
    const runs = []
    for (let i = 0; i < 5; i++) {
      const ctx = await browser.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true })
      const page = await ctx.newPage(); const cdp = await ctx.newCDPSession(page)
      await cdp.send("Network.enable"); await cdp.send("Network.setCacheDisabled", { cacheDisabled: true })
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 })
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
      const reqType = new Map(); let jsBytes = 0, cssBytes = 0, allBytes = 0, jsCount = 0
      cdp.on("Network.responseReceived", (e) => reqType.set(e.requestId, e.type))
      cdp.on("Network.loadingFinished", (e) => { allBytes += e.encodedDataLength; const t = reqType.get(e.requestId); if (t === "Script") { jsBytes += e.encodedDataLength; jsCount++ } if (t === "Stylesheet") cssBytes += e.encodedDataLength })
      await page.addInitScript(() => {
        window.__m = { lcp: 0, tbt: 0, fcp: 0 }
        new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.lcp = e.startTime }).observe({ type: "largest-contentful-paint", buffered: true })
        new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.tbt += Math.max(0, e.duration - 50) }).observe({ type: "longtask", buffered: true })
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "first-contentful-paint") window.__m.fcp = e.startTime }).observe({ type: "paint", buffered: true })
      })
      await page.goto(`http://localhost:4199${route}`, { waitUntil: "load" })
      await page.waitForTimeout(3000)
      const m = await page.evaluate(() => window.__m)
      runs.push({ fcp: Math.round(m.fcp), lcp: Math.round(m.lcp), tbt: Math.round(m.tbt), jsKB: +(jsBytes / 1024).toFixed(1), cssKB: +(cssBytes / 1024).toFixed(1), totalKB: +(allBytes / 1024).toFixed(1), jsCount })
      await ctx.close()
    }
    const med = {}; for (const k of Object.keys(runs[0])) med[k] = median(runs.map((r) => r[k]))
    result.routes[route] = { median: med, runs }
  }
  await browser.close(); server.close()
  fs.writeFileSync(out, JSON.stringify(result, null, 2))
  console.log(JSON.stringify({ sizes, ...Object.fromEntries(Object.entries(result.routes).map(([k, v]) => [k, v.median])) }, null, 1))
})()
