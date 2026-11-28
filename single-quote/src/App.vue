<script setup>
import PageHeader from './components/PageHeader.vue';
import SingleQuote from './components/SingleQuote.vue';
import quotes from '../quotes.json'
</script>

<template>
  <page-header title="Our inspiring quotes" text="here you can find inspiring quotes"/>
  <div class="quotes w-4/5 mx-auto grid grid-cols-3 gap-4 items-center">
    <single-quote v-for="quote in quotes" :quote="quote.quoteText"/>
  </div>
</template>

<style scoped></style>
