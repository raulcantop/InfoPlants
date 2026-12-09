<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import PlantList from './components/PlantList.vue'
import PlantForm from './components/PlantForm.vue'

// Devuelve la fecha de hace X días (para los datos de ejemplo)
function haceDias(dias) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - dias)
  return fecha.toISOString()
}

// Estado: lista de plantas (ref hace que Vue actualice la pantalla al cambiar)
const plantas = ref([
  { id: 1, nombre: 'Potus', tipo: 'Interior', frecuencia: 7, ultimoRiego: haceDias(2) },
  { id: 2, nombre: 'Cactus', tipo: 'Suculenta', frecuencia: 14, ultimoRiego: haceDias(20) },
  { id: 3, nombre: 'Albahaca', tipo: 'Aromática', frecuencia: 2, ultimoRiego: haceDias(3) },
])

// Añade la planta que llega desde el formulario
function agregarPlanta(nuevaPlanta) {
  plantas.value.push({
    ...nuevaPlanta,
    id: Date.now(), // id único
    ultimoRiego: new Date().toISOString(), // al añadirla contamos que se acaba de regar
  })
}

// Pone la fecha de hoy como último riego de la planta
function regarPlanta(id) {
  const planta = plantas.value.find((p) => p.id === id)
  planta.ultimoRiego = new Date().toISOString()
}

// Quita la planta de la lista
function eliminarPlanta(id) {
  plantas.value = plantas.value.filter((p) => p.id !== id)
}
</script>

<template>
  <Header />
  <main>
    <PlantForm @agregar="agregarPlanta" />
    <PlantList :plantas="plantas" @regar="regarPlanta" @eliminar="eliminarPlanta" />
  </main>
</template>
