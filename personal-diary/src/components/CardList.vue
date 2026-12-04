<template>
    <div class="cards md:grid grid-cols-4 block max-w-4/5 mx-auto my-4">
        <the-card v-for="item in items" :key="item.id ?? item.text" :style="{ backgroundColor: item.background }">
            <template v-slot:content>
                {{ item.text }}
            </template>
            <template v-slot:actions>
                <the-button @click="deleteItem(item)" bacakground="bg-red-400" color="text-white"
                    title="Delete"></the-button>
                <the-button @click="changeCurrentItem(item)" bacakground="bg-blue-400" color="text-white"
                    title="Edit"></the-button>
            </template>
        </the-card>
    </div>
</template>

<script setup>
import TheCard from './ui/TheCard.vue';
import TheButton from './ui/TheButton.vue';
import { useStore } from 'vuex'

const store = useStore()
const emit = defineEmits(['editButtonClicked'])

defineProps({
    items: Array
})

function deleteItem(item) {
    store.dispatch('deleteItem', item)
}

function changeCurrentItem(item) {
    store.dispatch('updateCurrentItem', item)
    emit('editButtonClicked', true)
}
</script>