# Portafolio de Norvey Peña

Página personal hecha con Vue 3 y Vite, publicada en Vercel: <https://portafolio-three-eosin.vercel.app>

## Una sola fuente de datos

Todo sale de `src/datos/resume.json`, basado en el formato [JSON Resume](https://jsonresume.org):

| Resultado | Cómo se actualiza |
|---|---|
| Página web | Sola, con cada publicación |
| Hoja de vida en PDF, sin celular | Sola, con cada publicación; se descarga desde la página |
| Hoja de vida para enviar, con celular | `npm run hv -- "+57 300 000 0000"` la crea en `generados/` |
| Textos para LinkedIn | `npm run linkedin` los crea en `generados/`; se pegan a mano |

La página muestra los primeros logros de cada empleo, así que los más importantes van de primeros.
Si los tiempos de la gráfica no coinciden con los textos, la publicación se detiene.

## Correr en local

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev
```

`npm run build` genera la versión de producción en `dist/`.
