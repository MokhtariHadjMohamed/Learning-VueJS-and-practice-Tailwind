<template>
    <card-item show-media>
        <template v-slot:media>
            <img :src="`https://picsum.photos/id/${id}/1920/1080`" alt="thumbnail"
                class="post-thumbnail hidden max-w-full md:block">
        </template>
        <template v-slot:header>
            <h2 class="post-title inline-block p-2 bg-amber-200 rounded-xl text-2xl">{{ title }}</h2>
        </template>
        <template v-slot:content>
            <p>{{ description }}</p>
        </template>
        <template v-slot:actions>
            <blog-button :link="`blog/${id}`" title="Read Me" bacakground="bg-red-500" color="text-white" full-width></blog-button>
        </template>
    </card-item>
</template>

<script setup>
import CardItem from './CardItem.vue';
import BlogButton from './BlogButton.vue';

defineProps({
    id: {
        type: String,
        default: "50"
    },
    title: String,
    description: String
})
</script>