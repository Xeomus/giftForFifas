<template>
  <div
    class="cart-toast site-toast"
    :class="[visible ? 'show' : '', toast?.type === 'warning' ? 'site-toast-warning' : 'site-toast-success']"
    role="status"
    aria-live="polite"
    aria-atomic="true"
  >
    <span class="site-toast-icon" aria-hidden="true">{{ toast?.type === "warning" ? "!" : "+" }}</span>
    <span class="site-toast-message">{{ toast?.message }}</span>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useCart } from "../composables/useCart";

const { toast } = useCart();
const visible = ref(false);
let timer;

watch(
  toast,
  (next) => {
    if (!next) {
      return;
    }

    clearTimeout(timer);
    visible.value = true;
    timer = setTimeout(() => {
      visible.value = false;
    }, 2400);
  },
  { deep: true }
);
</script>
