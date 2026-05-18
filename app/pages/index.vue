<template>
  <div class="w-full max-w-4xl mx-auto">
    <div class="text-center mb-12">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent mb-4">
        Automated Lead Capture & CRM Workflow
      </h1>
      <p class="text-slate-400 text-lg max-w-2xl mx-auto">
        Seamlessly capture lead information, validate it via AI, and automatically map it into your CRM pipeline without lifting a finger.
      </p>
    </div>

    <Form />
  </div>
</template>

<script setup>
definePageMeta({
  requiresAuth: false,
  layout: 'guest'
})
</script>
