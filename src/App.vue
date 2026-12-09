<script setup>
import { ref, watch } from 'vue'
import Header from './components/Header.vue'
import PlantForm from './components/PlantForm.vue'
import PlantList from './components/PlantList.vue'
import WateringStats from './components/WateringStats.vue'

// Devuelve la fecha de hace X días (para los datos de ejemplo)
function haceDias(dias) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - dias)
  return fecha.toISOString()
}

// Plantas de ejemplo por si es la primera vez que se abre la web
const plantasEjemplo = [
  { id: 1, nombre: 'Potus', tipo: 'Interior', frecuencia: 7, ultimoRiego: haceDias(2) },
  { id: 2, nombre: 'Cactus', tipo: 'Suculenta', frecuencia: 14, ultimoRiego: haceDias(20) },
  { id: 3, nombre: 'Albahaca', tipo: 'Aromática', frecuencia: 2, ultimoRiego: haceDias(3) },
]

// Mensaje de error por si falla localStorage
const errorGuardar = ref('')

// Intenta leer las plantas guardadas en localStorage
function cargarPlantas() {
  try {
    const guardadas = localStorage.getItem('plantas')
    return guardadas ? JSON.parse(guardadas) : plantasEjemplo
  } catch {
    errorGuardar.value = 'No se han podido cargar las plantas guardadas'
    return plantasEjemplo
  }
}

// Estado: lista de plantas (ref hace que Vue actualice la pantalla al cambiar)
const plantas = ref(cargarPlantas())

// watch: cada vez que cambian las plantas las guardamos en localStorage
// deep: true para que también detecte cambios dentro de cada planta (al regar)
watch(
  plantas,
  (nuevas) => {
    try {
      localStorage.setItem('plantas', JSON.stringify(nuevas))
    } catch {
      errorGuardar.value = 'No se han podido guardar las plantas en el navegador'
    }
  },
  { deep: true },
)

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

  <!-- Aviso si falla el guardado -->
  <p v-if="errorGuardar" class="error">{{ errorGuardar }}</p>

  <main>
    <PlantForm @agregar="agregarPlanta" />

    <section>
      <WateringStats :plantas="plantas" />

      <!-- Contenido condicional: si no hay plantas mostramos un mensaje -->
      <p v-if="plantas.length === 0" class="vacio">
        Todavía no tienes plantas. ¡Añade la primera! 🌱
      </p>
      <PlantList v-else :plantas="plantas" @regar="regarPlanta" @eliminar="eliminarPlanta" />
    </section>
  </main>
</template>
