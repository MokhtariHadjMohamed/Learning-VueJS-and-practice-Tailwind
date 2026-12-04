<template>
    <div :class="[
        'card p-4 border-2 border-gray-300 rounded-2xl flex',
        'justify-around items-center my-4 mx-auto shadow-md hover:cursor-crosshair hover:drop-shadow-xl',
        background
    ]">
        <div v-show="showMedia" class="card-media w-1/2">
            <slot name="media"></slot>
        </div>
        <div class="card-details mx-4">
            <div v-show="showHeader" class="card-header text-3xl font-bold mb-4">
                <slot name="header"></slot>
            </div>
            <div v-show="showContent" class="card-content text-xl my-4 mx-auto">
                <slot name="content"></slot>
            </div>
            <div v-show="showAction" class="card-actions m-4 text text-center">
                <slot name="actions"></slot>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    background: {
        type: String,
        default: "bg-white"
    },
    showMedia: {
        type: Boolean,
    },
    showHeader: {
        type: Boolean,
        default: true
    },
    showContent: {
        type: Boolean,
        default: true
    },
    showAction: {
        type: Boolean,
        default: true
    }

})
</script>