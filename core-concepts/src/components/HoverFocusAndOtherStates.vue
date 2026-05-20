<script setup lang="ts">
import { ref } from 'vue'

const persons = ref([
  {
    name: "Kristen Ramos",
    email: "kristen.ramos@example.com",
    imageUrl: "https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Floyd Miles",
    email: "floyd.miles@example.com",
    imageUrl: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Courtney Henry",
    email: "courtney.henry@example.com",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Ted Fox",
    email: "ted.fox@example.com",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
])

const employees = ref([
  {
    name: "Jane Cooper",
    title: "Regional Paradigm Technician",
    email: "jane.cooper@example.com"
  },
  {
    name: "Cody Fisher",
    title: "Product Directives Officer",
    email: "cody.fisher@example.com"
  },
  {
    name: "Leonard Krasner",
    title: "Senior Designer",
    email: "leonard.krasner@example.com"
  },
  {
    name: "Emily Selman",
    title: "VP, Hardware Engineering",
    email: "emily.selman@example.com"
  },
  {
    name: "Anna Roberts",
    title: "Chief Strategy Officer",
    email: "anna.roberts@example.com"
  }
])
</script>

<template>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <button class="px-4 py-2 rounded-full text-white font-medium bg-violet-500 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700">Save changes</button>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <ul class="divide-y divide-gray-200">
      <li v-for="person in persons" class="flex py-4 first:pt-0 last:pb-0">
        <img v-bind:src="person.imageUrl" v-bind:alt="person.name" class="h-10 w-10 rounded-full">
        <div class="ml-3 overflow-hidden">
          <p class="text-sm font-medium text-gray-900 dark:text-white">{{ person.name }}</p>
          <p class="truncate text-sm text-gray-500 dark:text-gray-400">{{ person.email }}</p>
        </div>
      </li>
    </ul>
  </div>

  <div class="mx-auto my-2 max-w-3xl flex justify-center bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <table>
      <thead>
        <tr class="bg-gray-500 text-white">
          <th class="px-4 py-2 text-left">Name</th>
          <th class="px-4 py-2 text-left">Title</th>
          <th class="px-4 py-2 text-left">Email</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="employee in employees" class="odd:bg-white even:bg-gray-200 dark:odd:bg-gray-900/50 dark:even:bg-gray-950 nth-3:underline nth-last-5:underline last:underline">
          <td class="px-4 py-2 text-left">{{ employee.name }}</td>
          <td class="px-4 py-2 text-left">{{ employee.title }}</td>
          <td class="px-4 py-2 text-left">{{ employee.email }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="mx-auto my-2 max-w-sm flex flex-col bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <label for="username" class="font-medium">Username</label>
    <input id="username" type="text" value="tbone" disabled class="p-2 mb-4 rounded-sm shadow outline outline-gray-300 focus:border-sky-500 focus:outline focus:outline-sky-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20" />

    <label for="email" class="font-medium"><span class="text-gray-700 after:ml-0.5 after:text-red-500 after:content-['*']">Email</span></label>
    <input id="email" type="email" class="peer p-2 rounded-sm shadow outline outline-gray-300 invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20" />
    <p class="invisible mt-2 text-sm text-pink-600 peer-invalid:visible">Please provide a valid email address</p>

    <label for="password" class="font-medium">Password</label>
    <input id="password" type="password" class="p-2 rounded-sm shadow outline outline-gray-300 focus:border-sky-500 focus:outline focus:outline-sky-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20" />
  </div>

  <div class="mx-auto my-2 max-w-lg flex flex-col gap-2 bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <label class="flex gap-2 px-2 py-3 items-center has-checked:bg-indigo-50 has-checked:text-indigo-900 has-checked:ring-indigo-200 dark:has-checked:bg-indigo-950 dark:has-checked:text-indigo-200 dark:has-checked:ring-indigo-900 rounded-lg">
      <div class="i-lineicons:google-pay size-12 ml-2"></div>
      Google Pay
      <div class="flex-auto"></div>
      <input type="radio" name="payment" class="box-content h-1.5 w-1.5 appearance-none rounded-full border-5 border-white bg-white bg-clip-padding ring-1 ring-gray-950/20 outline-none checked:border-indigo-500 checked:ring-indigo-500">
    </label>
    <label class="flex gap-2 px-2 py-3 items-center has-checked:bg-indigo-50 has-checked:text-indigo-900 has-checked:ring-indigo-200 dark:has-checked:bg-indigo-950 dark:has-checked:text-indigo-200 dark:has-checked:ring-indigo-900 rounded-lg">
      <div class="i-lineicons:apple-pay size-12 ml-2"></div>
      Apple Pay
      <div class="flex-auto"></div>
      <input type="radio" name="payment" class="box-content h-1.5 w-1.5 appearance-none rounded-full border-5 border-white bg-white bg-clip-padding ring-1 ring-gray-950/20 outline-none checked:border-indigo-500 checked:ring-indigo-500">
    </label>
    <label class="flex gap-2 px-2 py-3 items-center has-checked:bg-indigo-50 has-checked:text-indigo-900 has-checked:ring-indigo-200 dark:has-checked:bg-indigo-950 dark:has-checked:text-indigo-200 dark:has-checked:ring-indigo-900 rounded-lg">
      <div class="i-lineicons:visa size-12 ml-2"></div>
      Credit Card
      <div class="flex-auto"></div>
      <input type="radio" name="payment" class="box-content h-1.5 w-1.5 appearance-none rounded-full border-5 border-white bg-white bg-clip-padding ring-1 ring-gray-950/20 outline-none checked:border-indigo-500 checked:ring-indigo-500">
    </label>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <div class="flex gap-2 items-center">
      <label class="peer px-2 py-3 items-center rounded-sm hover:bg-gray-100 dark:hover:bg-white/5 flex-auto">
        <input type="checkbox" name="todo[0]" class="peer size-3.5 appearance-none rounded-sm border border-gray-300 accent-pink-500 checked:appearance-auto dark:border-gray-600 dark:accent-pink-600" />
        <span class="ml-3 text-gray-700 select-none peer-checked:text-gray-400 peer-checked:line-through dark:text-gray-300">Create a to do list</span>
      </label>
      <div class="peer-has-checked:opacity-0 rounded-md p-2 hover:bg-red-50 hover:text-pink-500">
        <div class="i-material-symbols:close size-5"></div>
      </div>
    </div>
    <div class="flex gap-2 items-center">
      <label class="peer px-2 py-3 items-center rounded-sm hover:bg-gray-100 dark:hover:bg-white/5 flex-auto">
        <input type="checkbox" name="todo[0]" class="peer size-3.5 appearance-none rounded-sm border border-gray-300 accent-pink-500 checked:appearance-auto dark:border-gray-600 dark:accent-pink-600" />
        <span class="ml-3 text-gray-700 select-none peer-checked:text-gray-400 peer-checked:line-through dark:text-gray-300">Check off first item</span>
      </label>
      <div class="peer-has-checked:opacity-0 rounded-md p-2 hover:bg-red-50 hover:text-pink-500">
        <div class="i-material-symbols:close size-5"></div>
      </div>
    </div>
    <div class="flex gap-2 items-center">
      <label class="peer px-2 py-3 items-center rounded-sm hover:bg-gray-100 dark:hover:bg-white/5 flex-auto">
        <input type="checkbox" name="todo[0]" class="peer size-3.5 appearance-none rounded-sm border border-gray-300 accent-pink-500 checked:appearance-auto dark:border-gray-600 dark:accent-pink-600" />
        <span class="ml-3 text-gray-700 select-none peer-checked:text-gray-400 peer-checked:line-through dark:text-gray-300">Investigate race condition</span>
      </label>
      <div class="peer-has-checked:opacity-0 rounded-md p-2 hover:bg-red-50 hover:text-pink-500">
        <div class="i-material-symbols:close size-5"></div>
      </div>
    </div>
  </div>

  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <a href="#" class="group mx-auto block max-w-xs space-y-3 rounded-lg bg-white p-4 shadow-lg ring-1 ring-gray-900/5 hover:bg-sky-500 hover:ring-sky-500 dark:bg-white/5 dark:ring-white/10">
      <div class="flex items-center space-x-3 group-hover:text-white">
        <div class="i-mdi:create-new-folder-outline"></div>
        <h3 class="text-gray-900 group-hover:text-white">New project</h3>
      </div>
      <p class="text-gray-500 group-hover:text-white">Create a new project from a variety of starting templates.</p>
    </a>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <fieldset>
      <legend class="mb-4 pb-2 text-base font-semibold dark:border-gray-800">Published status</legend>
      <input type="radio" id="draft" name="status" class="peer/draft mr-2 mb-0.5 border-gray-300 text-sky-400 focus:ring-sky-400">
      <label for="draft" class="font-medium peer-checked/draft:text-sky-500">Draft</label>

      <input type="radio" id="published" name="status" class="peer/published mr-2 mb-0.5 ml-4 border-gray-300 text-sky-400 focus:ring-sky-400">
      <label for="published" class="font-medium peer-checked/published:text-sky-500">Published</label>
      <div class="mt-4 hidden text-gray-500 peer-checked/draft:block dark:text-gray-400">Drafts are only visible to administrators.</div>
      <div class="mt-4 hidden text-gray-500 peer-checked/published:block dark:text-gray-400">Your post will be publicly visible on your site.</div>
    </fieldset>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <blockquote class="text-center text-xl font-semibold text-gray-900 italic dark:text-white">
      When you look
      <span class="relative inline-block before:absolute before:content-[''] before:-inset-1 before:block before:skew-y-[-4deg] before:bg-pink-500">
        <span class="relative text-white dark:text-gray-950">annoyed</span>
      </span>
      all the time, people think that you're busy.
    </blockquote>
    <blockquote class="text-center text-xl font-semibold text-gray-900 italic dark:text-white">
      When you look
      <span class="relative">
        <span class="absolute -inset-1 block skew-y-[-4deg] bg-pink-500"></span>
        <span class="relative text-white dark:text-gray-950">annoyed</span>
      </span>
      all the time, people think that you're busy.
    </blockquote>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring ring-gray-900/5">
    <form>
      <label class="relative block">
        <div class="i-material-symbols:search h-5 w-5 text-gray-600 absolute inset-y-2.5 left-2 flex items-center pl-2 "></div>
        <input type="text" name="search" placeholder="Search for anything" class="block w-full rounded-md border border-gray-300 py-2 pr-3 pl-9 text-gray-700 shadow-sm placeholder:text-gray-500 placeholder:italic focus:border-sky-500 focus:outline focus:outline-sky-500 sm:text-sm dark:border-gray-600 dark:text-white" />
      </label>
    </form>
  </div>
  <div class="mx-auto my-2 max-w-lg bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <form action="" class="flex items-center space-x-6">
      <div class="shrink-0">
        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1361&q=80" alt="user1" class="h-16 w-16 rounded-full object-cover">
      </div>
      <input type="file" class="file:mr-4 file:rounded-full file:border-0 file:bg-violet-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-violet-700 hover:file:bg-violet-100 dark:file:bg-violet-600 dark:file:text-violet-100 dark:hover:file:bg-violet-500" />
    </form>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <h2 class="text-base font-semibold text-gray-900 dark:text-gray-200">Ingredients</h2>
    <ul role="list" class="mt-3 list-disc space-y-3 pl-5 text-gray-500 marker:text-sky-400 dark:text-gray-400">
      <li>5 cups chopped Porcini mushrooms</li>
      <li>1/2 cup of olive oil</li>
      <li>31b of celery</li>
    </ul>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <div class="selection:bg-fuchsia-300 selection:text-fuchsia-900">
      <p>So I started to walk into the water. I won't lie to you boys, I was terrified. But I pressed on, and as I made my way past the breakers a strange calm came over me. I don't know if it was divine intervention or the kinship of all living things but I tell you Jerry at that moment, I was a marine biologist.</p>
    </div>
  </div>
  <div class="mx-auto my-2 max-w-lg bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <div class="text-gray-700">
      <p class="first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-bold first-letter:text-gray-900 first-line:tracking-widest first-line:uppercase">Well. Let me tell you something, funny boy. Y'know that little stamp, the one that says "New York Public Library"? Well that may not mean anything to you, but that means a lot to me. One whole hell of a lot.</p>
      <p>Sure, go ahead, laugh if you want to. I've seen your type before: Flashy, making the scene, flaunting convention. Yeah, I know what you're thinking. What's this guy making such a big stink about old library books? Well, let me give you a hint, junior.</p>
    </div>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl ring ring-gray-900/5">
    <button class="bg-indigo-500 p-2 rounded-lg text-white portrait:hidden" disabled>
      <div class="i-gg:spinner inline-block align-middle motion-reduce:hidden size-6 animate-spin mr-1 font-semibold"></div>
      Processing...
    </button>
    <div class="hidden noscript:block">
      <p>This experience requires JavaScript to function. Please enable JavaScript in your browser settings.</p>
    </div>
  </div>
  <div class="mx-auto my-2 max-w-sm bg-white dark:bg-gray-800 rounded-lg p-6 rounded-xl shadow-xl outline outline-black/5">
    <h3>Categories</h3>
    <div class="flex flex-wrap gap-2 pt-4 text-sm text-sky-600 *:rounded-full *:border *:border-sky-200 *:bg-sky-50 *:px-2 *:py-0.5 dark:text-sky-300 dark:*:border-sky-500/15 dark:*:bg-sky-500/10 hover:*:bg-sky-200 hover:*:border-sky-400">
      <div>Sales</div>
      <div>Marketing</div>
      <div>SEO</div>
      <div>Analytics</div>
      <div>Design</div>
      <div>Strategy</div>
      <div>Security</div>
      <div>Growth</div>
      <div>Mobile</div>
      <div>UX/UI</div>
    </div>
  </div>
</template>