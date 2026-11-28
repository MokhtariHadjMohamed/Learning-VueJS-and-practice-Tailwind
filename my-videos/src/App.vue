<script setup>
import VideoForm from './components/VideoForm.vue';
import VideoTable from './components/VideoTable.vue';
import VideoControls from './components/VideoControls.vue';
import PageSection from './components/PageSection.vue';
import { ref, computed } from 'vue'

var videos = ref([])

const rules = ref({
  reverse: false,
  sortById: false,
  sortByName: false
})

const displayedVideos = computed(() => {
  let final = [...videoWithId.value]

  if (rules.value.sortById) final = byId.value
  if (rules.value.sortByName) final = byName.value

  return rules.value.reverse ? final.reverse() : final
})

const byId = computed(() => {
  const result = [...videoWithId.value].sort((a, b) => a.id - b.id)
  return result
})

const byName = computed(() => {
  const result = [...videoWithId.value].sort((a, b) => {
    const nameA = a.name.toLowerCase()
    const nameB = b.name.toLowerCase()

    if (nameA > nameB) return 1
    if (nameA < nameB) return -1
    return 0
  })
  return result
})

const videoWithId = computed(() => {
  const result = [...videos.value].map((video, index) => ({
    ...video,
    id: video.id ? video.id : index + 1
  }))
  return result
})

function addVideo(payloead) {
  const { url, name } = payloead

  videos.value.push({
    name: name,
    url: url
  })
}

function changeOrder(payloead) {
  const { name, checked } = payloead
  rules.value[name] = checked
}

function deleteVideo(video) {
  videos.value = videos.value.filter(v => v.name != video.name && v.url != video.url);
}
</script>

<template>
  <video-form @addVideo="addVideo" />
  <page-section title="My Videos">
    <template v-slot:content>
      <video-table :videos="displayedVideos" @deleteVideo="deleteVideo" />
    </template>
    <template v-slot:controls>
      <video-controls @changeOrder="changeOrder" :rules="rules" />
    </template>
  </page-section>
</template>

<style scoped></style>
