<script setup>
import ComparacionTiempos from './components/ComparacionTiempos.vue'
import resume from './datos/resume.json'
import { ARCHIVO_HV, lista, lugarDeEstudio, perfil, periodo } from './datos/formato.js'

const { basics, work, projects, skills, languages, education, meta } = resume
const web = meta.portafolio
const linkedin = perfil(resume, 'LinkedIn')
const github = perfil(resume, 'GitHub')
</script>

<template>
  <a class="saltar" href="#contenido">Ir al contenido</a>

  <div class="portada">
    <header class="ancho cabecera">
      <a class="nombre" href="#inicio">Norvey Peña</a>
      <nav aria-label="Secciones">
        <a href="#experiencia">Experiencia</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>

    <section id="inicio" class="ancho inicio">
      <h1>{{ web.titular }}</h1>
      <p class="presentacion">{{ web.presentacion }}</p>
      <p class="acciones">
        <a class="boton" :href="`mailto:${basics.email}`">Escribirme</a>
        <a :href="`/${ARCHIVO_HV}`" download>Descargar hoja de vida</a>
        <a :href="linkedin" target="_blank" rel="noopener noreferrer">Ver LinkedIn</a>
      </p>
      <ComparacionTiempos :antes="web.comparacion.antes" :ahora="web.comparacion.ahora" />
    </section>
  </div>

  <main id="contenido" class="ancho">
    <section id="experiencia" class="bloque">
      <h2>Experiencia</h2>
      <ol class="empleos">
        <li v-for="w in work" :key="w.name">
          <h3>{{ w.name }}</h3>
          <p class="cargo">{{ w.position }}</p>
          <p class="fechas">{{ periodo(w) }}</p>
          <ul>
            <li v-for="h in w.highlights.slice(0, web.logrosPorEmpleo)" :key="h">{{ h }}</li>
          </ul>
        </li>
      </ol>
    </section>

    <section id="proyectos" class="bloque">
      <h2>Proyectos</h2>
      <ul class="proyectos">
        <li v-for="p in projects" :key="p.url">
          <h3>{{ p.name }}</h3>
          <p>{{ p.description }}</p>
          <p class="tecnologias">Hecho con {{ lista(p.keywords) }}.</p>
          <a :href="p.url" target="_blank" rel="noopener noreferrer" :aria-label="`Ver el código de ${p.name} en GitHub`">Ver el código</a>
        </li>
      </ul>
    </section>

    <section id="conocimientos" class="bloque">
      <h2>Conocimientos</h2>
      <dl>
        <div v-for="s in skills" :key="s.name">
          <dt>{{ s.name }}</dt>
          <dd>{{ lista(s.keywords) }}</dd>
        </div>
        <div>
          <dt>Idiomas</dt>
          <dd>{{ lista(languages.map((l) => `${l.language} (${l.fluency})`)) }}</dd>
        </div>
      </dl>
    </section>

    <section id="formacion" class="bloque">
      <h2>Formación</h2>
      <dl>
        <div v-for="e in education" :key="e.area">
          <dt>{{ e.area }}</dt>
          <dd>{{ lugarDeEstudio(e) }}</dd>
        </div>
      </dl>
    </section>
  </main>

  <footer id="contacto" class="contacto">
    <div class="ancho">
      <h2>¿Hablamos?</h2>
      <a class="correo" :href="`mailto:${basics.email}`">{{ basics.email }}</a>
      <p>
        <a :href="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a :href="github" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </div>
  </footer>
</template>
