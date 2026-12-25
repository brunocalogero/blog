<script setup lang="ts">
definePageMeta({ layout: 'page' })

const { data: posts } = await useAsyncData('blog', () =>
  queryCollection('blog').select('path', 'title', 'created_at').order('created_at', 'DESC').all(),
)

useSeoMeta({ title: 'Blog', ogTitle: "Bruno Calogero's blog" })
</script>

<template>
  <div class="m-10">
    <h1 class="sr-only">Blog</h1>
    <div class="mx-2 grid grid-cols-1 gap-6 md:grid-cols-3">
      <BlogPost v-for="post in posts" :key="post.path" :post="post" />
    </div>
  </div>
</template>
