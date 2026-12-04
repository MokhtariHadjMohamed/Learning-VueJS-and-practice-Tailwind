<template>
    <web-site-page title="HomePage" description="Lorem ipsum dolor sit amet consectetur adipisicing elit">
        <template v-slot:content>
            <div class="posts md:grid grid-cols-2 gap-5">
                <blog-post v-for="post in posts" :title="post.title" :description="post.description" :id="post.id"></blog-post>
            </div>
        </template>
    </web-site-page>
</template>

<script setup>
import WebSitePage from '@/components/WebSitePage.vue';
import BlogPost from '@/components/BlogPost.vue';
import { inject } from 'vue';

const posts = inject('posts')
</script>