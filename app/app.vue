<template>
  <UApp>
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</UApp>
</template>

<script setup>
definePageMeta({
  requiresAuth: false
})
</script>