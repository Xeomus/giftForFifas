<template>
  <nav class="navbar navbar-expand-lg fixed-top bg-white border-bottom">
    <div class="container">
      <RouterLink class="navbar-brand fw-black-custom" to="/">GiftsforFifas.com</RouterLink>
      <button
        class="navbar-toggler"
        type="button"
        aria-label="Abrir menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" :class="{ show: menuOpen }">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li v-for="item in navItems" :key="item.to" class="nav-item">
            <RouterLink class="nav-link" :to="item.to" @click="menuOpen = false">
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
        <div class="d-flex gap-2">
          <RouterLink class="btn btn-outline-dark" to="/tienda" @click="menuOpen = false">
            Buscar
          </RouterLink>
          <button class="btn btn-dark" type="button" @click="$emit('open-cart')">
            Carrito <span class="cart-count">{{ count }}</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { useCart } from "../composables/useCart";

defineEmits(["open-cart"]);

const { count } = useCart();
const menuOpen = ref(false);
const navItems = [
  { label: "Inicio", to: "/" },
  { label: "Sobre nosotros", to: "/sobre-nosotros" },
  { label: "Contacto", to: "/#contacto" },
  { label: "Servicios", to: "/servicios" },
  { label: "Tienda", to: "/tienda" },
  { label: "Eventos", to: "/eventos" },
  { label: "Ofertas", to: "/firmados" }
];
</script>
