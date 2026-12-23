// Funciones que comparten la página, la hoja de vida y los textos de LinkedIn.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

export function fecha(iso) {
  const [anio, mes] = iso.split('-')
  const nombre = MESES[Number(mes) - 1]
  return `${nombre[0].toUpperCase()}${nombre.slice(1)} de ${anio}`
}

export function periodo({ startDate, endDate }) {
  return endDate ? `${fecha(startDate)} a ${fecha(endDate).toLowerCase()}` : `${fecha(startDate)} a hoy`
}

export function lista(elementos) {
  return new Intl.ListFormat('es', { type: 'conjunction' }).format(elementos)
}

export function perfil(resume, red) {
  return resume.basics.profiles.find((p) => p.network === red).url
}

export function lugarDeEstudio(e) {
  return e.endDate ? `${e.institution}, ${fecha(e.endDate).toLowerCase()}` : `${e.institution}, ${e.studyType.toLowerCase()}`
}

export const ARCHIVO_HV = 'hoja-de-vida-norvey-pena.pdf'
