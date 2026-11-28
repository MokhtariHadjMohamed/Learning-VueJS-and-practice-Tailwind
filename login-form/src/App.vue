<script setup>
import FormInput from './components/FormInput.vue';
import FormButton from './components/FormButton.vue';
import { ref, computed } from 'vue'

const username = ref({
  value: "",
  rules: {
    required: true,
    min: 4,
  },
  error: ''
})

const password = ref({
  value: "",
  rules: {
    required: true,
    min: 8
  },
  error: ''
})

const isValid = computed(() => {
  return !username.value.error && !password.value.error
})

function update({ name, value, error }) {
  if (name == "username") {
    username.value.error = error
    username.value.value = value
  } else {
    password.value.error = error
    password.value.value = value
  }
}

function onSubmit() {
  console.log(username.value)
  console.log(password.value)
}

</script>

<template>
  <form action="" class="form bg-amber-100 p-8 rounded-xl" @submit.prevent="onSubmit">
    <form-input :value="username.value" @update-value="update" :rules="username.rules" :error="username.error"
      label="Username" type-input="text" placeholder="username" name="username" autocomplete="username" />
    <form-input :value="password.value" @update-value="update" :rules="password.rules" :error="password.error"
      label="Passsword" type-input="password" placeholder="password" name="password" />
    <form-button text="Login" :disabled="!isValid" />
  </form>
</template>
