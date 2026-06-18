<template>
  <article class="mff-card" :class="cardClasses">
    <div class="mff-card-media" :class="mediaClass">
      <img :src="asset(product.img)" :alt="product.name" />
      <span v-if="product.year" class="mff-card-chip mff-card-chip--year">
        {{ product.year }}
      </span>
    </div>

    <div class="mff-card-body">
      <span v-if="eyebrow" class="mff-card-chip">{{ eyebrow }}</span>
      <h3 class="mff-card-title">{{ product.name }}</h3>
      <p v-if="description" class="mff-card-copy">{{ description }}</p>

      <div class="mff-card-meta">
        <strong class="mff-card-price">{{ product.price }}</strong>
        <span v-if="variant === 'retro' && product.stars" class="mff-card-reviews">
          {{ product.stars }} <em>{{ product.reviews }}</em>
        </span>
      </div>

      <div class="mff-card-actions">
        <button class="btn btn-outline-dark" type="button" @click="handleView">
          {{ primaryLabel }}
        </button>
        <button v-if="canAddToCart" class="btn btn-accent" type="button" @click="handleAddCart">
          {{ cartLabel }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from "vue";
import { useCart } from "../composables/useCart";
import { asset } from "../utils/assets";

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    default: "standard",
    validator: (value) => ["standard", "retro", "jersey", "sports"].includes(value)
  },
  tone: {
    type: String,
    default: "",
    validator: (value) => ["", "signed", "limited", "jersey", "sports", "retro"].includes(value)
  }
});

const emit = defineEmits(["view", "addCart"]);
const { addProduct } = useCart();

const canAddToCart = computed(() => props.variant !== "standard");
const mediaClass = computed(() => (props.variant === "jersey" ? "mff-card-media--contain" : "mff-card-media--cover"));
const primaryLabel = computed(() => (props.variant === "standard" ? "Ver" : "Ver mas"));
const cartLabel = computed(() => (props.variant === "retro" ? "+ Carrito" : "Agregar al carrito"));
const cardClasses = computed(() => [
  `mff-card--${props.variant}`,
  props.tone ? `mff-card--tone-${props.tone}` : "",
  props.product.badgeColor ? `mff-card--badge-${props.product.badgeColor}` : ""
]);

const eyebrow = computed(() => {
  if (props.variant === "standard") return props.product.badge || props.product.category || "";
  if (props.variant === "retro") return props.product.brand || "";
  if (props.variant === "sports") return props.product.category || "";
  return "";
});

const description = computed(() => {
  if (props.variant === "jersey") return "";
  return props.product.desc || "";
});

function handleView() {
  emit("view", props.product);
}

function handleAddCart() {
  addProduct(props.product);
  emit("addCart", props.product);
}
</script>
