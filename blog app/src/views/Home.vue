<template>
    <web-site-page title="HomePage" description="Lorem ipsum dolor sit amet consectetur adipisicing elit">
        <template v-slot:content>
            <card-item show-media>
                <template v-slot:media>
                    <img src="https://picsum.photos/id/237/200/300" alt="dog">
                </template>
                <template v-slot:header>
                    <p>New Offer</p>
                </template>
                <template v-slot:content>
                    <p>Here is your offer, click to get it.</p>
                </template>
                <template v-slot:actions>
                    <blog-button title="Check offer 01" bacakground="bg-red-500" color="text-white"></blog-button>
                    <blog-button title="do this" bacakground="bg-emerald-400"></blog-button>
                </template>
            </card-item>
            <card-item>
                <template v-slot:header>
                    <p>Who are we?</p>
                </template>
                <template v-slot:content>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium tempora unde cumque blanditiis, iusto non possimus itaque corrupti voluptates amet pariatur totam aliquid quaerat dignissimos asperiores sequi autem illum quam?</p>
                </template>
            </card-item>
            <card-item>
                <template v-slot:header>
                    <p>Wanna pick this offer?</p>
                </template>
                <template v-slot:actions>
                    <blog-button title="Yes, take me now" bacakground="bg-olive-300" full-width></blog-button>
                </template>
            </card-item>
        </template>
    </web-site-page>
</template>

<script setup>
import CardItem from '@/components/CardItem.vue';
import WebSitePage from '@/components/WebSitePage.vue';
import BlogButton from '@/components/BlogButton.vue';
</script>