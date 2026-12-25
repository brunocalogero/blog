<script setup lang="ts">
defineProps<{
  title: string
  to: string
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="m-2 flex w-1/4 justify-center rounded-xl border-2 border-gray-200 px-16 py-12 transition duration-300 ease-out hover:border-black hover:shadow-lg"
  >
    {{ title }}
  </NuxtLink>
</template>
