<template>
  <div v-if="open" class="drawer-backdrop" @click="$emit('close')"></div>
  <aside class="cart-drawer global-cart" :class="{ open }" aria-label="Carrito">
    <div class="cart-drawer-header">
      <div>
        <span class="section-kicker">Carrito</span>
        <h5 class="offcanvas-title">Tu seleccion</h5>
      </div>
      <button type="button" class="cart-close" aria-label="Cerrar" @click="$emit('close')">x</button>
    </div>

    <div class="cart-drawer-body">
      <div v-if="!items.length" class="cart-empty">
        <span class="cart-empty-icon">+</span>
        <strong>Tu carrito esta vacio</strong>
        <p>Agrega jerseys, balones o memorabilia para preparar tu seleccion.</p>
      </div>

      <ul class="cart-list">
        <li v-for="item in items" :key="item.id" class="cart-line">
          <img :src="asset(item.img)" :alt="item.name" />
          <div>
            <strong>{{ item.name }}</strong>
            <span>{{ item.price }} x {{ item.quantity }}</span>
          </div>
          <button class="cart-remove" type="button" @click="remove(item.id)">x</button>
        </li>
      </ul>
    </div>

    <div class="cart-drawer-footer">
      <div class="cart-summary">
        <span>Total</span>
        <strong>{{ formattedTotal }}</strong>
      </div>
      <div class="cart-actions">
        <button class="btn btn-accent w-100" type="button" @click="checkout">Finalizar compra</button>
        <button class="btn btn-outline-dark w-100" type="button" @click="clear">Vaciar carrito</button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from "vue";
import { useCart } from "../composables/useCart";

defineProps({
  open: Boolean
});

defineEmits(["close"]);

const { items, total, remove, clear, checkout, asset } = useCart();
const formattedTotal = computed(() => `$${total.value.toLocaleString("es-MX")} MXN`);
</script>
