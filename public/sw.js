const CACHE_NAME = 'lumonexa-shell-v15'
const CORE_ROUTES = ['/', '/games', '/games/engine', '/games/racing', '/search']
const APP_SHELL = [...CORE_ROUTES, '/downloads', '/manifest.json', '/icon.svg', '/icon-192.png', '/icon-512.png']
const CACHEABLE_PREFIXES = ['/_next/static/', '/images/', '/games/assets/']
const isSameOrigin = (value) => {
  try { return new URL(value, self.location.origin).origin === self.location.origin } catch { return false }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    const pageHtml = []
    for (const path of CORE_ROUTES) {
      const response = await fetch(path, { cache: 'reload' })
      if (!response.ok) throw new Error(`Could not precache ${path}: ${response.status}`)
      await cache.put(path, response.clone())
      pageHtml.push(await response.text())
    }

    // Cache every same-origin Next.js bundle and public asset referenced by
    // the actual game route HTML, not just the top-level /games shell.
    const assets = new Set(APP_SHELL.filter((path) => !CORE_ROUTES.includes(path)))
    for (const html of pageHtml) {
      const candidates = [
        ...[...html.matchAll(/(?:src|href)=[\"']([^\"']+)[\"']/g)].map((match) => match[1]),
        ...[...html.matchAll(/\/_next\/static\/([^\"'\\s<>]+)/g)].map((match) => '/_next/static/' + match[1]),
      ]
      for (const candidate of candidates) {
        try {
          const asset = new URL(candidate.replaceAll('\\u0026', '&'), self.location.origin)
          if (asset.origin === self.location.origin && (asset.pathname.startsWith('/_next/static/') || CACHEABLE_PREFIXES.some((prefix) => asset.pathname.startsWith(prefix)))) assets.add(asset.href)
        } catch { /* Ignore malformed asset references. */ }
      }
    }

    const assetResults = await Promise.allSettled([...assets].map(async (asset) => {
      const response = await fetch(asset, { cache: 'reload' })
      if (!response.ok) throw new Error(`Could not cache ${asset}: ${response.status}`)
      await cache.put(asset, response)
    }))
    const failedAssets = assetResults.filter((result) => result.status === 'rejected').length
    if (failedAssets) console.warn(`Lumonexa offline cache: ${failedAssets} asset(s) could not be cached.`)
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys
      .filter((key) => (key.startsWith('pixblix-') || key.startsWith('publix-') || key.startsWith('lumonexa-')) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (url.pathname === '/api/search') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME)
      try {
        const response = await fetch(request)
        if (response.ok) await cache.put(request, response.clone())
        return response
      } catch {
        return (await cache.match(request)) || Response.error()
      }
    })())
    return
  }
  if (url.pathname.startsWith('/api/')) return

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME)
      try {
        const response = await fetch(request)
        if (response.ok) await cache.put(request, response.clone())
        return response
      } catch {
        const normalizedPath = url.pathname.length > 1 && url.pathname.endsWith('/') ? url.pathname.slice(0, -1) : url.pathname
        return (await cache.match(request)) ||
          (await cache.match(url.pathname)) ||
          (await cache.match(normalizedPath)) ||
          (await cache.match('/offline')) ||
          new Response('This page has not been saved for offline use yet. Connect once and open this game before going offline.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
      }
    })())
    return
  }

  if (url.pathname.startsWith('/_next/static/') || CACHEABLE_PREFIXES.some((prefix) => url.pathname.startsWith(prefix)) || APP_SHELL.includes(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request)
      if (cached) return cached
      try {
        const response = await fetch(request)
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME)
          await cache.put(request, response.clone())
        }
        return response
      } catch { return Response.error() }
    })())
  }
})
