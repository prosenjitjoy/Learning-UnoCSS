<script setup lang="ts">
</script>

<template>
  <!-- static shortcuts -->
  <div>
    <button class="static-btn-purple">Make me purple</button>
  </div>

  <!-- dynamic shortcuts -->
  <div>
    <button class="dynamic-btn-purple">Make me purple</button>
    <button class="dynamic-btn-blue">Make me blue</button>
    <button class="dynamic-btn-pink">Make me pink</button>
  </div>

  <!-- dynamic shortcuts with artibrary colors -->
  <div>
    <button class="fancy-btn-blanchedalmond">Make me blanchedalmond</button>
    <button class="fancy-btn-skyblue">Make me skyblue</button>
    <button class="fancy-btn-hotpink">Mke me hotpink</button>
  </div>

  <!-- dynamic shortcuts using theme -->
  <div>
    <button class="theme-btn-blanchedalmond">Make me blanchedalmond</button>
    <button class="theme-btn-skyblue">Make me skyblue</button>
    <button class="theme-btn-hotpink">Make me hotpink</button>
    <button class="theme-btn-nonexistant">Nonexistant color</button>
  </div>
</template>