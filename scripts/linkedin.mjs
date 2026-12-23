// Crea los textos para copiar en LinkedIn, que no permite actualizar el perfil desde afuera.
import { mkdirSync, writeFileSync } from 'node:fs'
import { resume } from './revisar.mjs'
import { lugarDeEstudio, periodo } from '../src/datos/formato.js'

const LIMITES = { titular: 220, acerca: 2600, empleo: 2000 }
const cabe = (nombre, texto, max) => {
  if (texto.length > max) throw new Error(`${nombre} tiene ${texto.length} caracteres y LinkedIn admite ${max}.`)
  return texto
}

const principales = resume.skills.slice(0, 2).flatMap((s) => s.keywords).filter((k) => /Spring Boot|PostgreSQL/.test(k)).map((k) => k.replace(/ \(.*\)/, ''))
const titular = cabe('El titular', [resume.basics.label, ...principales, 'Vue'].join(' | '), LIMITES.titular)
const partes = [
  `TITULAR\n${titular}`,
  `ACERCA DE\n${cabe('Acerca de', resume.basics.summary, LIMITES.acerca)}`,
  ...resume.work.map((w) => `EXPERIENCIA: ${w.name}\nCargo: ${w.position}\nFechas: ${periodo(w)}\nUbicación: ${w.location}\nDescripción:\n${cabe(w.name, w.highlights.map((h) => `• ${h}`).join('\n'), LIMITES.empleo)}`),
  `EDUCACIÓN\n${resume.education.map((e) => `${e.area}: ${lugarDeEstudio(e)}`).join('\n')}`,
  `APTITUDES\n${resume.skills.flatMap((s) => s.keywords).map((k) => k.replace(/ \(.*\)/, '')).join(', ')}`,
]
mkdirSync('generados', { recursive: true })
writeFileSync('generados/textos-linkedin.txt', partes.join('\n\n----------\n\n') + '\n')
console.log('Textos creados en generados/textos-linkedin.txt')
