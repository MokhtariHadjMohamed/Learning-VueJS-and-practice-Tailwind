<template>
    <header class="header flex justify-between items-center p-4 bg-gray-600 text-white">
        <div class="header-logo flex items-center">
            <h1 class="header-heading text-3xl font-bold after:content-['_-']">{{ title }}</h1>
            <p class="header-description text-xl">{{ description }}</p>
        </div>
        <div class="nav header-nav">
            <router-link to="/" class="nav-link ml-4 hover:text-amber-300">Home</router-link>
            <router-link to="/blog" class="nav-link ml-4 hover:text-amber-300">Blog</router-link>
            <router-link to="/about" class="nav-link ml-4 hover:text-amber-300">About</router-link>
        </div>
    </header>
</template>

<script setup>
defineProps({
    title: String,
    description: String
})
</script>