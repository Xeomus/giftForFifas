<template>
  <BaseModal
    :open="Boolean(product)"
    :kicker="product ? `${product.brand} - ${product.year}` : ''"
    :title="product?.name || ''"
    @close="$emit('close')"
  >
    <div v-if="product" class="modal-body">
      <div class="modal-img-col">
        <img :src="asset(product.img)" class="modal-img" :alt="product.name" />
      </div>
      <div class="modal-info-col">
        <p>{{ product.modalDesc || product.desc }}</p>
        <ul class="retro-details">
          <li v-for="detail in product.details || []" :key="`${detail.label}-${detail.value}`">
            <span>{{ detail.label }}</span>
            <strong>{{ detail.value }}</strong>
          </li>
        </ul>
        <div class="modal-price-row">
          <span class="modal-price">{{ product.price }}</span>
          <span class="modal-reviews">{{ product.stars }} {{ product.reviews }} resenas</span>
        </div>
      </div>
    </div>

    <template #footer>
      <button class="btn btn-outline-dark" type="button" @click="$emit('close')">Cerrar</button>
      <button class="btn btn-accent" type="button" @click="addAndClose">Agregar al carrito</button>
    </template>
  </BaseModal>
</template>

<script setup>
import BaseModal from "./BaseModal.vue";
import { useCart } from "../composables/useCart";
import { asset } from "../utils/assets";

const props = defineProps({
  product: { type: Object, default: null }
});

const emit = defineEmits(["close"]);
const { addProduct } = useCart();

function addAndClose() {
  addProduct(props.product);
  emit("close");
}
</script>
