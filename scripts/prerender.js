// Writes the rendered page into dist/index.html so crawlers that don't run JavaScript can read it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const marker = '<div id="root"></div>'
const html = readFileSync(file, 'utf8')
if (!html.includes(marker)) throw new Error('prerender: root element not found in dist/index.html')

const app = render()
writeFileSync(file, html.replace(marker, () => `<div id="root">${app}</div>`))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true })
