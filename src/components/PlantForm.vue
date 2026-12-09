<script setup>
import { ref } from 'vue'

// Avisamos al padre cuando se añade una planta (hijo -> padre)
const emit = defineEmits(['agregar'])

// Campos del formulario. Con v-model quedan enlazados al input (campo controlado)
const nombre = ref('')
const tipo = ref('Interior')
const frecuencia = ref(7)
const error = ref('')

function enviarFormulario() {
  // Validación: el nombre no puede estar vacío
  if (nombre.value.trim() === '') {
    error.value = 'El nombre de la planta es obligatorio'
    return
  }
  // Validación: la frecuencia tiene que ser al menos 1 día
  if (frecuencia.value < 1) {
    error.value = 'La frecuencia de riego tiene que ser de 1 día o más'
    return
  }

  // Mandamos la planta nueva al padre
  emit('agregar', {
    nombre: nombre.value.trim(),
    tipo: tipo.value,
    frecuencia: Number(frecuencia.value),
  })

  // Limpiamos el formulario
  nombre.value = ''
  frecuencia.value = 7
  error.value = ''
}
</script>

<template>
  <!-- .prevent evita que la página se recargue al enviar -->
  <form class="formulario" @submit.prevent="enviarFormulario">
    <h2>Nueva planta</h2>

    <label>Nombre</label>
    <input v-model="nombre" type="text" placeholder="Ej: Monstera" />

    <label>Tipo</label>
    <select v-model="tipo">
      <option>Interior</option>
      <option>Exterior</option>
      <option>Suculenta</option>
      <option>Aromática</option>
    </select>

    <label>Regar cada (días)</label>
    <input v-model.number="frecuencia" type="number" min="1" />

    <!-- El error solo aparece si hay algo escrito en "error" -->
    <p v-if="error" class="error">{{ error }}</p>

    <button type="submit">Añadir planta</button>
  </form>
</template>
