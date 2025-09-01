<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({
  maxMessage: { type: Number, default: 1000 },
  saveKey: { type: String, default: 'contact_messages' },
})

const emit = defineEmits(['submit'])
const form = reactive({ fullName: '', email: '', phone: '', message: '' })
const touched = reactive({ fullName: false, email: false, message: false })
const errors  = reactive({ fullName: '', email: '', message: '' })
const loading = ref(false)
const success = ref(false)
const errorText = ref('')

const touch = (f) => { touched[f] = true; validateField(f) }
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function validateField(f) {
  switch (f) {
    case 'fullName': errors.fullName = form.fullName ? '' : 'Required'; break
    case 'email': errors.email = !form.email ? 'Required' : (emailOk(form.email) ? '' : 'Invalid email'); break
    case 'message': {
      const len = form.message.length
      errors.message = len < 1 ? 'Min 1 chars' : (len > props.maxMessage ? `Max ${props.maxMessage} chars` : '')
      break
    }
  }
}
function validateAll() {
  ;['fullName','email','message'].forEach(touch)
  return !(errors.fullName || errors.email || errors.message)
}

function resetForm() {
  Object.assign(form, { fullName: '', email: '', phone: '', message: '' })
  Object.keys(touched).forEach(k => touched[k] = false)
  Object.keys(errors).forEach(k => errors[k] = '')
  success.value = false
  errorText.value = ''
}

function saveToLocalStorage(payload) {
  try {
    const key = props.saveKey
    const arr = JSON.parse(localStorage.getItem(key) || '[]')
    arr.push({ ...payload, createdAt: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(arr))
  } catch (e) {
    console.error(e)
    // 
  }
}

async function onSubmit() {
  errorText.value = ''
  success.value = false
  if (!validateAll()) return
  loading.value = true
  try {
    const payload = { ...form }
    saveToLocalStorage(payload)
    emit('submit', payload)
    success.value = true
    resetForm()
  } catch (e) {
    errorText.value = e?.message || 'Unexpected error.'
  } finally {
    loading.value = false
  }
}
defineExpose({ resetForm })
</script>

<template>
  <form @submit.prevent="onSubmit" novalidate class="space-y-4">
    <div class="gap-4">
      <div>
        <input
          v-model.trim="form.fullName"
          @blur="touch('fullName')"
          :aria-invalid="!!errors.fullName"
          class="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="Name"
          required
        />
        <p v-if="touched.fullName && errors.fullName" class="mt-1 text-xs text-red-600">{{ errors.fullName }}</p>
      </div>

      <div class="mt-4">
        <input
          type="email"
          v-model.trim="form.email"
          @blur="touch('email')"
          :aria-invalid="!!errors.email"
          class="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="Email"
          required
        />
        <p v-if="touched.email && errors.email" class="mt-1 text-xs text-red-600">{{ errors.email }}</p>
      </div>

      <div class="md:col-span-2 mt-4">
          <input
          type="tel"
          v-model.trim="form.phone"
          class="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="Phone Number"
        />
      </div>
    </div>

    <div class="mt-4 ">
      <textarea
        v-model.trim="form.message"
        @blur="touch('message')"
        :aria-invalid="!!errors.message"
        rows="6"
        class="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        placeholder="Message"
        required
      ></textarea>
      <div class="mt-1 flex items-center justify-between text-xs text-gray-500">
        <span v-if="touched.message && errors.message" class="text-red-600">{{ errors.message }}</span>
      </div>
    </div>

    <div class="flex justify-end">
      <button
        type="submit"
        :disabled="loading"
        class="inline-flex items-center gap-2 rounded bg-[#0b3a78] hover:bg-[#0a336a] text-white px-5 py-2.5 font-semibold disabled:opacity-60"
      >
        <svg v-if="loading" class="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
        </svg>
        <span>Submit Message</span>
        <span aria-hidden="true">></span>
      </button>
    </div>

    <p v-if="success" class="rounded border border-green-200 bg-green-50 text-green-700 px-4 py-3 text-sm">
      ✅ Pesan tersimpan.
    </p>
    <p v-if="errorText" class="rounded border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
      ❌ {{ errorText }}
    </p>
  </form>
</template>


