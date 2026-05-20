<script setup lang="ts">
</script>

<template>
  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 border-4 border-indigo-200 border-t-indigo-500"></div>
    <div class="size-24 border-4 border-indigo-200 border-r-indigo-500"></div>
    <div class="size-24 border-4 border-indigo-200 border-b-indigo-500"></div>
    <div class="size-24 border-4 border-indigo-200 border-l-indigo-500"></div>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 border-4 border-indigo-200 border-x-indigo-500"></div>
    <div class="size-24 border-4 border-indigo-200 border-y-indigo-500"></div>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex-col gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <label class="mx-auto">
      <span class="text-sm font-medium text-gray-900 dark:text-gray-200">Email address</span>
      <input type="email" placeholder="jane@example.com" class="w-full rounded-lg border-2 border-gray-300 px-3 py-2 text-sm leading-5 text-gray-500 focus:border-pink-600 focus:outline-none dark:bg-gray-900 dark:text-gray-400 dark:placeholder:text-gray-600">
    </label>

    <input type="text" placeholder="Your full name" class="mx-auto w-full border-b-2 border-gray-300 bg-gray-50 px-2 py-2 text-sm text-gray-800 focus:border-indigo-600 focus:outline-hidden dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-indigo-500">

    <div class="flex flex-col rounded-lg outline-1 outline-gray-300 focus-within:outline-2 focus-within:outline-indigo-600 dark:bg-white/5 dark:outline-transparent dark:focus-within:outline-indigo-500">
      <textarea placeholder="Leave a comment..." class="w-full resize-none p-2 outline-none"></textarea>
      <button class="mr-2 mb-2 inline-flex items-center self-end rounded-md bg-indigo-600 px-3 py-1 5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600">Post</button>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 outline outline-gray-900/5 shadow-md"></div>
    <div class="size-24 outline outline-gray-900/5 shadow-lg"></div>
    <div class="size-24 outline outline-gray-900/5 shadow-xl"></div>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 outline outline-gray-900/5 shadow-xl"></div>
    <div class="size-24 outline outline-gray-900/5 shadow-xl/20"></div>
    <div class="size-24 outline outline-gray-900/5 shadow-xl/30"></div>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <button class="px-4 py-2 bg-cyan-500 rounded-lg shadow-lg shadow-cyan-500/50 text-white font-semibold">Subscribe</button>
    <button class="px-4 py-2 bg-blue-500 rounded-lg shadow-lg shadow-blue-500/50 text-white font-semibold">Subscribe</button>
    <button class="px-4 py-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/50 text-white font-semibold">Subscribe</button>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 rounded-lg bg-white ring ring-black/5 inset-shadow-2xs"></div>
    <div class="size-24 rounded-lg bg-white ring ring-black/5 inset-shadow-xs"></div>
    <div class="size-24 rounded-lg bg-white ring ring-black/5 inset-shadow-sm"></div>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="size-24 rounded-lg bg-indigo-200 inset-shadow-indigo-500 inset-shadow-sm"></div>
    <div class="size-24 rounded-lg bg-indigo-200 inset-shadow-indigo-500/50 inset-shadow-sm"></div>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row gap-4 justify-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <button class="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-700 inset-ring-2 inset-ring-blue-500">Subscribe</button>
    <button class="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-700 inset-ring-2 inset-ring-blue-500/50">Subscribe</button>
  </div>

  <div class="mx-auto my-2 max-w-lg bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <p class="text-shadow-lg/10">The quick brown fox jumps over the lazy dog.</p>
    <p class="text-shadow-lg/20">The quick brown fox jumps over the lazy dog.</p>
    <p class="text-shadow-lg/30">The quick brown fox jumps over the lazy dog.</p>
  </div>

  <div class="mx-auto my-2 max-w-lg bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="h-56 bg-[url(/mountain.jpg)] bg-cover bg-center bg-no-repeat mask-center mask-no-repeat mask-size-[110%_90%] mask-[url(/mask.png)]"></div>
  </div>

  <div class="mx-auto my-2 max-w-sm flex items-center gap-5 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="grid grid-cols-1 grid-rows-1">
      <div class="col-start-1 row-start-1 size-12 rounded-full border-4 border-gray-100 dark:border-gray-700"></div>
      <div class="col-start-1 row-start-1 size-12 rounded-full border-4 border-amber-500 mask-conic-from-75% mask-conic-to-75% dark:border-amber-400"></div>
    </div>
    <div class="text-sm text-gray-950 dark:text-white">
      <p class="font-medium">Storage used: 75%</p>
      <p class="mt-1 text-gray-500 dark:text-gray-400">
        <span class="font-medium">0.48GB</span>
        out of 2 GB remaining
      </p>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex-row justify-center gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="shrink-0 blur-none">
      <img src="/mountain.jpg" alt="mountain" class="size-24 rounded-lg object-cover">
    </div>
    <div class="shrink-0 blur-xs">
      <img src="/mountain.jpg" alt="mountain" class="size-24 rounded-lg object-cover">
    </div>
    <div class="shrink-0 blur-sm">
      <img src="/mountain.jpg" alt="mountain" class="size-24 rounded-lg object-cover">
    </div>
  </div>

  <div class="mx-auto my-2 max-w-2xl flex flex-row justify-center gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <svg class="size-28 text-white drop-shadow-md" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
    <svg class="size-28 text-white drop-shadow-lg" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
    <svg class="size-28 text-white drop-shadow-xl" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
    <svg class="size-28 text-white drop-shadow-xl/25" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
    <svg class="size-28 text-white drop-shadow-xl/50" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex-row justify-center gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <svg class="size-28 text-cyan-500 drop-shadow-lg drop-shadow-cyan-500/50" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
    <svg class="size-28 text-indigo-500 drop-shadow-lg drop-shadow-indigo-500/50" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m6.8 21l-5.2-9l5.2-9h10.4l5.2 9l-5.2 9z" />
    </svg>
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-row justify-evenly items-center gap-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl outline outline-black/5">
    <div class="relative">
      <div class="absolute inset-6 size-24 bg-white/30 backdrop-blur-md"></div>
      <img src="/mountain.jpg" alt="mountain" class="size-36 rounded-lg object-cover">
    </div>
    <div class="relative">
      <div class="absolute inset-6 size-24 bg-white/30 backdrop-grayscale"></div>
      <img src="/mountain.jpg" alt="mountain" class="size-36 rounded-lg object-cover">
    </div>
    <div class="relative">
      <div class="absolute inset-6 size-24 bg-white/30 backdrop-blur-lg backdrop-grayscale backdrop-opacity-70"></div>
      <img src="/mountain.jpg" alt="mountain" class="size-36 rounded-lg object-cover">
    </div>
  </div>
</template>
