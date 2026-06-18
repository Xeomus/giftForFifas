<template>
  <SiteNavbar @open-cart="cartOpen = true" />
  <RouterView />
  <SiteFooter />
  <CartDrawer :open="cartOpen" @close="cartOpen = false" />
  <SiteToast />
</template>

<script setup>
import { ref } from "vue";
import { RouterView } from "vue-router";
import SiteNavbar from "./components/SiteNavbar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import CartDrawer from "./components/CartDrawer.vue";
import SiteToast from "./components/SiteToast.vue";

const cartOpen = ref(false);
</script>
