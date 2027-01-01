/* Turns a city page's text into homepage-style sections. Wording, headings, links and order are
   never changed here: each block only gets the card, grid or table it is shown in. */

/** @typedef {{ tag: string, html: string }} Block */
/** @typedef {{ id: string, title: string, blocks: Block[] }} Section */

/** The top-level elements of a piece of HTML, in order. @param {string} html @returns {Block[]} */
export function splitBlocks(html) {
  const blocks = []
  let rest = html.replace(/<!--[\s\S]*?-->/g, '').trim()
  while (rest) {
    const tag = rest.match(/^<([a-z][a-z0-9]*)\b/)?.[1]
    if (!tag) throw new Error(`city-blocks: expected an element at "${rest.slice(0, 60)}"`)
    const end = closingIndex(rest, tag)
    blocks.push({ tag, html: rest.slice(0, end) })
    rest = rest.slice(end).trim()
  }
  return blocks
}

/** Where the element that starts the text ends. @param {string} html starts with <tag @param {string} tag @returns {number} */
export function closingIndex(html, tag) {
  let depth = 0
  for (const match of html.matchAll(new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g'))) {
    depth += match[1] ? -1 : 1
    if (depth === 0) return match.index + match[0].length
  }
  throw new Error(`city-blocks: <${tag}> is never closed`)
}

/** @param {string} html @returns {string} */
const inner = (html) => html.replace(/^<[^>]+>/, '').replace(/<\/[a-z0-9]+>$/, '')

/** @param {string} body @returns {{ lead: Block[], sections: Section[] }} */
export function toSections(body) {
  const lead = []
  const sections = []
  for (const block of splitBlocks(body)) {
    if (block.tag === 'h2') sections.push({ id: block.html.match(/^<h2 id="([^"]+)"/)?.[1] ?? '', title: inner(block.html), blocks: [] })
    else (sections.at(-1)?.blocks ?? lead).push(block)
  }
  return { lead, sections }
}

/** @param {Block} block @returns {boolean} */
const isCardList = ({ tag, html }) => tag === 'ul' && [...html.matchAll(/<li>/g)].length === [...html.matchAll(/<li><strong>/g)].length

/** A bold opening that runs on into the sentence ("Mandate firms, on the same fee…") stays in the line;
 * one that ends with a full stop becomes the card's title. @param {string} html @returns {string} */
const markRunOns = (html) => html.replace(/<li>(?=<strong>[^<]*[^.!?:<]<\/strong>)/g, '<li class="is-run-on">')

/** @param {Block} block @returns {string} */
function show(block) {
  const { tag, html } = block
  const items = (html.match(/<li>|class="guide-card"/g) ?? []).length
  if (tag === 'ol') return markRunOns(html).replace('<ol>', `<ol class="city-steps" data-n="${items}">`)
  if (isCardList(block)) return markRunOns(html).replace('<ul>', `<ul class="city-cards" data-n="${items}">`)
  if (tag === 'ul') return html.replace('<ul>', '<ul class="city-ticks">')
  if (html.startsWith('<div class="tablewrap"')) return html.replace(/^<div class="tablewrap"[^>]*>/, '<div class="city-table" role="region" aria-label="Table" tabindex="0">')
  if (html.startsWith('<div class="guide-grid"')) return html.replace(/class="guide-grid"/, `class="city-work" data-n="${items}"`).replace(/class="guide-card"/g, 'class="city-work-card"')
  return html
}

/** Paragraphs that follow each other sit side by side; everything else takes the full width.
 * @param {Block[]} blocks @returns {string} */
export function showBlocks(blocks) {
  let html = ''
  let run = []
  const flush = () => {
    if (run.length) html += `<div class="city-prose" data-n="${Math.min(run.length, 3)}">${run.join('')}</div>`
    run = []
  }
  for (const block of blocks) {
    if (block.tag === 'p') { run.push(block.html); continue }
    flush()
    html += show(block)
  }
  flush()
  return html
}

/** A closing note about other companies: a bold label, then a link to one. It follows the last card's
 * text but is not about that company, so it goes under the cards. @param {Block} block @returns {boolean} */
const isAside = (block) => /^<p><strong>[^<]*<\/strong> <a href="https?:[^>]*nofollow/.test(block.html)

/** Each h3 and what follows it becomes one card. @param {Block[]} blocks @returns {{ before: Block[], topics: Block[][], after: Block[] }} */
function splitTopics(blocks) {
  const first = blocks.findIndex((b) => b.tag === 'h3')
  if (first < 0) return { before: blocks, topics: [], after: [] }
  const topics = []
  const cards = blocks.slice(first).filter((b) => !isAside(b))
  for (const block of cards) {
    if (block.tag === 'h3') topics.push([])
    topics.at(-1).push(block)
  }
  return { before: blocks.slice(0, first), topics, after: blocks.filter(isAside) }
}

/** @param {Block[]} topic @returns {string} */
function showTopic(topic) {
  const wide = topic.some((b) => b.html.includes('<table')) ? ' is-wide' : ''
  return `<article class="city-topic${wide}">${topic.map(show).join('')}</article>`
}

/** @param {Section} section @returns {string} the part under the heading */
function sectionBody(section) {
  const { before, topics, after } = splitTopics(section.blocks)
  return showBlocks(before) + (topics.length ? `<div class="city-topics${topics.some((t) => t.some((b) => b.html.includes('<table'))) ? ' has-wide' : ''}" data-n="${Math.min(topics.length, 4)}">${topics.map(showTopic).join('')}</div>` : '') + showBlocks(after)
}

/** @param {Section} section @param {string} [extra] shown after the text @returns {string} */
export function showSection(section, extra = '') {
  const [first, ...others] = section.blocks
  const textOnly = section.blocks.every((b) => b.tag === 'p') && !extra
  const leadIn = !textOnly && first?.tag === 'p' && others.length > 0 && !first.html.startsWith('<p class=') ? inner(first.html) : ''
  const rest = leadIn ? { ...section, blocks: others } : section
  const head = `<h2 class="hero-heading qd-process-title">${section.title}</h2>`
  const id = section.id ? ` id="${section.id}"` : ''
  if (textOnly) return `<section${id} class="city-sec is-text"><div class="qd-svc-inner city-split">${head}<div class="city-text">${section.blocks.map((b) => b.html).join('')}</div></div></section>`
  const header = leadIn ? `<header class="qd-process-head${leadIn.length > 220 ? ' is-long' : ''}"><div>${head}</div><p class="qd-process-lede">${leadIn}</p></header>` : `<header class="city-head">${head}</header>`
  return `<section${id} class="city-sec"><div class="qd-svc-inner">${header}${sectionBody(rest)}${extra}</div></section>`
}
