<script setup>
import TheHeader from './components/ui/TheHeader.vue';
import InputForm from "./components/InputForm.vue"
import CardList from './components/CardList.vue';
import { ref, computed } from 'vue'
import { useStore } from 'vuex'

const newKey = ref('')

const store = useStore()
const getMessage = computed(() => store.state.message)

store.dispatch("loadAllItems")
const items = computed(() => store.getters.getItems)

function changeMessage(params) {
  store.dispatch('setMessage', 'hello one')
}
</script>

<template>
  <the-header title="Presonal Diary" description="this is my diary"></the-header>
  <h1>{{ getMessage }}</h1>
  <button @click="changeMessage">change mesage</button>
  <input-form :key="newKey"></input-form>
  <card-list @editButtonClicked="newKey = Math.random()" :items="items"></card-list>
</template>

<style scoped></style>
