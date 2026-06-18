<template>
  <main>
    <PageHero :kicker="hero.kicker" :title="hero.title" :text="hero.text" :image="hero.image" />
    <section class="section-spacing soft-bg catalog-page-section">
      <div class="container">
        <div class="catalog-showcase">
          <div class="catalog-showcase-copy">
            <span class="label-pill label-light">Seleccion curada</span>
            <h2>{{ title }}</h2>
            <p>
              Piezas revisadas para coleccionistas: imagen dominante, datos claros y acciones visibles para comparar sin perder contexto.
            </p>
          </div>
          <div class="catalog-showcase-stats">
            <div>
              <strong>{{ products.length }}</strong>
              <span>Piezas activas</span>
            </div>
            <div>
              <strong>24/48h</strong>
              <span>Respuesta</span>
            </div>
            <div>
              <strong>MXN</strong>
              <span>Precios visibles</span>
            </div>
          </div>
        </div>

        <div class="view-heading premium-heading d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
          <div>
            <span class="label-pill label-light">{{ label }}</span>
            <h2 class="section-title mb-0">{{ title }}</h2>
          </div>
          <RouterLink class="link-dark fw-semibold" to="/#contacto">Solicitar una pieza especial</RouterLink>
        </div>
        <template v-if="products.length">
          <div class="row g-4 catalog-grid">
            <div v-for="product in paginatedProducts" :key="product.id" class="col-sm-6 col-xl-3">
              <ProductCardUnified :product="product" variant="standard" :tone="tone" @view="selectedProduct = $event" />
            </div>
          </div>
          <CatalogPaginator
            v-model:page="page"
            :per-page="perPage"
            :total-items="products.length"
          />
        </template>
        <div v-else class="empty-state">
          <span class="empty-state-icon">+</span>
          <h3>No hay piezas disponibles</h3>
          <p>Estamos preparando nuevos articulos para esta coleccion.</p>
          <RouterLink class="btn btn-accent" to="/tienda">Explorar tienda</RouterLink>
        </div>
      </div>
    </section>
    <ProductModal :product="selectedProduct" @close="selectedProduct = null" />
  </main>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { RouterLink } from "vue-router";
import CatalogPaginator from "../components/CatalogPaginator.vue";
import PageHero from "../components/PageHero.vue";
import ProductCardUnified from "../components/ProductCardUnified.vue";
import ProductModal from "../components/ProductModal.vue";

const props = defineProps({
  hero: { type: Object, required: true },
  label: { type: String, required: true },
  title: { type: String, required: true },
  products: { type: Array, required: true },
  tone: { type: String, default: "signed" }
});

const selectedProduct = ref(null);
const page = ref(1);
const perPage = 9;

const paginatedProducts = computed(() => {
  const start = (page.value - 1) * perPage;
  return props.products.slice(start, start + perPage);
});

watch(
  () => props.products,
  () => {
    page.value = 1;
  }
);
</script>
