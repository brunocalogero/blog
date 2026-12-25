<script setup lang="ts">
const socials = [
  { name: 'GitHub', icon: '/socials/github.svg', url: 'https://github.com/brunocalogero' },
  { name: 'Twitter', icon: '/socials/twitter.svg', url: 'https://twitter.com/TheReequiem' },
  { name: 'LinkedIn', icon: '/socials/linkedin.svg', url: 'https://www.linkedin.com/in/brunocalogero/' },
  { name: 'Instagram', icon: '/socials/instagram.svg', url: 'https://www.instagram.com/bruquiem/' },
  { name: 'Substack', icon: '/socials/substack.svg', url: 'https://brunocalogero.substack.com/' },
]

const menuItems = [
  { title: 'About', to: '/about' },
  { title: 'Blog', to: '/blog' },
]
</script>

<template>
  <div class="mx-auto flex min-h-screen flex-col items-center justify-center">
    <h1 class="sr-only">Bruno Calogero</h1>
    <img
      src="/img/pp.jpeg"
      alt="Bruno Calogero"
      class="mb-10 size-48 rounded-full object-cover shadow-lg"
    >
    <div class="mb-10 flex items-center gap-10">
      <a
        v-for="social in socials"
        :key="social.name"
        :href="social.url"
        :aria-label="social.name"
        target="_blank"
        rel="noopener"
        class="transition duration-200 ease-out hover:-translate-y-1 hover:scale-110"
      >
        <img :src="social.icon" alt="" class="size-6">
      </a>
    </div>
    <nav class="flex flex-wrap place-content-center md:w-8/12">
      <IndexCard v-for="item in menuItems" :key="item.to" v-bind="item" />
    </nav>
  </div>
</template>
