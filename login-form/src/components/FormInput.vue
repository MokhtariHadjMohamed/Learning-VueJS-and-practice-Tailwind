<template>
    <div class="form-label flex justify-between">
        <label :for="name">{{ label }}</label>
        <div class="form-error text-red-400">{{ error }}</div>
    </div>
    <input :value="value" @input="input" class="from-input bg-white py-2 px-4 my-4" :type="typeInput" :name="name"
        :id="name" :placeholder="placeholder" :autocomplete="autocomplete">
</template>

<script setup>
const emit = defineEmits(['updateValue'])

const props = defineProps({
    value: {
        type: String,
        required: true
    },
    error: {
        type: String
    },
    label: {
        type: String,
    },
    autocomplete: {
        type: String,
        default: 'off'
    },
    name: {
        type: String
    },
    typeInput: {
        type: String,
        default: 'text'
    },
    placeholder: {
        type: String,
    },
    rules: {
        type: Object,
        default: () => {
            return {}
        }
    }
})

function validate(value) {
    if (props.rules.required && value.length === 0)
        return "Required"

    if (props.rules.min && props.rules.min > value.length)
        return `Min length is ${props.rules.min}`

    return ""
}

function input(event) {
    emit('updateValue', {
        name: props.name,
        value: event.target.value,
        error: validate(event.target.value)
    })
}

emit('updateValue', {
    name: props.name,
    value: props.value,
    error: validate(props.value),
})
</script>