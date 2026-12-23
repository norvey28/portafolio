// Detiene la publicación si los datos se contradicen o les falta algo.
import { readFileSync } from 'node:fs'

export const resume = JSON.parse(readFileSync(new URL('../src/datos/resume.json', import.meta.url), 'utf8'))

const errores = []
const { antes, ahora } = resume.meta.portafolio.comparacion
const tiempos = new RegExp(`\\b${antes} segundos a un máximo de ${ahora}\\b`)
if (!tiempos.test(resume.basics.summary)) errores.push(`El resumen no dice "${antes} segundos a un máximo de ${ahora}", como la gráfica del portafolio.`)
if (!resume.work.some((w) => w.highlights.some((h) => tiempos.test(h)))) errores.push(`Ningún logro dice "${antes} segundos a un máximo de ${ahora}", como la gráfica del portafolio.`)
for (const w of resume.work) {
  for (const f of [w.startDate, w.endDate]) if (f && !/^\d{4}-(0[1-9]|1[0-2])$/.test(f)) errores.push(`${w.name}: la fecha "${f}" debe ser AAAA-MM.`)
  if (!w.startDate) errores.push(`${w.name}: falta la fecha de inicio.`)
  if (w.endDate && w.endDate < w.startDate) errores.push(`${w.name}: termina antes de empezar.`)
}
if (/\+?57[\s-]?3\d{2}|\b3\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/.test(JSON.stringify(resume))) errores.push('Hay un número de celular. Este archivo es público: usa "npm run hv" para incluirlo solo en tu PDF.')

if (errores.length) {
  console.error('Corrige src/datos/resume.json:\n- ' + errores.join('\n- '))
  process.exit(1)
}
