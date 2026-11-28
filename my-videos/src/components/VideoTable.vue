<template>
    <table class="table w-full border-collapse">
        <thead>
            <tr class="table-row text-left bg-gray-400">
                <th class="table-headCell p-2">Id</th>
                <th class="table-headCell p-2">Title</th>
                <th class="table-headCell p-2">URL</th>
                <th class="table-headCell p-2">Delete</th>
            </tr>
        </thead>
        <tbody>
            <tr class="table-row text-left" v-for="video in videos" :key="video.id">
                <td class="table-cell p-2">#{{video.id}}</td>
                <td class="table-cell p-2">{{video.name}}</td>
                <td class="table-cell p-2">{{video.url}}</td>
                <td class="table-cell p-2 text-red-500 text-center font-black cursor-pointer" @click="deleteVideo(video)">X</td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
const emit = defineEmits(["deleteVideo"])

const props = defineProps({
    videos: {
        type: Array,
        requierd: true
    }
})


function deleteVideo(video){
    emit("deleteVideo",video)
}
</script>