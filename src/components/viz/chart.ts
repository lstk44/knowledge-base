export function random(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function gaussian(rnd: () => number) {
  const u1 = Math.max(rnd(), 1e-9)
  const u2 = rnd()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

let clips = 0

// Scales, axes and a clip area, so that lines are cut at the edge instead of bent.
export function frame(o: { w: number; h: number; x: [number, number]; y: [number, number]; xLabel: string; yLabel: string }) {
  const pad = 40
  const id = `clip-${clips++}`
  const sx = (v: number) => pad + ((v - o.x[0]) / (o.x[1] - o.x[0])) * (o.w - 2 * pad)
  const sy = (v: number) => o.h - pad - ((v - o.y[0]) / (o.y[1] - o.y[0])) * (o.h - 2 * pad)
  const line = (cls: string, f: (x: number) => number) =>
    `<line class="${cls}" x1="${sx(o.x[0])}" y1="${sy(f(o.x[0]))}" x2="${sx(o.x[1])}" y2="${sy(f(o.x[1]))}"/>`
  const svg = (label: string, clipped: string, top = "") =>
    `<svg viewBox="0 0 ${o.w} ${o.h}" role="img" aria-label="${label}">` +
    `<clipPath id="${id}"><rect x="${pad - 6}" y="${pad - 6}" width="${o.w - 2 * pad + 12}" height="${o.h - 2 * pad + 12}"/></clipPath>` +
    `<g clip-path="url(#${id})">${clipped}</g>` +
    `<path class="axis" fill="none" d="M${pad} ${pad}V${o.h - pad}H${o.w - pad}"/>` +
    `<text x="${o.w / 2}" y="${o.h - 12}" text-anchor="middle">${o.xLabel}</text>` +
    `<text transform="translate(14 ${o.h / 2}) rotate(-90)" text-anchor="middle">${o.yLabel}</text>${top}</svg>`
  return { sx, sy, line, svg, pad }
}

export const readout = (rows: [string, string | number][]) =>
  rows.map(([term, value]) => `<dt>${term}</dt><dd>${value}</dd>`).join("")
