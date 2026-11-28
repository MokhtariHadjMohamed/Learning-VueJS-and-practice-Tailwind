<template> 
    <div class="section mx-20">
        <h2 class="section-title text-center text-4xl font-bold my-8">{{ title }}</h2>
        <div class="section-controls">
            <slot name="controls"></slot>
        </div>
        <div class="section-content">
            <slot name="content"></slot>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: String
})
</script>