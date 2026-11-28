<template>
    <div class="video-controls bg-orange-300 p-2 m-4 rounded-xl flex justify-around items-center">
        <div class="control">
            <input :checked="rules.reverse" type="checkbox" @change="changeOrder" name="reverse" id="reverse" class="size-4 mr-1">
            <label for="reverse" class="text-2xl">Reverse</label>
        </div>
        <div class="control">
            <input :checked="rules.sortById" type="checkbox" @change="changeOrder" name="sortById" id="sortById" class="size-4 mr-1">
            <label for="sortById" class="text-2xl">Sort by id</label>
        </div>
        <div class="control">
            <input :checked="rules.sortByName" type="checkbox" @change="changeOrder" name="sortByName" id="sortByName" class="size-4 mr-1">
            <label for="sortByName" class="text-2xl">Sort by name</label>
        </div>
    </div>

</template>

<script setup>
const emit = defineEmits(['changeOrder'])


defineProps(
    {
        rules: {
            type: Object,
            required: true,
            default: {}
        },
    }
)

function changeOrder(event){
    emit('changeOrder', {
        name: event.target.name,
        checked: event.target.checked
    })
}

</script>