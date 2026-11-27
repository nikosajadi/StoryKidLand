<script setup lang="ts">
// Home page: header, the "Dailies" swiper and the book showcase.
// Uses the "main" layout, which adds the bottom navbar.
 import BgPattern from "~/components/home/bg-pattern.vue";
definePageMeta({ layout: 'main'})
</script>

<template>
    <!-- pb-24 keeps the last card above the fixed bottom navbar -->
    <div class="flex flex-col w-screen h-auto pb-24 overflow-x-hidden">
      <BgPattern/>
      <HomeHeader/>
      <HomeDaily/>
      <HomeVitrin/>
    </div>
  </template>
  
  <style scoped>
  
  </style>