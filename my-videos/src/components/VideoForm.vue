<template>
    <form class="form bg-amber-500 p-4 text-center">
        <div class="form-group m-4">
            <label for="url" class="from-label text-xl mr-1 font-bold">Video url</label>
            <input v-model="videoUrl" type="url" id="url" class="border-b text-2xl">
        </div>
        <div class="form-group m-4">
            <label for="name" class="from-name text-xl mr-1 font-bold">Name</label>
            <input v-model="videoName" type="text" id="name" class="border-b text-2xl">
        </div>
        <button @click.prevent="addVideo" class="form-button py-2 px-4 rounded-xl text-2xl m-4 bg-green-500">Add Video</button>
    </form>
</template>

<script setup>
import {ref} from 'vue'

const videoUrl = ref('')
const videoName = ref('')

const emit = defineEmits(["addVideo"])

function addVideo(){
    emit("addVideo", {
        url: videoUrl.value,
        name: videoName.value
    })
}

</script>