<template>
  <div class="result-box border p-4 my-8 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-center">
    <p class="result-titl text-5xl mb-8 font-bold">Here is you advice</p>
    <div class="result-text text-3xl" :style="{color: color}">{{ quote }}</div>
  </div>
</template>

<script setup>
defineProps({
  quote: {
    type: String,
  },
  color: {
    type: String
  }
})
</script>