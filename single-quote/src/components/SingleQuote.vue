<template>
    <div class="quote h-full text-center bg-emerald-600 rounded-xl mt-4 ">
        <p class="quote-text p-4 font-bold text-white">{{ quote }}</p>
    </div>
</template>

<script setup>
defineProps({
    quote: {
        type: String,
    }
})
</script>