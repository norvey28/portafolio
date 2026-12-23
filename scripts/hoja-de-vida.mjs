// Crea la hoja de vida en PDF desde src/datos/resume.json.
//   node scripts/hoja-de-vida.mjs                       -> public/, versión pública, sin celular
//   npm run hv -- "+57 300 000 0000"                    -> generados/, versión para enviar, con celular
import { createWriteStream, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { once } from 'node:events'
import PDFDocument from 'pdfkit'
import { resume } from './revisar.mjs'
import { ARCHIVO_HV, lugarDeEstudio, perfil, periodo } from '../src/datos/formato.js'

const telefono = process.argv[2]
const carpeta = telefono ? 'generados' : 'public'
mkdirSync(carpeta, { recursive: true })

const require = createRequire(import.meta.url)
const fuente = (peso) => require.resolve(`@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${peso}-normal.woff`)
const TINTA = '#12305a', TEXTO = '#20324a', SUAVE = '#52647c'

const b = resume.basics
const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 32, bottom: 28, left: 52, right: 52 },
  lang: 'es-CO',
  info: { Title: `Hoja de vida de ${b.name}`, Author: b.name },
})
const salida = createWriteStream(`${carpeta}/${ARCHIVO_HV}`)
doc.pipe(salida)
doc.registerFont('normal', fuente(400)).registerFont('negrita', fuente(700))
const X = doc.page.margins.left
const ANCHO = doc.page.width - X * 2

const poner = (texto, { f = 'normal', t = 10, c = TEXTO, ...op } = {}) =>
  doc.font(f).fontSize(t).fillColor(c).text(texto, { lineGap: 1.1, ...op })

function seccion(titulo) {
  if (doc.y > doc.page.height - 75) doc.addPage()
  doc.y += 6
  poner(titulo, { f: 'negrita', t: 12.5, c: TINTA })
  doc.moveTo(X, doc.y + 1).lineTo(X + ANCHO, doc.y + 1).lineWidth(0.7).strokeColor('#cfd8e3').stroke()
  doc.y += 5
}
function punto(texto) {
  const y = doc.y
  doc.rect(X + 2, y + 4.6, 3, 3).fill(TINTA)
  doc.font('normal').fontSize(10).fillColor(TEXTO).text(texto, X + 13, y, { width: ANCHO - 13, lineGap: 1.1 })
  doc.x = X
  doc.y += 1
}
const conTitulo = (titulo, resto) => {
  poner(`${titulo}: `, { f: 'negrita', c: TINTA, continued: true })
  poner(resto)
}

poner(b.name, { f: 'negrita', t: 21, c: TINTA })
poner(b.label, { f: 'negrita', t: 12 })
poner([`${b.location.city}, Colombia`, telefono, b.email].filter(Boolean).join('  |  '), { c: SUAVE })
const enlaces = [['LinkedIn', perfil(resume, 'LinkedIn')], ['GitHub', perfil(resume, 'GitHub')], ['Portafolio', b.url]]
enlaces.forEach(([, url], i) => {
  const ultimo = i === enlaces.length - 1
  const visible = url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
  poner(visible, { t: 9.5, c: TINTA, link: url, underline: true, continued: !ultimo })
  if (!ultimo) poner('   ', { t: 9.5, link: null, underline: false, continued: true })
})

seccion('Perfil')
poner(b.summary)

seccion('Experiencia')
resume.work.forEach((w, i) => {
  if (i) doc.y += 4
  poner(`${w.position}, ${w.name}`, { f: 'negrita', t: 10.5, c: TINTA })
  poner(`${w.location}  |  ${periodo(w)}`, { t: 9.5, c: SUAVE })
  doc.y += 1
  w.highlights.forEach(punto)
})

seccion('Habilidades')
resume.skills.forEach((s) => conTitulo(s.name, s.keywords.join(', ')))
conTitulo('Idiomas', resume.languages.map((l) => `${l.language} (${l.fluency})`).join(', '))

seccion('Formación')
resume.education.forEach((e) => conTitulo(e.area, lugarDeEstudio(e)))

seccion('Certificaciones y cursos')
poner(resume.certificates.map((c) => `${c.name} (${c.issuer})`).join('; ') + '.')

doc.end()
await once(salida, 'finish')
console.log(`Hoja de vida creada en ${carpeta}/${ARCHIVO_HV}`)
