<script setup lang="ts">
definePageMeta({ layout: 'page' })

const { data: page } = await useAsyncData('about', () =>
  queryCollection('about').path('/about/me').first(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({ title: 'About', ogTitle: 'About Bruno Calogero' })
</script>

<template>
  <div class="mx-auto px-10">
    <article class="prose prose-sm mx-auto box-content sm:prose-base md:px-8 lg:prose-lg prose-a:font-bold prose-a:italic">
      <ContentRenderer v-if="page" :value="page" />
    </article>
  </div>
</template>
