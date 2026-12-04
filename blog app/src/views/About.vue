<template>
    <web-site-page title="About" description="Lorem ipsum dolor sit amet consectetur adipisicing elit">
        <template v-slot:content>
            <card-item>
                <template v-slot:content>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium tempora unde cumque blanditiis, iusto non possimus itaque corrupti voluptates amet pariatur totam aliquid quaerat dignissimos asperiores sequi autem illum quam?</p>
                </template>
                <template v-slot:actions>
                    <blog-button title="call us:5557555" bacakground="bg-amber-100"></blog-button>
                    <blog-button title="Yes, take me now" bacakground="bg-green-300"></blog-button>
                    <blog-button title="Yes, take me now" bacakground="bg-blue-300"></blog-button>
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