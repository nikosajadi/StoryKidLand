<script setup lang="ts">
// Book shelves on the home page.
// One horizontal, swipeable row per language (English and Swedish).
// Covers are our own small SVG drawings in public/img/books (en-*.svg and
// sv-*.svg). To add a book, add an entry to the right shelf below.

interface Book {
  cover: string
  title: string
  // English translation, shown under Swedish titles
  translation?: string
}

interface Shelf {
  name: string
  lang: 'EN' | 'SV'
  books: Book[]
}

const shelves: Shelf[] = [
  {
    name: 'English stories',
    lang: 'EN',
    books: [
      { cover: '/img/books/en-brave-little-fox.svg', title: 'The Brave Little Fox' },
      { cover: '/img/books/en-sleepy-bear.svg', title: 'Moon and the Sleepy Bear' },
      { cover: '/img/books/en-rainbow-garden.svg', title: "Lily's Rainbow Garden" },
      { cover: '/img/books/en-whale-who-sang.svg', title: 'The Whale Who Sang' },
      { cover: '/img/books/en-max-rocket.svg', title: 'Max Builds a Rocket' },
      { cover: '/img/books/en-kind-little-cloud.svg', title: 'The Kind Little Cloud' },
    ],
  },
  {
    name: 'Svenska sagor',
    lang: 'SV',
    books: [
      { cover: '/img/books/sv-lilla-raven.svg', title: 'Lilla räven och månen', translation: 'The little fox and the moon' },
      { cover: '/img/books/sv-bjornen-sova.svg', title: 'Björnen som inte kunde sova', translation: "The bear who couldn't sleep" },
      { cover: '/img/books/sv-sommar-skargarden.svg', title: 'Sommar i skärgården', translation: 'Summer in the archipelago' },
      { cover: '/img/books/sv-algen-hittar-hem.svg', title: 'Älgen Elsa hittar hem', translation: 'Elsa the moose finds home' },
      { cover: '/img/books/sv-tomtens-verkstad.svg', title: 'Tomtens hemliga verkstad', translation: "Santa's secret workshop" },
      { cover: '/img/books/sv-snoflingan-saga.svg', title: 'Snöflingan Saga', translation: 'Saga the snowflake' },
    ],
  },
]
</script>

<template>
  <div class="w-screen flex flex-col gap-6 pb-6">
    <section v-for="shelf in shelves" :key="shelf.name">
      <!-- Shelf title, language badge and book count -->
      <div class="flex items-center justify-between px-5 mb-3">
        <div class="flex items-center gap-2">
          <p class="FiraCode-SemiBold text-slate-700">{{ shelf.name }}</p>
          <span class="lang-badge">{{ shelf.lang }}</span>
        </div>
        <p class="text-xs text-gray-400">{{ shelf.books.length }} books</p>
      </div>

      <!-- Swipeable row of covers (plain scroll with snap, scrollbar hidden) -->
      <div class="shelf-row">
        <div v-for="book in shelf.books" :key="book.title" class="shelf-book">
          <img :src="book.cover" :alt="book.title" loading="lazy" class="shelf-cover" />
          <p class="mt-2 text-xs text-sky-800 leading-tight">{{ book.title }}</p>
          <p v-if="book.translation" class="mt-0.5 text-[10px] text-gray-400 leading-tight">{{ book.translation }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.lang-badge {
  @apply rounded-full bg-green-100 px-2 py-0.5 text-[10px] text-green-700;
}

.shelf-row {
  @apply flex gap-3 overflow-x-auto px-5;
  scroll-snap-type: x mandatory;
  /* same as px-5, so snapping keeps the side padding */
  scroll-padding-inline: 1.25rem;
  scrollbar-width: none;
}
.shelf-row::-webkit-scrollbar {
  display: none;
}

.shelf-book {
  @apply flex-shrink-0 w-28;
  scroll-snap-align: start;
}

.shelf-cover {
  @apply w-28 h-28 rounded-xl object-cover shadow-md;
}
</style>
