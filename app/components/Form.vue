<script setup>
import { reactive, ref } from 'vue'
import * as v from 'valibot'

const toast = useToast()

const schema = v.object({
  name: v.pipe(
    v.string(),
    v.minLength(2, 'Name must be at least 2 characters')
  ),
  email: v.pipe(v.string(), v.email('Invalid email address')),
  message: v.pipe(
    v.string(),
    v.minLength(5, 'Message must be at least 5 characters')
  )
})

const loading = ref(false)

const state = reactive({
  name: '',
  email: '',
  message: ''
})

const submitLead = async () => {
  loading.value = true

  try {
    const response = await fetch(
      'http://localhost:5678/webhook/lead_scraper_crm_automation',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(state)
      }
    )

    // Reset form
    state.name = ''
    state.email = ''
    state.message = ''

    if (!response.ok) {
      return toast.add({
        title: 'Error',
        description: 'Failed to submit lead.',
        color: 'red'
      })
    }
    toast.add({
      title: 'Success',
      description: 'Lead submitted!',
      color: 'green'
    })
  } catch (error) {
    toast.add({
      title: 'Error',
      description: 'Failed to submit lead.',
      color: 'red'
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <UCard class="w-full max-w-md">
      <template #header>
        <h2 class="text-xl font-bold text-center">Submit a Lead</h2>
      </template>

      <UForm
        :schema="schema"
        :state="state"
        @submit="submitLead"
        class="space-y-4"
      >
        <UFormField label="Name">
          <UInput
            class="w-full"
            v-model="state.name"
            placeholder="Enter your name"
          />
        </UFormField>

        <UFormField label="Email">
          <UInput
            class="w-full"
            v-model="state.email"
            type="email"
            placeholder="Enter your email"
          />
        </UFormField>

        <UFormField label="Message">
          <UTextarea
            class="w-full"
            v-model="state.message"
            placeholder="Describe your request..."
          />
        </UFormField>

        <UButton type="submit" block :loading="loading"> Submit Lead </UButton>
      </UForm>
    </UCard>
  </div>
</template>
