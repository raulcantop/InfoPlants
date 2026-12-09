<script setup>
import { computed } from 'vue'

// Props: datos que recibe del padre (PlantList)
const props = defineProps({
  planta: Object,
})

// Emits: eventos con los que avisa al padre (hijo -> padre)
const emit = defineEmits(['regar', 'eliminar'])

// Calcula cuántos días han pasado desde el último riego
const diasSinRegar = computed(() => {
  const hoy = new Date()
  const ultimo = new Date(props.planta.ultimoRiego)
  const milisegundos = hoy - ultimo
  return Math.floor(milisegundos / (1000 * 60 * 60 * 24))
})

// La planta necesita agua si han pasado los días que indica su frecuencia
const necesitaAgua = computed(() => diasSinRegar.value >= props.planta.frecuencia)
</script>

<template>
  <!-- Si necesita agua le añadimos la clase "sed" para que se vea distinta -->
  <div class="tarjeta" :class="{ sed: necesitaAgua }">
    <h3>{{ planta.nombre }}</h3>
    <p>Tipo: {{ planta.tipo }}</p>
    <p>Regar cada {{ planta.frecuencia }} días</p>
    <p>Último riego: hace {{ diasSinRegar }} días</p>

    <!-- v-if / v-else: mensaje distinto según si necesita agua o no -->
    <p v-if="necesitaAgua" class="aviso">💧 ¡Necesita agua!</p>
    <p v-else class="ok">✅ Está bien regada</p>

    <div class="botones">
      <!-- Al pulsar avisamos al padre mandando el id de la planta -->
      <button @click="emit('regar', planta.id)">Regar</button>
      <button class="borrar" @click="emit('eliminar', planta.id)">Eliminar</button>
    </div>
  </div>
</template>
