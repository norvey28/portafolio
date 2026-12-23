<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({ antes: { type: Number, required: true }, ahora: { type: Number, required: true } })
const ANTES = props.antes
const AHORA = props.ahora

const corriendo = ref(false)
const segundos = ref(null) // null: gráfico quieto, con los tiempos completos
let inicio = 0
let cuadro = 0

const t = computed(() => (segundos.value === null ? ANTES : segundos.value))
const anchoAntes = computed(() => Math.min(t.value, ANTES) / ANTES)
const anchoAhora = computed(() => Math.min(t.value, AHORA) / ANTES)

const mensaje = computed(() => {
  if (segundos.value === null) return 'Reúne todos los contratos de la empresa, con sus totales.'
  if (segundos.value < AHORA) return 'Las dos empezaron al mismo tiempo.'
  if (segundos.value < ANTES) return 'La nueva ya terminó. La anterior sigue cargando.'
  return 'Ahora sí terminaron las dos. Eso esperaba la gente cada vez.'
})

function avanzar(ahora) {
  segundos.value = Math.min((ahora - inicio) / 1000, ANTES)
  if (segundos.value < ANTES) cuadro = requestAnimationFrame(avanzar)
  else corriendo.value = false
}

function alternar() {
  cancelAnimationFrame(cuadro)
  if (corriendo.value) {
    corriendo.value = false
    segundos.value = null
    return
  }
  corriendo.value = true
  segundos.value = 0
  inicio = performance.now()
  cuadro = requestAnimationFrame(avanzar)
}

onBeforeUnmount(() => cancelAnimationFrame(cuadro))
</script>

<template>
  <figure class="comparacion">
    <figcaption>Lo que tardaba la consulta más pesada, y lo que tarda ahora</figcaption>
    <div class="fila">
      <span class="etiqueta">Antes</span>
      <span class="pista"><span class="barra antes" :style="{ transform: `scaleX(${anchoAntes})` }"></span></span>
      <span class="valor">{{ Math.floor(Math.min(t, ANTES)) }} segundos</span>
    </div>
    <div class="fila">
      <span class="etiqueta">Ahora</span>
      <span class="pista"><span class="barra" :style="{ transform: `scaleX(${anchoAhora})` }"></span></span>
      <span class="valor">{{ Math.floor(Math.min(t, AHORA)) }} segundos</span>
    </div>
    <div class="pie">
      <button type="button" @click="alternar">{{ corriendo ? 'Detener' : 'Ver en tiempo real' }}</button>
      <p aria-live="polite">{{ mensaje }}</p>
    </div>
  </figure>
</template>
