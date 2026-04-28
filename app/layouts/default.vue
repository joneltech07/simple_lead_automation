<template>
  <div>
    <slot />
  </div>
</template>

<!-- layouts/default.vue -->
<script setup>
onMounted(async () => {
  const profile = useProfileState()
  profile.value = await useRequireProfile()
})
</script>
