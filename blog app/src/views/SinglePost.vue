<template>
    <web-site-page :title="post.title" :description="post.description">
        <template v-slot:content>
            <card-item>
                <template v-slot:content>
                    <p>
                        {{ post.content }}
                    </p>
                </template>
            </card-item>
        </template>
    </web-site-page>
</template>

<script setup>
import CardItem from '@/components/CardItem.vue';
import WebSitePage from '@/components/WebSitePage.vue';
import { inject } from 'vue';

import { useRoute } from 'vue-router';

const route = useRoute();
const postId = route.params.id;

const posts = inject("posts")
const post = getPost(postId)

function getPost(id) {
    const post = posts.find(p => p.id == id)

    return post || {
        id: 0,
        title: "no post",
        content: "no content",
        description: "no description"
    }
}


defineProps({
    description: String,
})
</script>