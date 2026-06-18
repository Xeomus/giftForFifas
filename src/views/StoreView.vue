<template>
  <main>
    <header class="retro-header">
      <div class="header-inner">
        <div class="header-badge">Coleccion 2000s</div>
        <h1>ARTICULOS<br />RETRO</h1>
        <p>
          Revive la epoca dorada del futbol con articulos clasicos, balones historicos y accesorios legendarios.
        </p>
        <div class="hero-actions">
          <a href="#retro-products" class="btn btn-accent btn-lg">Explorar piezas</a>
          <RouterLink to="/ediciones-limitadas" class="btn btn-light btn-lg">Ver limitadas</RouterLink>
        </div>
      </div>
    </header>

    <section id="retro-products" class="retro-section">
      <div class="retro-shell">
        <aside v-if="heroProduct" class="retro-feature">
          <span class="label-pill label-light">Pieza destacada</span>
          <img :src="asset(heroProduct.img)" :alt="heroProduct.name" />
          <h2>{{ heroProduct.name }}</h2>
          <p>{{ heroProduct.desc }}</p>
          <button class="btn btn-accent" type="button" @click="selectedProduct = heroProduct">Ver detalle</button>
        </aside>

        <div>
          <div class="retro-toolbar">
            <div>
              <span class="section-kicker">Archivo retro</span>
              <h2 class="section-title mb-0">Coleccion para juego y vitrina</h2>
            </div>
            <span class="retro-count">{{ products.length }} articulos</span>
          </div>
          <div class="retro-container">
            <ProductCardUnified
              v-for="product in paginatedProducts"
              :key="product.id"
              :product="product"
              variant="retro"
              tone="retro"
              @view="selectedProduct = $event"
            />
          </div>
          <CatalogPaginator
            v-model:page="page"
            :per-page="perPage"
            :total-items="products.length"
          />
        </div>
      </div>
    </section>
    <ProductModal :product="selectedProduct" @close="selectedProduct = null" />
  </main>
</template>

<script setup>
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import productsData from "../data/products.json";
import CatalogPaginator from "../components/CatalogPaginator.vue";
import ProductCardUnified from "../components/ProductCardUnified.vue";
import ProductModal from "../components/ProductModal.vue";
import { asset } from "../utils/assets";

const selectedProduct = ref(null);
const page = ref(1);
const perPage = 9;
const products = (productsData.products || []).filter((product) => product.collection === "store");
const heroProduct = computed(() => products[0] || null);
const paginatedProducts = computed(() => {
  const start = (page.value - 1) * perPage;
  return products.slice(start, start + perPage);
});
</script>
