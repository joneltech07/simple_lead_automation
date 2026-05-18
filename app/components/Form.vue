<script setup>
import { reactive, ref } from "vue";
import * as v from "valibot";

const toast = useToast();

const schema = v.object({
  name: v.pipe(
    v.string(),
    v.minLength(2, "Name must be at least 2 characters"),
  ),
  email: v.pipe(v.string(), v.email("Invalid email address")),
  message: v.pipe(
    v.string(),
    v.minLength(5, "Message must be at least 5 characters"),
  ),
});

const loading = ref(false);

const state = reactive({
  name: "",
  email: "",
  message: "",
});

const submitLead = async () => {
  loading.value = true;

  try {
    const response = await fetch(
      "https://joneltech7-n8n-app.hf.space/webhook/lead_scraper_crm_automation",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(state),
      },
    );

    // Reset form
    state.name = "";
    state.email = "";
    state.message = "";

    if (!response.ok) {
      return toast.add({
        title: "Error",
        description: "Failed to submit lead.",
        color: "red",
      });
    }
    toast.add({
      title: "Success",
      description: "Lead submitted!",
      color: "green",
    });
  } catch (error) {
    toast.add({
      title: "Error",
      description: "Failed to submit lead.",
      color: "red",
    });
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="w-full max-w-md mx-auto">
    <UCard
      class="w-full bg-slate-900/50 backdrop-blur-sm border-slate-800 shadow-2xl rounded-2xl"
      :ui="{
        header: { padding: 'px-6 py-6 sm:px-8' },
        body: { padding: 'px-6 py-6 sm:px-8' },
      }"
    >
      <template #header>
        <div class="text-center">
          <div class="inline-flex items-center justify-center mb-4">
            <img
              src="/icon.png"
              alt="Lead Automation"
              class="w-16 h-16 rounded-2xl border-2 border-indigo-500/20 shadow-lg shadow-indigo-500/10"
            />
          </div>
          <h2
            class="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent"
          >
            Submit a Lead
          </h2>
          <p class="text-slate-400 text-sm mt-2">
            Automate your CRM data entry
          </p>
        </div>
      </template>

      <UForm
        :schema="schema"
        :state="state"
        @submit="submitLead"
        class="space-y-5"
      >
        <UFormField label="Name">
          <UInput
            class="w-full"
            v-model="state.name"
            placeholder="Enter your name"
            :ui="{
              base: 'bg-slate-950 border-slate-800 text-slate-200 focus:ring-indigo-500',
            }"
          />
        </UFormField>

        <UFormField label="Email">
          <UInput
            class="w-full"
            v-model="state.email"
            type="email"
            placeholder="Enter your email"
            :ui="{
              base: 'bg-slate-950 border-slate-800 text-slate-200 focus:ring-indigo-500',
            }"
          />
        </UFormField>

        <UFormField label="Message">
          <UTextarea
            class="w-full"
            v-model="state.message"
            placeholder="Describe your request..."
            :rows="4"
            :ui="{
              base: 'bg-slate-950 border-slate-800 text-slate-200 focus:ring-indigo-500',
            }"
          />
        </UFormField>

        <UButton
          type="submit"
          block
          :loading="loading"
          class="mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
        >
          Submit Lead
        </UButton>
      </UForm>
    </UCard>
  </div>
</template>
