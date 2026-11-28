<template> 
    <header class="header bg-amber-600 text-white text-center p-4">
        <h1 class="header-heading text-3xl font-bold">{{title}}</h1>
        <p class="header-text">{{text}}</p>
    </header>
</template>

<script setup>
defineProps({
  title: {
    type: String,
  },
  text: {
    type: String,
    default: "",
  },
})
</script>