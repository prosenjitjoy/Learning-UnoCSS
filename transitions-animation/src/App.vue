<script setup lang="ts">
</script>

<template>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl ring ring-gray-900/5 text-center">
    <button class="px-4 py-2 rounded-lg bg-blue-500 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 text-white font-semibold">Save Changes</button>
  </div>

  <div class="mx-auto my-2 max-w-lg bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <div class="flex flex-col justify-around gap-8 text-sm leading-6 font-bold text-white sm:flex-row sm:gap-0">
      <div class="flex shrink-0 flex-col items-center sm:w-1/2">
        <label class="peer mb-3 inline-flex gap-2 text-center font-mono text-xs font-medium text-gray-500 select-none dark:text-gray-400">
          <input type="checkbox">
          transition-normal
        </label>
        <button class="hidden rounded-md bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition-all transition-normal duration-300 not-peer-has-checked:opacity-0 peer-has-checked:block">I hide</button>
      </div>
      <div class="flex shrink-0 flex-col items-center sm:w-1/2">
        <label class="peer mb-3 inline-flex gap-2 text-center font-mono text-xs font-medium text-gray-500 select-none dark:text-gray-400">
          <input type="checkbox">
          transition-discreate
        </label>
        <button class="hidden rounded-md bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition-all transition-discrete duration-300 not-peer-has-checked:opacity-0 peer-has-checked:block">I fade out</button>
      </div>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-md flex flex-row gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <button class="px-4 py-2 rounded-lg bg-blue-500 transition duration-150 ease-in-out hover:scale-120 hover:bg-indigo-500 text-white font-semibold">Button A</button>
    <button class="px-4 py-2 rounded-lg bg-blue-500 transition duration-300 ease-in-out hover:scale-120 hover:bg-indigo-500 text-white font-semibold">Button A</button>
    <button class="px-4 py-2 rounded-lg bg-blue-500 transition duration-700 ease-in-out hover:scale-120 hover:bg-indigo-500 text-white font-semibold">Button A</button>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5 text-center">
    <button class="bg-indigo-500 p-2 rounded-lg text-white portrait:hidden" disabled>
      <div class="i-gg:spinner inline-block align-middle motion-reduce:hidden size-6 animate-spin mr-1 font-semibold"></div>
      Processing...
    </button>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5 text-center">
    <div class="flex justify-center">
      <span class="relative">
        <button class="rounded-md bg-white px-4 py-2 text-sm font-semibold text-sky-500 ring ring-gray-900/10 transition duration-150 ease-in-out dark:bg-white/5 dark:ring-white/20">Transactions</button>
        <span class="absolute top-0 right-0 -mt-1 -mr-1 flex size-3">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
          <span class="relative inline-flex size-3 rounded-full bg-sky-500"></span>
        </span>
      </span>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5 text-center">
    <div class="flex justify-center">
      <div class="size-10 animate-bounce rounded-full bg-white p-2 ring ring-gray-900/20 dark:bg-white/5 dark:ring-white/20">
        <div class="i-fluent-mdl2:down size-6 text-violet-500"></div>
      </div>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5 text-center">
    <div class="flex justify-center">
      <div class="size-10 animate-bounce-alt rounded-full bg-white p-2 ring ring-gray-900/20 dark:bg-white/5 dark:ring-white/20">
        <div class="i-fluent-mdl2:down size-6 text-violet-500"></div>
      </div>
    </div>
  </div>
</template>
