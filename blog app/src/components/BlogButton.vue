<template>
    <router-link :class="[
        'button m-2 p-2 rounded-xl font-bold text-xl hover:cursor-pointer hover:brightness-75 inline-block ',
        bacakground,
        color,
        { 'w-full block': fullWidth }
    ]" :to="link">{{ title }}</router-link>
</template>

<script setup>
const prope = defineProps({
    title: {
        type: String,
        default: 'Click Here'
    },
    link: {
        type: String,
        default: '/'
    },
    bacakground: {
        type: String,
        default: "bg-gray-300"
    },
    color: {
        type: String,
        default: "text-black"
    },
    fullWidth: {
        type: Boolean,
        default: false
    }
})

</script>