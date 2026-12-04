<template>
    <form class="form bg-amber-400 w-4/6 mx-auto rounded-xl my-4 p-4 text-center">
        <div class="from-control">
            <label for="text" class="form-label text-2xl font-bold">Text: </label>
            <textarea name="text" id="text" class="form-textarea bg-white w-full h-40 mb-8 block text-2xl border"
                v-model="text"></textarea>
        </div>
        <div class="from-control">
            <label for="color" class="form-label text-2xl font-bold">Color: </label>
            <input class="form-input" type="color" name="color" id="color" v-model="background">
        </div>
        <div class="form-control">
            <the-button @click="addItem" bacakground="bg-red-400" color="text-white" title="Add item"></the-button>
            <the-button @click="editItem" bacakground="bg-blue-400" color="text-white" title="Edit item"></the-button>
        </div>
    </form>
</template>

<script setup>
import TheButton from './ui/TheButton.vue';
import { ref, computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const text = ref(store.getters.getCurentItemText)
const background = ref(store.getters.getCurentItemBackground)

function addItem() {
    const newItem = {
        text: text.value,
        background: background.value
    }

    store.dispatch("addItem", newItem)
}

function editItem() {
    const newItem = {
        text: text.value,
        background: background.value
    }

    store.dispatch("editItem", {
        oldItem: store.getters.getCurentItem,
        newItem: newItem
    })
}

</script>