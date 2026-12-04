<template>
    <div class="page-container">
        <div class="page-header bg-gray-200 p-4 text-center">
            <h1 class="page-heading text-3xl font-bold">{{ title }}</h1>
            <p class="page-description">{{ description }}</p>
        </div>
        <div class="page-content w-3/4 my-8 mx-auto">
            <slot name="content"></slot>
        </div>
    </div>
</template>

<script setup>

defineProps({
    title: {
        type: String,
        required: true
    },
    description: String,
})

</script>