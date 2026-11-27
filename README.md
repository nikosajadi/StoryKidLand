# StoryKidLand

A mobile app prototype for a children's story platform. Kids and parents can explore stories, follow friends in the "Dailies" row and share their own stories.

**Live demo:** https://story-kid-land.vercel.app

![StoryKidLand on desktop: project info on the left, the app in a phone frame on the right](docs/screenshot.jpg)

## Trying the demo

The app is built for phones. If you open it on a laptop you get a small showcase page with the app running inside a phone frame. On a phone it runs full screen.

Login is only simulated, so there's no real SMS or account:

- any 11 digit phone number works (or tap **Use demo number**)
- any 5 digit code works (or tap **Fill demo code**)
- or tap **Skip to the demo** on the intro screen to go straight to home

## What's in it

- Splash screen and two onboarding steps
- Phone login, code check and sign up pages with simple form checks
- Home page with a swipeable "Dailies" row (Swiper), an English and a Swedish book shelf and a featured books section. The shelf covers are simple SVG drawings made for this project.
- Fixed bottom navigation bar and blur page transitions
- Desktop showcase page that loads the app in a phone-sized iframe

## Tech

- Nuxt 3 and Vue 3 (`<script setup>`)
- TypeScript
- Tailwind CSS and Nuxt UI
- Swiper
- Built as a static site with `nuxt generate`

## Running it locally

You need Node 18 or newer and pnpm.

```bash
pnpm install
pnpm dev          # dev server on http://localhost:3000
pnpm generate     # static build in .output/public
```

## Project structure

```
pages/            one file per screen (splash, starter, intro/*, home)
components/       home page parts (header, dailies, shelves, featured) and the bottom navbar
layouts/          default layout and "main" layout with the navbar
plugins/          registers Swiper components
public/           images, fonts and global css
app.vue           app shell, also the desktop showcase
```

## Deploying

It's a fully static site, so any static host works. On Vercel or Netlify the settings are:

- build command: `pnpm generate`
- output folder: `.output/public`

Vercel picks up Nuxt on its own, so importing the repo is usually enough.
