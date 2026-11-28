<template>
    <form action="" class="form w-4/6 mx-auto my-20">
        <fieldset class="form-fieldset">
            <label class="from-label">
                Luck number
            </label>
            <legend class="form-legend">
                Choose a number
            </legend>
            <input class="from-input" type="number" name="randorm-name" v-model="userNumber">
        </fieldset>
        <fieldset class="form-fieldset">
            <label class="from-label">
                Color
            </label>
            <legend class="form-legend">
                Choose a Color
            </legend>
            <input class="from-input h-20" type="color" name="color-name" v-model="userColor">
        </fieldset>
        <form-result :quote="getAdvice" :color="userColor" />
    </form>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import FormResult from './FormResult.vue';

const userNumber = ref(8)
const userColor = ref('#3b82f6')

const quotes = inject("quotes")

const getAdvice = computed(() => {
    const advice = quotes.value.find(
        (q, i) => i === userNumber.value
    )

    if (!advice) return "unlucky enough, no advice for you"

    return advice.quoteText
})

</script>