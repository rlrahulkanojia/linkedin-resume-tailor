import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  PRIVACY_TITLE,
  PRIVACY_DESCRIPTION,
  PRIVACY_LAST_UPDATED,
  PRIVACY_TLDR,
  PRIVACY_SECTIONS,
} from './src/privacyContent.js'

const SITE = 'https://www.linkedresumetailor.com'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function renderSection(section) {
  let body = ''
  if (section.content && section.html) body += `<p>${section.content}</p>`
  else if (section.content) body += `<p class="pre">${esc(section.content)}</p>`
  if (section.items) body += `<ul>${section.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
  return `<section><h2>${esc(section.title)}</h2>${body}</section>`
}

function privacyPolicyHtml() {
  const url = `${SITE}/privacy-policy`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(PRIVACY_TITLE)}</title>
<meta name="description" content="${esc(PRIVACY_DESCRIPTION)}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${esc(PRIVACY_TITLE)}" />
<meta property="og:description" content="${esc(PRIVACY_DESCRIPTION)}" />
<meta name="theme-color" content="#f3efe6" />
<link rel="icon" type="image/png" sizes="128x128" href="/favicon.png" />
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f3efe6; color: #17150f; font: 16px/1.65 Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 72px 24px 80px; }
  a { color: #0e9280; }
  a:hover { color: #0b7466; }
  .back { display: inline-block; margin-bottom: 28px; font-size: 14px; color: #56514a; text-decoration: none; }
  h1 { font-size: clamp(30px, 5vw, 44px); letter-spacing: -0.02em; margin: 0 0 6px; }
  .updated { color: #8b8578; font-size: 14px; margin: 0 0 36px; }
  .tldr { background: #fff; border: 1px solid rgba(23,21,15,0.09); border-radius: 16px; padding: 24px 28px; color: #56514a; margin-bottom: 40px; }
  .tldr strong { color: #17150f; }
  section { margin-bottom: 36px; }
  h2 { font-size: 20px; margin: 0 0 10px; }
  p, li { color: #56514a; }
  p { margin: 0; }
  .pre { white-space: pre-line; }
  ul { margin: 4px 0 0; padding-left: 20px; }
  li { margin-bottom: 6px; }
  li::marker { color: #0e9280; }
  footer { border-top: 1px solid rgba(23,21,15,0.10); padding: 24px; text-align: center; font-size: 13px; color: #8b8578; }
</style>
</head>
<body>
<main>
  <a class="back" href="/">← Back to home</a>
  <h1>Privacy Policy</h1>
  <p class="updated">LinkedIn Resume Tailor · Last updated: ${esc(PRIVACY_LAST_UPDATED)}</p>
  <div class="tldr"><strong>TL;DR</strong> — ${esc(PRIVACY_TLDR)}</div>
  ${PRIVACY_SECTIONS.map(renderSection).join('\n  ')}
</main>
<footer>&copy; 2026 Rahul Kanojia · <a href="/">linkedresumetailor.com</a></footer>
</body>
</html>
`
}

// Writes dist/privacy-policy.html at build time. With "cleanUrls" in
// vercel.json, Vercel serves it at /privacy-policy as plain HTML, ahead of the
// SPA rewrite, so the policy is readable without JavaScript.
function staticPrivacyPolicy() {
  return {
    name: 'static-privacy-policy',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'privacy-policy.html', source: privacyPolicyHtml() })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPrivacyPolicy()],
})
