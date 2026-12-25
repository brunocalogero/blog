<script setup lang="ts">
definePageMeta({ layout: 'page' })

const route = useRoute()

const { data: post } = await useAsyncData(route.path, () =>
  queryCollection('blog').path(route.path).first(),
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

useSeoMeta({
  title: post.value.title,
  ogTitle: post.value.title,
  ogType: 'article',
})
</script>

<template>
  <div class="mx-auto px-10">
    <article class="prose prose-sm mx-auto box-content sm:prose-base md:px-8 lg:prose-lg prose-pre:bg-neutral-50 prose-pre:text-neutral-700">
      <ContentRenderer v-if="post" :value="post" />
    </article>
  </div>
</template>
