<script setup>
import PlantCard from './PlantCard.vue'

// Recibe el array de plantas desde App
defineProps({
  plantas: Array,
})

// Reenvía los avisos de las tarjetas hacia App
const emit = defineEmits(['regar', 'eliminar'])
</script>

<template>
  <div class="lista">
    <!-- v-for recorre el array; :key con el id para que cada una sea única -->
    <PlantCard
      v-for="planta in plantas"
      :key="planta.id"
      :planta="planta"
      @regar="(id) => emit('regar', id)"
      @eliminar="(id) => emit('eliminar', id)"
    />
  </div>
</template>
