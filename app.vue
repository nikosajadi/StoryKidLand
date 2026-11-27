<script setup lang="ts">
// App shell.
//
// The app is designed for phones only (every page uses w-screen / h-screen).
// On a phone it runs full screen like before. On a wide screen (laptop,
// desktop) we show a small showcase page instead: some info about the project
// on the left and the real app running inside a phone-sized iframe on the
// right. Inside the iframe the window is phone sized, so no page needs changes.

const route = useRoute()

const GITHUB_URL = 'https://github.com/nikosajadi/StoryKidLand'

// Tech used in the project, shown as chips in the showcase
const stack = ['Nuxt 3', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Nuxt UI', 'Swiper']

// true when we are the top window on a wide screen
const showcase = ref(false)
// path the iframe opens (so a deep link like /home still works on desktop)
const framePath = ref('/')
// changing this forces the iframe to reload
const frameKey = ref(0)

let mq: MediaQueryList | null = null
const updateMode = () => {
  showcase.value = !!mq?.matches && window.self === window.top
}

onMounted(() => {
  framePath.value = route.fullPath
  mq = window.matchMedia('(min-width: 768px)')
  updateMode()
  mq.addEventListener('change', updateMode)
})

onBeforeUnmount(() => mq?.removeEventListener('change', updateMode))

// Open a page inside the phone frame from the showcase buttons
const openInFrame = (path: string) => {
  framePath.value = path
  frameKey.value++
}
</script>

<template>
  <div>
    <!-- Desktop showcase. Hidden by CSS on phones and inside the iframe. -->
    <div class="showcase">
      <div class="showcase-info">
        <div class="flex items-center gap-3">
          <img src="/img/logo-green.png" alt="StoryKidLand logo" class="w-12" />
          <h1 class="FiraCode-SemiBold text-3xl text-green-600">StoryKidLand</h1>
        </div>

        <p class="mt-5 text-lg text-gray-700 leading-relaxed">
          A mobile app prototype for a children's story platform. Kids and parents
          explore stories, follow friends and share their own.
        </p>

        <ul class="mt-6 space-y-2 text-gray-600">
          <li>• Splash screen and onboarding steps</li>
          <li>• Phone login with a code check and sign up (simulated, no backend)</li>
          <li>• Home feed with a swipeable "Dailies" row, English and Swedish book shelves and featured books</li>
          <li>• Page transitions and a fixed bottom navigation bar</li>
        </ul>

        <div class="mt-6 flex flex-wrap gap-2">
          <span v-for="tech in stack" :key="tech" class="chip">{{ tech }}</span>
        </div>

        <div class="mt-8 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-gray-700">
          <p class="FiraCode-SemiBold text-green-700">Try it out</p>
          <p class="mt-1">
            Use the phone on the right. Login is only a demo: any 11 digit number and
            any 5 digit code will work. Or jump straight to the home screen.
          </p>
        </div>

        <div class="mt-6 flex flex-wrap gap-3">
          <button class="btn btn-primary" @click="openInFrame('/home')">Jump to home screen</button>
          <button class="btn btn-light" @click="openInFrame('/')">Restart demo</button>
          <a :href="GITHUB_URL" target="_blank" rel="noopener" class="btn btn-light">Source on GitHub</a>
        </div>

        <p class="mt-6 text-xs text-gray-400">Open this link on a phone to see it full screen.</p>
      </div>

      <!-- The real app in a phone frame. Only created on desktop. -->
      <div class="phone">
        <iframe
          v-if="showcase"
          :key="frameKey"
          :src="framePath"
          title="StoryKidLand app demo"
          class="phone-screen"
        />
      </div>
    </div>

    <!-- The normal app. On desktop it is removed so its timers don't run twice. -->
    <div v-if="!showcase" class="mobile-app">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </div>
</template>

<style>
/* Page transition used by every page (set in nuxt.config) */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

/* Inside the phone frame, hide the desktop scrollbar so it looks like a phone */
html.in-frame {
  scrollbar-width: none;
}
html.in-frame::-webkit-scrollbar {
  display: none;
}

/* Showcase is off by default (phones) */
.showcase {
  display: none;
}

/* Wide screen and not inside the iframe: show the showcase, hide the app.
   Done in CSS too so there is no flash of the stretched app before Vue loads. */
@media (min-width: 768px) {
  html:not(.in-frame) .showcase {
    display: flex;
  }
  html:not(.in-frame) .mobile-app {
    display: none;
  }
}

.showcase {
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  gap: 4rem;
  padding: 2rem;
  background: linear-gradient(135deg, #f0fdf4 0%, #fefce8 100%);
}

.showcase-info {
  max-width: 30rem;
}

.chip {
  @apply rounded-full bg-white px-3 py-1 text-xs text-gray-700 shadow-sm ring-1 ring-gray-200;
}

.btn {
  @apply rounded-lg px-4 py-2 text-sm transition-colors;
}
.btn-primary {
  @apply bg-green-500 text-white hover:bg-green-600;
}
.btn-light {
  @apply bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50;
}

/* Phone frame: about iPhone size, shrinks on short screens */
.phone {
  flex-shrink: 0;
  width: 390px;
  height: min(844px, calc(100vh - 4rem));
  border: 12px solid #1f2937;
  border-radius: 48px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.35);
}

.phone-screen {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
