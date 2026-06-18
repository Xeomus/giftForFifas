<template>
  <header class="page-hero" :style="{ '--page-hero-image': `url('${asset(image)}')` }">
    <div class="container page-hero-content">
      <span class="label-pill">{{ kicker }}</span>
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
    </div>
  </header>
</template>

<script setup>
import { asset } from "../utils/assets";

defineProps({
  kicker: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
  image: { type: String, required: true }
});
</script>
