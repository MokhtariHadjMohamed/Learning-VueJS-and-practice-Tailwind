<template>
    <button
        class="button block w-full bg-green-300 p-2 rounded-xl font-bold cursor-pointer hover:bg-green-600 disabled:bg-green-100"
        :disabled="disabled">
        {{text}}
    </button>
</template>

<script setup>
defineProps({
    text: String,
    disabled: Boolean
})
</script>