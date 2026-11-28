<script setup>
import PageHeader from './components/PageHeader.vue';
import PageForm from './components/PageForm.vue';
import quotesData from '../quotes.json'
import { ref, provide } from 'vue'

const quotes = ref(quotesData)

provide('quotes', quotes)

</script>

<template>
  <page-header title="Random Advice" text="Pick your random number, try your luck!" />
  <page-form />
</template>

<style scoped></style>
