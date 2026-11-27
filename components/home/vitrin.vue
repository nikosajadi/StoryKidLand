<script setup>
// Book showcase on the home page.
// Covers are 640px WebP files (resized from the original 1280px PNGs) so the
// home page loads fast.
const books = [
  { cover: '/img/books/13.webp', label: 'Most popular book of the week', title: 'Bring the smiles back' },
  { cover: '/img/books/12.webp', label: 'New this week', title: 'Labor day' },
  { cover: '/img/books/14.webp', label: 'Editor\'s pick', title: 'Back to school party' },
]
</script>
<template>
<div class="w-screen h-auto flex flex-col gap-4 px-8">
    <p class="FiraCode-SemiBold text-slate-700 -mx-3">Featured</p>
    <div
        v-for="book in books"
        :key="book.title"
        class="flex flex-col text-center bg-yellow-100 text-sky-800 w-full rounded-lg pb-3"
    >
        <img :src="book.cover" :alt="book.title" class="rounded-xl" loading="lazy" />
        <p class="font-semibold">{{ book.label }}</p>
        <p class="font-light">{{ book.title }}</p>
    </div>
</div>
</template>
<style>
</style>
