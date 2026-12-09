<script setup>
import { computed } from 'vue'
import { necesitaAgua } from '../riego.js'

// Recibe todas las plantas para sacar las estadísticas
const props = defineProps({
  plantas: Array,
})

// Cuántas plantas necesitan agua ahora mismo
const conSed = computed(() => props.plantas.filter((p) => necesitaAgua(p)).length)
// Cuántas están bien
const regadas = computed(() => props.plantas.length - conSed.value)
</script>

<template>
  <div class="estadisticas">
    <div class="dato">
      <span class="numero">{{ plantas.length }}</span>
      <span>plantas</span>
    </div>
    <div class="dato azul">
      <span class="numero">{{ conSed }}</span>
      <span>necesitan agua</span>
    </div>
    <div class="dato verde">
      <span class="numero">{{ regadas }}</span>
      <span>bien regadas</span>
    </div>
  </div>
</template>
