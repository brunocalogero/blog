<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content'

const props = defineProps<{
  post: Pick<BlogCollectionItem, 'path' | 'title' | 'created_at'>
}>()

const createdAt = computed(() =>
  new Date(props.post.created_at).toLocaleDateString('en-GB', { timeZone: 'Europe/London' }),
)
</script>

<template>
  <NuxtLink
    :to="post.path"
    class="flex w-full flex-col items-center justify-center rounded-xl border-2 border-gray-200 px-6 py-12 text-center transition duration-300 ease-out hover:border-black hover:shadow-lg"
  >
    <span>{{ post.title }}</span>
    <time class="mt-2" :datetime="post.created_at">{{ createdAt }}</time>
  </NuxtLink>
</template>
