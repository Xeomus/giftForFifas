<template>
  <main>
    <section class="sports-hero">
      <div class="sports-slide" :style="{ backgroundImage: `url('${asset(activeSlide.image)}')` }">
        <div class="sports-overlay"></div>
        <div class="container sports-caption">
          <span class="label-pill">{{ activeSlide.kicker }}</span>
          <h1>{{ activeSlide.title }}</h1>
          <p>{{ activeSlide.text }}</p>
          <a href="#productos" class="btn btn-accent btn-lg">{{ activeSlide.cta }}</a>
        </div>
        <div class="sports-controls">
          <button type="button" aria-label="Anterior" @click="previousSlide">&lt;</button>
          <button type="button" aria-label="Siguiente" @click="nextSlide">&gt;</button>
        </div>
      </div>
    </section>

    <section class="filters-section">
      <div class="container">
        <div class="sports-shop-panel">
          <div class="sports-shop-intro">
            <span class="label-pill label-light">Tienda por uso</span>
            <h2>Encuentra piezas listas para cancha, tribuna o regalo.</h2>
            <p>Filtra el catalogo mundialista sin perder de vista los productos destacados.</p>
          </div>
          <div class="filters">
            <button
              v-for="filter in filters"
              :key="filter.value"
              type="button"
              :class="{ active: activeFilter === filter.value }"
              @click="activeFilter = filter.value"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="productos-section" id="productos">
      <div class="container">
        <div class="products-toolbar">
          <div>
            <span class="section-kicker">Tienda oficial</span>
            <h2 class="section-title mb-0">Productos destacados</h2>
          </div>
          <span class="retro-count">{{ filteredProducts.length }} articulos</span>
        </div>
        <template v-if="filteredProducts.length">
          <div class="row g-4 products-grid">
            <div v-for="product in paginatedProducts" :key="product.id" class="col-md-6 col-lg-3 producto-item">
              <ProductCardUnified
                :product="product"
                variant="sports"
                tone="sports"
                @view="selectedProduct = $event"
              />
            </div>
          </div>
          <CatalogPaginator
            v-model:page="page"
            :per-page="perPage"
            :total-items="filteredProducts.length"
          />
        </template>
        <div v-else class="empty-state">
          <span class="empty-state-icon">+</span>
          <h3>No hay productos en este filtro</h3>
          <p>Selecciona otra categoria para seguir explorando.</p>
        </div>
      </div>
    </section>

    <ProductModal :product="selectedProduct" @close="selectedProduct = null" />
  </main>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import productsData from "../data/products.json";
import CatalogPaginator from "../components/CatalogPaginator.vue";
import ProductCardUnified from "../components/ProductCardUnified.vue";
import ProductModal from "../components/ProductModal.vue";
import { asset } from "../utils/assets";

const activeFilter = ref("all");
const selectedProduct = ref(null);
const slideIndex = ref(0);
const page = ref(1);
const perPage = 9;

const products = (productsData.products || []).filter((product) => product.collection === "articulos-deportivos");
const filters = [
  { label: "Todos", value: "all" },
  { label: "Balones", value: "balones" },
  { label: "Ropa", value: "ropa" },
  { label: "Equipamiento", value: "equipamiento" }
];
const slides = [
  { image: "/src/assets/img/sports/a.jpg", kicker: "FIFA WORLD CUP 2026", title: "Vive la pasion del futbol", text: "Descubre productos oficiales del Mundial 2026 con estilo premium.", cta: "Comprar ahora" },
  { image: "/src/assets/img/sports/balonesmundial.JPG", kicker: "EDICION OFICIAL", title: "Balones Oficiales", text: "Disenados para verdaderos aficionados.", cta: "Ver coleccion" },
  { image: "/src/assets/img/sports/equipamiento.jpg", kicker: "EQUIPAMIENTO PRO", title: "Juega como un campeon", text: "Equipamiento profesional para tu mejor rendimiento.", cta: "Explorar" }
];

const activeSlide = computed(() => slides[slideIndex.value]);
const filteredProducts = computed(() =>
  activeFilter.value === "all"
    ? products
    : products.filter((product) => product.category === activeFilter.value)
);
const paginatedProducts = computed(() => {
  const start = (page.value - 1) * perPage;
  return filteredProducts.value.slice(start, start + perPage);
});

watch(activeFilter, () => {
  page.value = 1;
});

function previousSlide() {
  slideIndex.value = (slideIndex.value + slides.length - 1) % slides.length;
}

function nextSlide() {
  slideIndex.value = (slideIndex.value + 1) % slides.length;
}
</script>
