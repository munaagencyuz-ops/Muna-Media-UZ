import { getSiteShell } from '../functions/_shared/site-shell.js'

const ORIGIN = 'https://munamedia.uz'
const COPY = {
  uz: {
    title: 'Marketing va reklama blogi | Muna Media',
    description: "O'zbekistondagi brendlar uchun marketing, reklama, SEO va blogerlar haqida maqolalar.",
    heading: "O'zbekistonda marketing va reklama blogi",
    intro: "O'zbekistonda reklama kampaniyasini rejalashtirish va boshqarish haqida materiallar.",
    empty: "Hozircha o'zbek tilida maqolalar yo'q.",
    cases: 'Loyihalarimizni', services: 'reklama xizmatlarini', explore: "ko'ring.", or: 'yoki',
    other: "Rus tilidagi maqolalarni ko'rish", read: "Maqolani o'qish →", back: '← Barcha maqolalar',
    missing: 'Maqola topilmadi', missingDescription: 'Bu manzilda maqola topilmadi.',
    untranslated: "Bu maqolaning o'zbekcha tarjimasi hali yo'q.", otherPost: "Rus tilidagi asl maqolani o'qish",
    unavailable: 'Blog hozircha ochilmadi', retry: "Birozdan keyin qayta urinib ko'ring.", article: 'Muna Media maqolasi',
  },
  ru: {
    title: 'Блог Muna Media — маркетинг и реклама в Узбекистане',
    description: 'Статьи Muna Media про маркетинг, рекламу, SEO и инфлюенсеров для брендов Узбекистана.',
    heading: 'Блог о маркетинге и рекламе в Узбекистане',
    intro: 'Материалы о планировании и запуске рекламных кампаний в Узбекистане.',
    empty: 'Пока нет опубликованных статей на русском языке.',
    cases: 'Посмотрите кейсы', services: 'рекламные услуги', explore: 'Muna Media.', or: 'или',
    other: 'Статьи на узбекском языке', read: 'Читать статью →', back: '← Все статьи',
    missing: 'Статья не найдена', missingDescription: 'По этому адресу статья не найдена.',
    untranslated: 'У этой статьи пока нет русского перевода.', otherPost: 'Читать статью на узбекском языке',
    unavailable: 'Блог временно недоступен', retry: 'Попробуйте зайти немного позже.', article: 'Статья Muna Media',
  },
}

// Preserve existing publication/access filters. Untagged archival content is Russian.
// Translation fields are explicit and complete; never infer or generate at runtime.
const FIELDS = 'title,"slug":slug.current,excerpt,publishedAt,seoTitle,seoDescription,body,language,translations{uz{title,excerpt,seoTitle,seoDescription,body},ru{title,excerpt,seoTitle,seoDescription,body}}'
export async function onRequestGet({request, env = {}}) {
  const url = new URL(request.url)
  const locale = url.pathname.startsWith('/ru/') ? 'ru' : 'uz'
  const route = parseRoute(url.pathname)
  if (!route) return htmlResponse(renderError(locale, url.pathname, 404), 404)
  try {
    if (route.slug) {
      const data = await sanityQuery(env, `*[_type == "blogPost" && slug.current == $slug && published == true][0]{${FIELDS}}`, {slug: route.slug})
      const post = data?.result
      const localized = selectContent(post, locale)
      if (!localized || !validSlug(post?.slug) || post.slug !== route.slug) return htmlResponse(renderError(locale, url.pathname, 404, post), 404)
      return htmlResponse(renderPost(localized, post, locale, url.pathname))
    }
    const data = await sanityQuery(env, `*[_type == "blogPost" && published == true && defined(slug.current)] | order(publishedAt desc){${FIELDS}}`)
    if (data && !Array.isArray(data.result)) throw new Error('Invalid CMS index')
    return htmlResponse(renderIndex(data?.result || [], locale, url.pathname))
  } catch {
    // Never expose/log CMS response bodies, project data or credentials.
    return htmlResponse(renderError(locale, url.pathname, 503), 503)
  }
}
function parseRoute(pathname) {
  const match = /^\/(?:ru\/)?blog(?:\/([^/]+))?\/?$/.exec(pathname)
  if (!match) return null
  try { const slug = match[1] ? decodeURIComponent(match[1]) : ''; return !slug || validSlug(slug) ? {slug} : null } catch { return null }
}
function validSlug(slug) {
  return typeof slug === 'string' && slug.length > 0 && slug.length <= 200 && !/[\s/\\?#\u0000-\u001f\u007f]/u.test(slug) && slug !== '.' && slug !== '..'
}
async function sanityQuery(env, query, params = {}) {
  if (!env.SANITY_PROJECT_ID || !env.SANITY_DATASET) return null
  const apiVersion = env.SANITY_API_VERSION || '2025-01-01'
  const search = new URLSearchParams({query})
  for (const [key, value] of Object.entries(params)) search.set(`$${key}`, JSON.stringify(value))
  const endpoint = `https://${env.SANITY_PROJECT_ID}.api.sanity.io/v${apiVersion}/data/query/${env.SANITY_DATASET}?${search}`
  const headers = env.SANITY_API_TOKEN ? {authorization: `Bearer ${env.SANITY_API_TOKEN}`} : {}
  const response = await fetch(endpoint, {headers})
  if (!response.ok) throw new Error('CMS unavailable')
  return response.json()
}
function hasBody(body) {
  return Array.isArray(body) && body.some(block => block?._type === 'block' && Array.isArray(block.children) && block.children.some(child => typeof child?.text === 'string' && child.text.trim()))
}
function selectContent(post, locale) {
  if (!post || typeof post !== 'object') return null
  const sourceLocale = post.language == null || post.language === '' ? 'ru' : post.language
  if (!['uz', 'ru'].includes(sourceLocale)) return null
  const content = sourceLocale === locale ? post : post.translations?.[locale]
  if (!content || typeof content.title !== 'string' || !content.title.trim() || !hasBody(content.body)) return null
  if (sourceLocale !== locale && post.excerpt && !(typeof content.excerpt === 'string' && content.excerpt.trim())) return null
  return {...content, slug: post.slug, publishedAt: post.publishedAt}
}
function blogPath(locale, slug = '') {
  const encoded = encodeURIComponent(slug).replace(/[!'()*]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase())
  return `${locale === 'ru' ? '/ru' : ''}/blog${slug ? '/' + encoded : ''}`
}
function sitePath(locale, path) { return (locale === 'ru' ? '/ru' : '') + path }
function availableUrls(post) {
  const urls = {}
  if (validSlug(post?.slug)) for (const locale of ['uz', 'ru']) if (selectContent(post, locale)) urls[locale] = blogPath(locale, post.slug)
  return urls
}
function renderIndex(posts, locale, pathname) {
  const c = COPY[locale]
  const entries = posts.filter(post => validSlug(post?.slug)).map(post => selectContent(post, locale)).filter(Boolean)
  const otherLocale = locale === 'uz' ? 'ru' : 'uz'
  const otherExists = posts.some(post => validSlug(post?.slug) && selectContent(post, otherLocale))
  const cards = entries.map(post => `<article class="muna-blog-card" lang="${locale}">${renderDate(post.publishedAt, locale)}<h2><a href="${escapeHtml(blogPath(locale, post.slug))}">${escapeHtml(post.title)}</a></h2>${post.excerpt ? `<p>${escapeHtml(post.excerpt)}</p>` : ''}<a class="muna-blog-read" href="${escapeHtml(blogPath(locale, post.slug))}">${c.read}</a></article>`).join('')
  return layout({locale, pathname, title: c.title, description: c.description, canonical: blogPath(locale), alternates: {uz: '/blog', ru: '/ru/blog'}, body: `<section class="muna-blog-hero"><div class="pill"><span class="dot"></span> Muna Media Blog</div><h1>${escapeHtml(c.heading)}</h1><p>${escapeHtml(c.intro)}</p></section><section class="muna-blog-grid" aria-label="${escapeHtml(c.heading)}">${cards || `<div class="muna-blog-card muna-blog-empty"><p>${escapeHtml(c.empty)}</p><p><a href="${sitePath(locale, '/cases')}">${escapeHtml(c.cases)}</a> ${c.or} <a href="${sitePath(locale, '/services-uzbekistan')}">${escapeHtml(c.services)}</a> ${escapeHtml(c.explore)}</p>${otherExists ? `<p><a href="${blogPath(otherLocale)}" lang="${otherLocale}">${escapeHtml(c.other)}</a></p>` : ''}</div>`}</section>`})
}
function renderPost(post, original, locale, pathname) {
  const c = COPY[locale]
  return layout({locale, pathname, title: post.seoTitle || post.title, description: post.seoDescription || post.excerpt || `${post.title} | ${c.article}`, canonical: blogPath(locale, post.slug), alternates: availableUrls(original), body: `<article class="muna-blog-article" lang="${locale}"><a class="muna-blog-back" href="${blogPath(locale)}">${escapeHtml(c.back)}</a>${renderDate(post.publishedAt, locale)}<h1>${escapeHtml(post.title)}</h1>${post.excerpt ? `<p class="muna-blog-lead">${escapeHtml(post.excerpt)}</p>` : ''}<div class="muna-blog-body">${portableTextToHtml(post.body)}</div></article>`})
}
function renderError(locale, pathname, status, post) {
  const c = COPY[locale], otherLocale = locale === 'uz' ? 'ru' : 'uz'
  const other = availableUrls(post)[otherLocale]
  const title = status === 503 ? c.unavailable : c.missing
  // Never forward an invalid/raw incoming URL to the shared shell.
  return layout({locale, pathname: blogPath(locale), title: `${title} | Muna Media`, description: status === 503 ? c.retry : c.missingDescription, noindex: true, body: `<section class="muna-blog-hero"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(status === 503 ? c.retry : other ? c.untranslated : c.missingDescription)}</p>${other ? `<p><a href="${escapeHtml(other)}" lang="${otherLocale}">${escapeHtml(c.otherPost)}</a></p>` : ''}<p><a href="${blogPath(locale)}">${escapeHtml(c.back)}</a></p></section>`})
}
function blogJsonLd(locale, title, description, canonical) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'AdvertisingAgency',
    '@id': `${ORIGIN}/#organization`,
    name: 'Muna Media',
    legalName: 'MAERO LLC',
    taxID: '310905670',
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/assets/logo/muna-media-navbar-logo.png`,
    telephone: '+998 90 138 13 13',
    email: 'info@munamedia.me',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '70 Kichik Beshagach St',
      addressLocality: 'Tashkent',
      postalCode: '100100',
      addressCountry: 'UZ',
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
      'https://www.instagram.com/munamedia.me/',
    ],
  }
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${ORIGIN}/#website`,
    url: `${ORIGIN}/`,
    name: 'Muna Media',
    publisher: { '@id': `${ORIGIN}/#organization` },
    inLanguage: ['uz', 'ru'],
  }
  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `${ORIGIN}${canonical}`,
    name: title,
    description,
    isPartOf: { '@id': `${ORIGIN}/#website` },
    publisher: { '@id': `${ORIGIN}/#organization` },
    inLanguage: locale,
  }
  return `<script type="application/ld+json" data-static-seo>${JSON.stringify([organization, website, webpage]).replaceAll('<', '\\u003c')}</script>`
}
function layout({locale, pathname, title, description, canonical = '', alternates = {}, body, noindex = false}) {
  const localeUrls = {uz: alternates.uz || '/blog', ru: alternates.ru || '/ru/blog'}
  // Header active state is Blog on every article. The frozen shell's two-arg
  // interface assumes every route has a translation; only override its marked
  // language anchors here, never recreate any navigation/footer markup.
  const shell = getSiteShell(locale, blogPath(locale), {localeUrls})
  const switchTarget = localeUrls[locale === 'uz' ? 'ru' : 'uz']
  for (const key of ['header', 'footer']) shell[key] = shell[key].replace(/<a\b[^>]*\bdata-locale-switch="true"[^>]*>/g, anchor => anchor.replace(/\shref="[^"]*"/, ` href="${escapeHtml(switchTarget)}"`))
  const links = Object.entries(alternates).map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(ORIGIN + path)}">`).join('')
  const defaultPath = alternates.uz || alternates.ru
  const jsonLd = !noindex && canonical ? blogJsonLd(locale, title, description, canonical) : ''
  return `<!DOCTYPE html><html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">${canonical ? `<link rel="canonical" href="${escapeHtml(ORIGIN + canonical)}">` : ''}${links}${defaultPath ? `<link rel="alternate" hreflang="x-default" href="${escapeHtml(ORIGIN + defaultPath)}">` : ''}${noindex ? '<meta name="robots" content="noindex,follow">' : ''}${jsonLd}<style>${BLOG_CSS}</style>
<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=110435330', 'ym');

    ym(110435330, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<!-- /Yandex.Metrika counter -->
${shell.head}</head><body><noscript><div><img src="https://mc.yandex.ru/watch/110435330" style="position:absolute; left:-9999px;" alt="" /></div></noscript>${shell.header}<main class="container muna-blog">${body}</main>${shell.footer}${shell.scripts}</body></html>`
}
const BLOG_CSS = `.muna-blog{min-height:45vh;overflow-wrap:anywhere}.muna-blog-hero{padding:76px 0 44px}.muna-blog h1{font-size:clamp(36px,6vw,76px);line-height:1.08;letter-spacing:-.04em;margin:24px 0 18px}.muna-blog h2{font-size:28px;line-height:1.2;margin:8px 0 12px}.muna-blog-hero>p,.muna-blog-lead{font-size:20px;max-width:820px;color:var(--ink)}.muna-blog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:24px;padding:20px 0 80px}.muna-blog-card{border:1.5px solid var(--ink);border-radius:24px;padding:28px;background:var(--bg);box-shadow:var(--shadow)}.muna-blog a{color:var(--ink)}.muna-blog-read{display:inline-block;margin-top:12px;font-weight:700}.muna-blog-date{display:block;font:600 12px 'JetBrains Mono',monospace;color:var(--muted);margin:16px 0;text-transform:uppercase;letter-spacing:.05em}.muna-blog-article{max-width:860px;margin:0 auto;padding:56px 0 100px}.muna-blog-back{font-weight:700}.muna-blog-body{font-size:18px}.muna-blog-body h2{font-size:34px;margin-top:42px}.muna-blog-body h3{font-size:26px;margin-top:32px}.muna-blog-body p{margin:18px 0}.muna-blog-body ul,.muna-blog-body ol{padding-left:24px}.muna-blog-body blockquote{border-left:5px solid var(--accent);margin:28px 0;padding:10px 0 10px 20px;background:var(--bg-2)}@media(max-width:700px){.muna-blog-hero{padding:44px 0 24px}.muna-blog-card{padding:22px}.muna-blog-article{padding-top:32px}.muna-blog h1{font-size:clamp(32px,8vw,52px)}}`
function portableTextToHtml(blocks) {
  let list = '', html = ''
  for (const block of Array.isArray(blocks) ? blocks : []) {
    if (block?._type !== 'block') continue
    const children = (Array.isArray(block.children) ? block.children : []).filter(Boolean).map(child => renderSpan(child, Array.isArray(block.markDefs) ? block.markDefs : [])).join('')
    const nextList = block.listItem === 'bullet' ? 'ul' : block.listItem === 'number' ? 'ol' : ''
    if (list !== nextList) { if (list) html += `</${list}>`; if (nextList) html += `<${nextList}>`; list = nextList }
    if (list) html += `<li>${children}</li>`
    else { const tag = ['h2', 'h3', 'blockquote'].includes(block.style) ? block.style : 'p'; html += `<${tag}>${children}</${tag}>` }
  }
  return html + (list ? `</${list}>` : '')
}
function safeHref(value) {
  if (typeof value !== 'string' || /[\u0000-\u0020\u007f\\]/u.test(value)) return ''
  if (/^\/(?!\/)/.test(value) || value.startsWith('#')) return value
  try { return ['https:', 'http:', 'mailto:', 'tel:'].includes(new URL(value).protocol) ? value : '' } catch { return '' }
}
function renderSpan(child, markDefs) {
  let text = escapeHtml(child.text || '')
  for (const mark of Array.isArray(child.marks) ? child.marks : []) {
    if (mark === 'strong') text = `<strong>${text}</strong>`
    if (mark === 'em') text = `<em>${text}</em>`
    const def = markDefs.find(item => item?._key === mark && item._type === 'link')
    const href = safeHref(def?.href)
    if (href) text = `<a href="${escapeHtml(href)}">${text}</a>`
  }
  return text
}
function renderDate(value, locale) {
  if (!value) return ''
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return ''
  const formatted = new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'uz-Latn-UZ', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tashkent'}).format(date)
  return `<time class="muna-blog-date" datetime="${date.toISOString()}">${escapeHtml(formatted)}</time>`
}
function htmlResponse(html, status = 200) { return new Response(html, {status, headers: {'content-type': 'text/html; charset=utf-8', 'content-language': /<html lang="ru">/.test(html) ? 'ru' : 'uz', 'cache-control': status === 503 ? 'no-store' : 'public, max-age=60'}}) }
function escapeHtml(value) { return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;') }
