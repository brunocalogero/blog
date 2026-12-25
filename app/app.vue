<script setup lang="ts">
const siteName = "Bruno's Website"
const description = 'Bruno Calogero, senior software engineer in London, working in forward deployed and applied AI engineering.'

useHead({
  titleTemplate: (title) => (title ? `${title} | ${siteName}` : siteName),
})

useSeoMeta({
  description,
  ogTitle: siteName,
  ogDescription: description,
  ogImage: 'https://brunocalogero.dev/img/pp.jpeg',
  ogSiteName: siteName,
  twitterCard: 'summary',
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
