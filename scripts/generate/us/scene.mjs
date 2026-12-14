/* The hero picture for /usa/: a US street on a bright morning, drawn as flat
   shapes. Each trade has its own searches over the houses and its own lettering
   on the van. Every trade is in the markup and CSS shows the one the visitor
   picked, so the picture works without JavaScript. */

const VAN_PLACE = 'translate(-396 -233) scale(1.27)'
const INK = '#1d1547'

/** @param {number} x @param {number} y @param {number} w @param {number} h @returns {string} a sash window */
function sashWindow(x, y, w, h) {
  const midX = x + w / 2
  const midY = y + h / 2
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7d8fd6"/>` +
    `<path d="M${x} ${y}h${w}v${h * 0.3}L${x} ${y + h * 0.62}z" fill="#b9c6f3"/>` +
    `<path d="M${midX} ${y}v${h}M${x} ${midY}h${w}" stroke="#fff" stroke-width="3"/>` +
    `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="none" stroke="#fff" stroke-width="5"/></g>`
}

/** @returns {string} clapboard lines clipped to a wall */
function boards(x, y, w, h, step = 13) {
  let d = ''
  for (let row = y + step; row < y + h; row += step) d += `M${x} ${row}h${w}`
  return `<path d="${d}" stroke="#1d1547" stroke-opacity=".1" stroke-width="2"/>`
}

/** Two-storey gable house with a porch. @returns {string} */
function gableHouse(x, base, wall, roof) {
  const w = 230
  const top = base - 210
  return `<g><rect x="${x}" y="${top}" width="${w}" height="210" fill="${wall}"/>${boards(x, top, w, 210)}` +
    `<path d="M${x} ${top}h${w}L${x + w / 2} ${top - 108}z" fill="${wall}"/>` +
    `<path d="M${x - 20} ${top + 8}L${x + w / 2} ${top - 124}L${x + w + 20} ${top + 8}h-26L${x + w / 2} ${top - 94}L${x + 6} ${top + 8}z" fill="${roof}"/>` +
    `<rect x="${x + 168}" y="${top - 104}" width="26" height="62" fill="${roof}"/>` +
    sashWindow(x + w / 2 - 19, top - 48, 38, 42) + sashWindow(x + 34, top + 26, 46, 58) + sashWindow(x + 150, top + 26, 46, 58) +
    `<path d="M${x - 14} ${base - 100}h${w + 28}l-18 -24h-${w - 8}z" fill="${roof}"/>` +
    `<g fill="#fff"><rect x="${x - 4}" y="${base - 100}" width="9" height="100"/><rect x="${x + 72}" y="${base - 100}" width="9" height="100"/><rect x="${x + 149}" y="${base - 100}" width="9" height="100"/><rect x="${x + w - 5}" y="${base - 100}" width="9" height="100"/></g>` +
    `<rect x="${x + 94}" y="${base - 78}" width="42" height="78" fill="#5b32c8"/><circle cx="${x + 128}" cy="${base - 38}" r="3" fill="#fff"/>` +
    sashWindow(x + 18, base - 78, 42, 46) + sashWindow(x + 170, base - 78, 42, 46) +
    `<rect x="${x - 10}" y="${base - 8}" width="${w + 20}" height="8" fill="#cfc6e8"/></g>`
}

/** Single-storey ranch house with a garage. @returns {string} */
function ranchHouse(x, base, wall, roof) {
  const top = base - 112
  const slats = [22, 42, 62].map((dy) => `M${x + 222} ${base - 84 + dy}h108`).join('')
  return `<g><rect x="${x}" y="${top}" width="350" height="112" fill="${wall}"/>${boards(x, top, 350, 112)}` +
    `<path d="M${x - 22} ${top + 6}l58 -76h248l88 76z" fill="${roof}"/>` +
    `<path d="M${x + 200} ${top + 6}l76 -66l76 66z" fill="${wall}"/><path d="M${x + 186} ${top + 8}l90 -82l92 82h-22l-70 -60l-68 60z" fill="${roof}"/>` +
    `<rect x="${x + 62}" y="${top - 92}" width="28" height="54" fill="${roof}"/>` +
    sashWindow(x + 24, top + 28, 64, 46) +
    `<rect x="${x + 122}" y="${base - 80}" width="40" height="80" fill="#d9534a"/><rect x="${x + 130}" y="${base - 72}" width="24" height="26" fill="#b9c6f3"/>` +
    `<rect x="${x + 222}" y="${base - 84}" width="108" height="84" fill="#fff"/><path d="${slats}" stroke="#c9c1e2" stroke-width="3"/>` +
    `</g>`
}

/** @returns {string} wooden utility pole */
function pole(x, base) {
  return `<g fill="#7a6a5c"><rect x="${x - 5}" y="${base - 420}" width="10" height="420"/><rect x="${x - 54}" y="${base - 396}" width="108" height="9"/>` +
    `<rect x="${x - 40}" y="${base - 366}" width="80" height="8"/><rect x="${x + 9}" y="${base - 350}" width="22" height="40" rx="4"/>` +
    [-48, -22, 22, 48].map((dx) => `<rect x="${x + dx - 3}" y="${base - 408}" width="6" height="13"/>`).join('') + '</g>'
}

/** @returns {string} round-tank water tower, the skyline of every US suburb */
function waterTower(x, base) {
  return `<g fill="#b7abe0"><path d="M${x - 58} ${base - 262}c0 -44 26 -66 58 -66s58 22 58 66c0 30 -22 46 -58 46s-58 -16 -58 -46z"/>` +
    `<path d="M${x - 44} ${base}l14 -226h8l-12 226zM${x + 34} ${base}l-12 -226h8l14 226zM${x - 5} ${base}v-226h10v226z"/>` +
    `<path d="M${x - 40} ${base - 70}h80v6h-80zM${x - 34} ${base - 146}h68v6h-68z"/></g>`
}

/** @returns {string} clump of round street trees */
function tree(x, base, scale, fill) {
  return `<g transform="translate(${x} ${base}) scale(${scale})" fill="${fill}"><rect x="-6" y="-70" width="12" height="70"/>` +
    '<path d="M0 -190c38 0 58 26 54 54c26 10 26 58 -12 64c-18 14 -66 14 -84 0c-38 -6 -38 -54 -12 -64c-4 -28 16 -54 54 -54z"/></g>'
}

/** One search as a homeowner types it. @param {{x:number,y:number,text:string,main?:boolean}} s @returns {string} */
function searchPin({ x, y, text, main = false }) {
  const w = Math.round(text.length * 10.3 + 74)
  const left = x - w / 2
  const fill = main ? INK : '#ffffff'
  const ink = main ? '#ffffff' : INK
  return `<g class="pin${main ? '' : ' pin-side'}"><path d="M${x - 11} ${y + 20}l11 18l11 -18z" fill="${fill}"/><rect x="${left}" y="${y - 24}" width="${w}" height="48" rx="24" fill="${fill}"/>` +
    `<g fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"><circle cx="${left + 27}" cy="${y - 2}" r="7.5"/><path d="M${left + 33} ${y + 4}l6 6"/></g>` +
    `<text x="${left + 50}" y="${y + 7}" font-size="20.5" font-weight="600" fill="${ink}">${text}</text></g>`
}

/** @param {string[]} lines one or two short lines that fit the van's side panel @returns {string} */
function vanLettering(lines) {
  const longest = Math.max(...lines.map((line) => line.length))
  const size = Math.min(34, Math.round(160 / (longest * 0.83)))
  const top = 752 - ((lines.length - 1) * size) / 2 + size * 0.2
  return `<g transform="${VAN_PLACE}">` + lines.map((line, i) =>
    `<text x="1001" y="${(top + i * size).toFixed(1)}" font-size="${size}" font-weight="850" fill="#fff" class="van-text">${line}</text>`).join('') + '</g>'
}

/** @returns {string} the work van, without its lettering */
function van() {
  return `<g id="van" transform="${VAN_PLACE}">` + '<ellipse cx="1142" cy="862" rx="176" ry="9" fill="#1d1547" fill-opacity=".28"/>' +
    '<path d="M986 832v-122q0 -16 16 -16h196q14 0 22 11l34 50l30 11q12 5 12 18v48z" fill="#5b32c8"/>' +
    '<path d="M986 790h310v42h-310z" fill="#41219c"/>' +
    '<path d="M1180 709h16q6 0 10 6l28 42h-54z" fill="#c5d0f7"/><path d="M1172 702v124" stroke="#41219c" stroke-width="3"/>' +
    '<g fill="#140d33"><rect x="1000" y="676" width="176" height="7"/><rect x="1020" y="682" width="6" height="13"/><rect x="1146" y="682" width="6" height="13"/><rect x="980" y="826" width="322" height="9" rx="4"/></g>' +
    '<rect x="1284" y="786" width="13" height="17" rx="4" fill="#fff4d1"/><rect x="984" y="786" width="8" height="19" fill="#ff6b5e"/>' +
    [1050, 1238].map((cx) => `<circle cx="${cx}" cy="834" r="29" fill="#0f0a28"/><circle cx="${cx}" cy="834" r="13" fill="#cfc2f2"/>`).join('') + '</g>'
}

/** A realtor's post sign on the lawn, for the trade that does not drive a van. @param {{top:string, main:string[], rider:string}} sign @returns {string} */
function yardSign({ top, main, rider }) {
  const line = (text, y, size, fill = '#fff') => `<text x="1076" y="${y}" font-size="${size}" font-weight="850" fill="${fill}" text-anchor="middle" class="van-text">${text}</text>`
  return '<g transform="translate(150 80) scale(.88)"><ellipse cx="968" cy="786" rx="70" ry="7" fill="#1d1547" fill-opacity=".2"/>' +
    '<path d="M960 786v-262l9 -13l9 13v262z" fill="#fff" stroke="#c9c1e2" stroke-width="2"/><path d="M948 540h246v13h-246z" fill="#fff" stroke="#c9c1e2" stroke-width="2"/>' +
    '<path d="M1002 553v12M1150 553v12M1002 702v8M1150 702v8" stroke="#453c66" stroke-width="3"/>' +
    '<rect x="986" y="565" width="180" height="138" rx="7" fill="#5b32c8"/><rect x="986" y="710" width="180" height="36" rx="6" fill="#1d1547"/>' +
    line(top, 594, 17, '#e4dcfd') + line(main[0], 637, 37) + line(main[1], 675, 37) + line(rider, 734, 18) + '</g>'
}

/** @param {{van?:string[], sign?:object}} trade @returns {string} what is parked in front of the houses */
function front(trade) {
  return trade.sign ? yardSign(trade.sign) : '<use href="#van"/>' + vanLettering(trade.van)
}

/** @returns {string} cloud */
function cloud(x, y, scale) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="M0 40c-26 0 -34 -34 -6 -40c2 -30 46 -36 58 -12c24 -16 54 4 46 28c26 2 24 24 2 24z" fill="#fff"/>`
}

/** Rolling ground drawn once and mirrored on both sides, so the street runs past the picture on wide screens. @param {string} id @param {string} d @param {string} fill @returns {string} */
function ground(id, d, fill) {
  return `<path id="${id}" d="${d}" fill="${fill}"/><use href="#${id}" transform="scale(-1 1)"/><use href="#${id}" transform="translate(3200) scale(-1 1)"/>`
}

/** Houses and trees past the right edge, seen only on wide screens. @returns {string} */
function farStreet() {
  return tree(1725, 730, 0.62, '#4f9f69') + gableHouse(1790, 724, '#fbe9c6', '#8a5a44') + tree(2090, 730, 0.8, '#3f8f5b') + ranchHouse(2170, 724, '#ffffff', '#4a3a8c') + tree(2590, 730, 0.7, '#4f9f69') +
    tree(-190, 730, 0.5, '#3f8f5b') + tree(-420, 730, 0.36, '#4f9f69') + tree(-760, 730, 0.54, '#3f8f5b')
}

/** @returns {string} sky, hills, wires and street trees */
function backdrop() {
  const wires = [0, 26, 70, 96].map((dx, i) => `M${844 + dx} 318Q${1170 + dx / 2} ${392 + i} ${1492 + dx} 318`).join('')
  return '<circle cx="1195" cy="560" r="620" fill="#e4dcfd"/><circle cx="1195" cy="560" r="440" fill="#d3c6fa"/><circle cx="1195" cy="560" r="270" fill="#bfadf5"/>' +
    cloud(840, 190, 1.25) + cloud(1420, 130, 1) +
    ground('hills', 'M0 668q150 -52 300 -22t280 -22t300 8t330 -22t390 24v266h-1600z', '#b3dcb9') + waterTower(778, 672) +
    ground('field', 'M0 700q80 -44 180 -22q60 -50 150 -16q80 -38 150 6q110 -44 220 2q90 -50 190 -4q100 -44 190 2q120 -48 240 0q120 -40 280 6v226h-1600z', '#7fc08c') +
    `<path d="${wires}" fill="none" stroke="#5f5480" stroke-width="2.5"/>` + pole(892, 722) + pole(1540, 722) +
    tree(70, 731, 0.42, '#3f8f5b') + tree(215, 730, 0.32, '#4f9f69') + tree(1068, 726, 0.8, '#3f8f5b') + tree(1350, 726, 0.72, '#4f9f69')
}

/** @returns {string} lawns, pavement, road, mailbox, hydrant */
function street() {
  const dashes = Array.from({ length: 36 }, (_, i) => `M${i * 140 - 1660} 884h70`).join('')
  return '<path d="M-1600 722h4800v60h-4800z" fill="#5dac70"/><path d="M-1600 722h4800v7h-4800z" fill="#4a965d"/><path d="M-1600 774h4800v22h-4800z" fill="#e6e1f2"/><path d="M-1600 796h4800v104h-4800z" fill="#453c66"/>' +
    `<path d="${dashes}" stroke="#fff" stroke-opacity=".8" stroke-width="5"/>` +
    '<g><rect x="716" y="728" width="7" height="52" fill="#7a6a5c"/><path d="M696 734v-16q0 -13 13 -13h24q13 0 13 13v16z" fill="#fff"/><rect x="738" y="692" width="5" height="24" fill="#d9534a"/><rect x="738" y="692" width="16" height="9" fill="#d9534a"/></g>' +
    '<g fill="#d9534a"><rect x="452" y="746" width="22" height="34" rx="3"/><path d="M450 748q13 -20 26 0z"/><rect x="445" y="756" width="36" height="9" rx="4"/><rect x="448" y="776" width="30" height="6"/></g>'
}

/**
 * @param {{id:string, van?:string[], sign?:object, searches:string[]}[]} trades middle search is the main one
 * @returns {string} inline SVG
 */
export function renderScene(trades) {
  const spots = [{ x: 945, y: 496 }, { x: 1195, y: 336, main: true }, { x: 1440, y: 470 }]
  const layers = trades.map((trade) => `<g class="t t-${trade.id}">` +
    trade.searches.map((text, i) => searchPin({ ...spots[i], text })).join('') + front(trade) + '</g>').join('')
  return `<svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">${trades.some((trade) => !trade.sign) ? `<defs>${van()}</defs>` : ''}${backdrop()}` +
    ranchHouse(790, 724, '#fbe9c6', '#8a5a44') + gableHouse(1080, 724, '#ffffff', '#4a3a8c') + ranchHouse(1330, 724, '#cfe0f7', '#4d4468') + farStreet() +
    street() + layers + '</svg>'
}
