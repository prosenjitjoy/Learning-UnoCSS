<script setup lang="ts">
import { ref } from 'vue';

const contributors = ref([
  {
    handle: "user1",
    avatarUrl: "https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    handle: "user2",
    avatarUrl: "https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    handle: "user3",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80"
  },
  {
    handle: "user4",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    handle: "user5",
    avatarUrl: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
])
</script>

<template>
  <div class="mx-auto my-2 flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
    <div class="i-fluent-color:chat-multiple-24 size-12 shrink-0"></div>
    <div>
      <h2 class="text-xl font-medium text-black dark:text-white">ChitChat</h2>
      <p class="text-gray-500 dark:text-gray-400">You have a new message!</p>
    </div>
  </div>

  <div class="mx-auto my-2 flex max-w-sm flex-col gap-2 rounded-xl bg-white p-8 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
    <img src="https://tailwindcss.com/_next/static/media/erin-lindford.0sv7~gc~8i-hf.jpg" alt="Erin Lindford Profile Picture" class="mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0"></img>
    <div class="space-y-2 text-center sm:text-left">
      <div class="space-y-0.5">
        <p class="text-lg font-semibold text-black">Erin Lindford</p>
        <p class="font-medium text-gray-500">Product Engineer</p>
      </div>
      <button class="px-4 py-0.5 rounded-full outline outline-purple/20 font-medium text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700">Message</button>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-xl px-6 py-8 ring shadow-xl ring-gray-900/5">
    <div>
      <span class="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
        <div class="i-lucide:edit text-white"></div>
      </span>
    </div>
    <h3 class="text-gray-900 dark:text-white mt-5 text-base font-medium tracking-tight">Writes upside-down</h3>
    <p class="text-gray-500 dark:text-gray-400 mt-2 text-sm">The Zero Gravity Pen can be used to write in any orientation, including upside-down. It even works in outer space.</p>
  </div>

  <div class="mx-auto text-center">
    <a href="https://www.google.com" class="group rounded-lg p-8">
      Google
      <span class="group-hover:underline">Read more..</span>
    </a>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg px-6 py-8 ring ring-gray-900/5 shadow-xl">
    <div class="flex items-center space-x-2 text-base">
      <h4 class="font-semibold text-slate-900">Contributors</h4>
      <span class="bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 rounded-xl">204</span>
    </div>
    <div class="mt-3 flex -space-x-2 overflow-hidden">
      <img v-for="user in contributors" class="inline-block h-12 w-12 rounded-full ring-2 ring-white" v-bind:src="user.avatarUrl" v-bind:alt="user.handle" />
    </div>
    <div class="mt-3 text-sm font-medium">
      <a href="#" class="text-blue-500">+198 others</a>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex flex-col gap-2 rounded-xl bg-white p-8 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
    <img src="https://images.unsplash.com/photo-1452784444945-3f422708fe5e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=512&q=80" alt="Private Villa near beach" class="rounded-lg">
    <div class="mt-4">
      <div class="text-xs font-bold text-sky-500">Private Villa</div>
      <div class="mt-1 font-bold text-gray-700">
        <a href="#" class="hover:underline-amber">Relaxing All-Inclusive Resort in Cancun</a>
      </div>
      <div class="mt-2 text-sm text-gray-600">$299 USD per night</div>
    </div>
  </div>
</template>
