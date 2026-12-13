export async function onRequest(context) {
  const {request} = context
  const url = new URL(request.url)

  // Build-control files are deployment metadata, never public documents.
  let pathname
  try { pathname = decodeURIComponent(url.pathname) } catch { pathname = url.pathname }
  if (/^\/(?:_worker\.js(?:\/.*)?|_routes\.json|_headers|_redirects)$/.test(pathname)) {
    return new Response('Not found', {status: 404, headers: {'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex'}})
  }

  if (request.method === 'GET' && url.hostname === 'www.munamedia.uz') {
    return Response.redirect(`https://munamedia.uz${url.pathname}${url.search}${url.hash}`, 301)
  }

  if (request.method === 'GET' && url.pathname.endsWith('.html')) {
    const cleanPath = normalizePath(url.pathname)
    return Response.redirect(`https://munamedia.uz${cleanPath === '/' ? '/' : cleanPath}${url.search}${url.hash}`, 301)
  }

  if (request.method === 'GET' && /^\/cms(?:\/|$)/.test(url.pathname) && !url.pathname.startsWith('/cms/static/') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
    if (url.pathname === '/cms') return new Response(null, {status: 308, headers: {location: '/cms/'}})
    return context.env.ASSETS.fetch(new Request(new URL('/cms/', request.url), request))
  }

  if (request.method !== 'GET' || shouldSkip(url.pathname)) {
    return context.next()
  }

  const response = await context.next()
  // Keep the asset server's true 404 response and its noindex directive intact.
  if (response.status >= 400) return response
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('text/html')) return response

  const normalizedPath = normalizePath(url.pathname)
  const isRussian = normalizedPath === '/ru' || normalizedPath.startsWith('/ru/')
  const seo = isRussian ? await getPageSeo(context.env, normalizedPath.replace(/^\/ru/, '') || '/') : null
  const canonicalUrl = seo?.canonicalUrl || defaultCanonicalUrl(normalizedPath)

  const rewriter = new HTMLRewriter()
  if (seo?.metaTitle) rewriter.on('title', replaceText(seo.metaTitle))
  if (seo?.metaDescription) rewriter.on('meta[name="description"]', setAttr('content', seo.metaDescription))
  if (seo?.h1) rewriter.on('h1', replaceFirstText(seo.h1))
  if (seo?.subtitle) rewriter.on('[data-cms="subtitle"]', replaceFirstText(seo.subtitle))
  rewriter.on('head', appendHtml(seo?.noindex ? '<meta name="robots" content="noindex,nofollow">' : '<meta name="robots" content="index,follow">'))

  return rewriter.transform(response)
}

function shouldSkip(pathname) {
  return pathname.startsWith('/api/') || /^\/(?:ru\/)?blog(?:\/|$)/.test(pathname) || pathname.startsWith('/assets/') || pathname.includes('.') && !pathname.endsWith('.html')
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/index.html') return '/'
  if (pathname === '/ru/index.html' || pathname === '/ru/') return '/ru/'
  pathname = pathname.replace(/\/index\.html$/, '')
  let path = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
  if (path.endsWith('.html')) path = path.slice(0, -5)
  return path || '/'
}

function defaultCanonicalUrl(path) {
  return `https://munamedia.uz${path === '/' ? '/' : path}`
}

function buildJsonLd(path, canonicalUrl) {
  const base = 'https://munamedia.uz'
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'AdvertisingAgency',
    '@id': `${base}/#organization`,
    name: 'Muna Media',
    legalName: 'MAERO LLC',
    taxID: '310905670',
    url: base + '/',
    logo: `${base}/assets/logo/muna-media-navbar-logo.png`,
    telephone: '+998 90 138 13 13',
    email: 'info@munamedia.me',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '70 Kichik Beshagach St',
      addressLocality: 'Tashkent',
      postalCode: '100100',
      addressCountry: 'UZ'
    },
    areaServed: [{ '@type': 'Country', name: 'Uzbekistan' }, { '@type': 'City', name: 'Tashkent' }],
    contactPoint: [{ '@type': 'ContactPoint', telephone: '+998 90 138 13 13', email: 'info@munamedia.me', contactType: 'sales', availableLanguage: ['ru', 'uz', 'en'] }],
    sameAs: [
      'https://munamedia.uz',
      'https://munaagency.com',
      'https://munaagency.uz',
      'https://munaads.uz',
      'https://munadigital.uz',
      'https://munaooh.uz',
      'https://munaevent.uz',
      'https://munavisibility.uz',
      'https://t.me/munamedia',
      'https://www.linkedin.com/company/munamedia',
      'https://www.instagram.com/munamedia.me/'
    ]
  }
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base + '/',
    name: 'Muna Media',
    publisher: { '@id': `${base}/#organization` },
    inLanguage: 'ru'
  }
  const graph = [organization, website]
  const serviceNames = {
    '/services-uzbekistan': 'Маркетинговые услуги в Узбекистане',
    '/influence': 'Influence-маркетинг в Узбекистане',
    '/influencer-marketing': 'Инфлюенс-маркетинг в Узбекистане',
    '/telegram-marketing': 'Telegram-маркетинг в Узбекистане',
    '/smm': 'SMM в Узбекистане',
    '/seo-optimization': 'SEO-оптимизация в Узбекистане',
    '/context-ads': 'Контекстная реклама в Узбекистане',
    '/event-management': 'Ивент-менеджмент в Узбекистане',
    '/gas-station-ads': 'Реклама на АЗС в Узбекистане',
    '/airport-ads': 'Реклама в аэропорту в Узбекистане',
    '/bus-ads': 'Реклама на автобусах в Узбекистане',
    '/bus-stop-ads': 'Реклама на автобусных остановках в Узбекистане',
    '/led-screens': 'Реклама на LED-экранах в Ташкенте',
    '/mall-ads': 'Реклама в торговых центрах в Узбекистане',
    '/metro-ads': 'Реклама в метро в Ташкенте'
  }
  if (serviceNames[path]) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: serviceNames[path],
      provider: { '@id': `${base}/#organization` },
      areaServed: { '@type': 'Country', name: 'Uzbekistan' },
      url: canonicalUrl
    })
  }
  if (path !== '/') {
    const name = serviceNames[path] || path.replace('/', '').replaceAll('-', ' ')
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: base + '/' },
        { '@type': 'ListItem', position: 2, name, item: canonicalUrl }
      ]
    })
  }
  return `<script type="application/ld+json">${escapeScript(JSON.stringify(graph))}</script>`
}

async function getPageSeo(env, path) {
  if (!env.SANITY_PROJECT_ID || !env.SANITY_DATASET) return null
  const query = '*[_type == "pageSeo" && path == $path][0]{metaTitle,metaDescription,h1,subtitle,canonicalUrl,noindex}'
  const data = await sanityQuery(env, query, {path})
  return data?.result || null
}

async function sanityQuery(env, query, params = {}) {
  const apiVersion = env.SANITY_API_VERSION || '2025-01-01'
  const search = new URLSearchParams({query})
  for (const [key, value] of Object.entries(params)) search.set(`$${key}`, JSON.stringify(value))
  const endpoint = `https://${env.SANITY_PROJECT_ID}.api.sanity.io/v${apiVersion}/data/query/${env.SANITY_DATASET}?${search}`
  const headers = env.SANITY_API_TOKEN ? {authorization: `Bearer ${env.SANITY_API_TOKEN}`} : {}
  const response = await fetch(endpoint, {headers})
  if (!response.ok) {
    // Provider response bodies may contain private metadata; do not log them.
    return null
  }
  return response.json()
}

function replaceText(text) { return {element(element) { element.setInnerContent(text) }} }
function replaceFirstText(text) { let done = false; return {element(element) { if (!done) { element.setInnerContent(text); done = true } }} }
function setAttr(name, value) { return {element(element) { element.setAttribute(name, value) }} }
function appendHtml(html) { return {element(element) { element.append(html, {html: true}) }} }
function escapeAttr(value) { return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;') }
function escapeScript(value) { return String(value).replaceAll('</script', '<\\/script') }
