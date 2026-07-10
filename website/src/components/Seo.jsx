import { useEffect } from 'react'

const SITE = 'https://www.linkedresumetailor.com'

function setMeta(selector, attr, value) {
  if (!value) return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [key, val] = selector.replace('meta[', '').replace(']', '').split('=')
    el.setAttribute(key, val.replace(/["']/g, ''))
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-route SEO. Keeps <title>, meta description, canonical and the primary
 * Open Graph / Twitter tags in sync as the SPA navigates between routes so
 * each page has its own indexable metadata.
 */
export default function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    const url = `${SITE}${path}`
    if (title) document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setCanonical(url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
  }, [title, description, path])

  return null
}
