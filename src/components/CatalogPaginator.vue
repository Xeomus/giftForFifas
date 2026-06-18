<template>
  <nav v-if="totalPages > 1" class="catalog-paginator" aria-label="Paginacion de productos">
    <div class="catalog-paginator-status">
      <strong>Pagina {{ page }} de {{ totalPages }}</strong>
      <span>{{ totalItems }} piezas en catalogo</span>
    </div>
    <div class="catalog-paginator-actions">
      <button class="btn btn-outline-dark" type="button" :disabled="page <= 1" @click="$emit('update:page', page - 1)">
        Anterior
      </button>
      <button
        v-for="item in pages"
        :key="item"
        class="catalog-page-dot"
        :class="{ active: item === page }"
        type="button"
        :aria-label="`Ir a pagina ${item}`"
        :aria-current="item === page ? 'page' : undefined"
        @click="$emit('update:page', item)"
      >
        {{ item }}
      </button>
      <button class="btn btn-outline-dark" type="button" :disabled="page >= totalPages" @click="$emit('update:page', page + 1)">
        Siguiente
      </button>
    </div>
  </nav>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  page: { type: Number, required: true },
  perPage: { type: Number, required: true },
  totalItems: { type: Number, required: true }
});

defineEmits(["update:page"]);

const totalPages = computed(() => Math.max(1, Math.ceil(props.totalItems / props.perPage)));
const pages = computed(() => Array.from({ length: totalPages.value }, (_, index) => index + 1));
</script>
