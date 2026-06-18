<template>
  <main id="inicio">
    <section class="hero-section">
      <div class="hero-image" aria-hidden="true"></div>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <div class="row align-items-end min-vh-100">
          <div class="col-lg-7 pb-5">
            <span class="label-pill">Jerseys retro y articulos deportivos</span>
            <h1 class="display-3 fw-black-custom text-white mt-3 mb-4">
              Piezas de coleccion para fanaticos reales.
            </h1>
            <p class="lead text-white-soft mb-4">
              Encuentra jerseys historicos, balones, guantes y memorabilia firmada con certificado de autenticidad.
            </p>
            <div class="d-flex flex-column flex-sm-row gap-3">
              <RouterLink to="/firmados" class="btn btn-accent btn-lg">Ver articulos firmados</RouterLink>
              <RouterLink to="/tienda" class="btn btn-light btn-lg">Explorar tienda</RouterLink>
            </div>
          </div>
          <div class="col-lg-5 pb-4">
            <div class="hero-stats-panel ms-lg-auto">
              <div><span class="stat-label">Drop semanal</span><strong>Jerseys 90s</strong></div>
              <div><span class="stat-label">Certificados</span><strong>100%</strong></div>
              <div><span class="stat-label">Envios</span><strong>24/48h</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="trust-strip">
      <div class="container">
        <div class="row g-3 text-center text-md-start">
          <div v-for="item in trustItems" :key="item.title" class="col-md-4">
            <p class="trust-title mb-1">{{ item.title }}</p>
            <p class="trust-text mb-0">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-spacing" id="colecciones">
      <div class="container">
        <div class="premium-heading d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
          <div>
            <span class="label-pill label-light">Colecciones</span>
            <h2 class="section-title mb-0">Compra por categoria</h2>
          </div>
          <RouterLink class="link-dark fw-semibold" to="/#contacto">Solicitar una pieza especial</RouterLink>
        </div>
        <div class="row g-3 category-grid">
          <div v-for="category in categories" :key="category.title" class="col-6 col-lg-3">
            <RouterLink :to="category.to">
              <article class="category-card">
                <img :src="asset(category.image)" class="category-image" :alt="category.alt" />
                <span>{{ category.kicker }}</span>
                <strong>{{ category.title }}</strong>
              </article>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section-spacing soft-bg" id="firmados">
      <div class="container">
        <div class="premium-heading row align-items-center g-4 mb-4">
          <div class="col-lg-7">
            <span class="label-pill label-light">Destacados</span>
            <h2 class="section-title mb-0">Autografiados para coleccionistas</h2>
          </div>
          <div class="col-lg-5">
            <div class="input-group product-search">
              <span class="input-group-text">Buscar</span>
              <input v-model="search" type="text" class="form-control" placeholder="Jersey, jugador o equipo" />
            </div>
          </div>
        </div>

        <div v-if="featuredProducts.length" class="row g-4 catalog-grid">
          <div v-for="product in featuredProducts" :key="product.id" class="col-md-6 col-xl-3">
            <ProductCardUnified :product="product" variant="standard" @view="selectedProduct = $event" />
          </div>
        </div>
        <div v-else class="empty-state">
          <span class="empty-state-icon">?</span>
          <h3>Sin resultados</h3>
          <p>Prueba con otro jugador, equipo o categoria.</p>
        </div>
      </div>
    </section>

    <section class="section-spacing">
      <div class="container">
        <div class="editorial-panel row g-4 align-items-center">
          <div class="col-lg-6">
            <div class="editorial-image"></div>
          </div>
          <div class="col-lg-6">
            <span class="label-pill label-light">Servicio premium</span>
            <h2 class="section-title">Armamos tu regalo deportivo de alto impacto.</h2>
            <p class="text-secondary fs-5">
              Seleccionamos la pieza, validamos autenticidad, preparamos empaque y la enviamos lista para sorprender.
            </p>
            <div class="row g-3 mt-2">
              <div class="col-sm-6"><div class="mini-stat"><strong>+120</strong><span>Piezas curadas</span></div></div>
              <div class="col-sm-6"><div class="mini-stat"><strong>4.9/5</strong><span>Calificacion de compradores</span></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
    <ProductModal :product="selectedProduct" @close="selectedProduct = null" />
  </main>
</template>

<script setup>
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import productsData from "../data/products.json";
import ProductCardUnified from "../components/ProductCardUnified.vue";
import ProductModal from "../components/ProductModal.vue";
import ContactSection from "./partials/ContactSection.vue";
import { asset } from "../utils/assets";

const search = ref("");
const selectedProduct = ref(null);
const products = productsData.products || [];

const trustItems = [
  { title: "Autenticidad verificada", text: "Cada firma incluye folio, registro y empaque protector." },
  { title: "Piezas listas para regalo", text: "Presentacion premium para fans, coleccionistas y equipos." },
  { title: "Compra por deporte", text: "Futbol, basquetbol, beisbol, americano y entrenamiento." }
];

const categories = [
  { to: "/jerseys", image: "/src/assets/img/home/clasicas.jpg", alt: "Jerseys retro colgados en tienda", kicker: "Jerseys retro", title: "Temporadas clasicas" },
  { to: "/firmados", image: "/src/assets/img/home/balon-firmado.jpg", alt: "Balon firmado de coleccion", kicker: "Balones", title: "Firmados y oficiales" },
  { to: "/articulos-deportivos", image: "/src/assets/img/home/articulos-deportivos.webp", alt: "Articulos deportivos para entrenamiento", kicker: "Training", title: "Guantes y accesorios" },
  { to: "/ediciones-limitadas", image: "/src/assets/img/home/memorabilia.jpg", alt: "Memorabilia deportiva en exhibicion", kicker: "Memorabilia", title: "Ediciones limitadas" }
];

const signedProducts = computed(() =>
  products.filter((product) => product.collection === "firmados-page").slice(0, 9)
);

const featuredProducts = computed(() => {
  const query = search.value.trim().toLowerCase();

  if (!query) {
    return signedProducts.value;
  }

  return signedProducts.value.filter((product) =>
    `${product.name} ${product.desc} ${product.category}`.toLowerCase().includes(query)
  );
});
</script>
