<template>
  <main>
    <PageHero
      kicker="Jerseys"
      title="Retro, actuales y firmados."
      text="Selecciona piezas de coleccion, camisetas recientes o personaliza un jersey con tu equipo, nombre y numero."
      image="/src/assets/img/jerseys/jerseys.jpg"
    />

    <section
      v-for="section in sections"
      :key="section.title"
      class="collection-block"
      :class="{ 'soft-bg': section.soft }"
    >
      <div class="container">
        <div class="collection-heading premium-heading">
          <span class="label-pill label-light">{{ section.kicker }}</span>
          <h2 class="section-title mb-0">{{ section.title }}</h2>
          <p>{{ section.text }}</p>
        </div>
        <div class="collection-summary">
          <span>{{ section.products.length }} modelos</span>
          <span>{{ section.summary }}</span>
        </div>
        <template v-if="section.products.length">
          <div class="row g-3 catalog-grid">
            <div v-for="product in paginatedSectionProducts(section)" :key="product.id" class="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCardUnified
                :product="product"
                variant="jersey"
                tone="jersey"
                @view="selectedProduct = $event"
              />
            </div>
          </div>
          <CatalogPaginator
            v-model:page="pages[section.key]"
            :per-page="perPage"
            :total-items="section.products.length"
          />
        </template>
        <div v-else class="empty-state empty-state-compact">
          <span class="empty-state-icon">+</span>
          <h3>Proximamente</h3>
          <p>Estamos curando nuevos jerseys para esta seccion.</p>
        </div>
      </div>
    </section>

    <section class="collection-block soft-bg customizer-section">
      <div class="container">
        <div class="collection-heading premium-heading">
          <span class="label-pill label-light">A medida</span>
          <h2 class="section-title mb-0">Personaliza tu jersey</h2>
          <p>Configura nombre, numero y equipo con una vista previa clara antes de guardar.</p>
        </div>
        <div class="row g-4 align-items-stretch">
          <div class="col-12 col-lg-6">
            <div class="customizer-card">
              <h5 class="mb-3">Crea tu diseno</h5>
              <input v-model="custom.team" class="form-control mb-2" placeholder="Seleccion / Equipo" />
              <input v-model="custom.name" class="form-control mb-2" placeholder="Nombre en la espalda" />
              <input v-model="custom.number" class="form-control mb-2" placeholder="Numero" />
              <button class="btn btn-dark w-100" type="button" @click="preview">Vista previa</button>
            </div>
          </div>
          <div class="col-12 col-lg-6">
            <div class="customizer-card customizer-preview-card">
              <h5 class="mb-3">Vista previa</h5>
              <div class="preview-box">
                <div v-if="previewData">
                  <h5>Confirmar datos</h5>
                  <p><strong>Equipo:</strong> {{ previewData.team }}</p>
                  <p><strong>Nombre:</strong> {{ previewData.name }}</p>
                  <p><strong>Numero:</strong> {{ previewData.number }}</p>
                </div>
                <p v-else class="m-0 text-muted">{{ previewError || "Aqui veras tu jersey" }}</p>
              </div>
              <button class="btn btn-accent w-100 mt-3" type="button" @click="save">Confirmar y guardar</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ProductModal :product="selectedProduct" @close="selectedProduct = null" />
  </main>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import productsData from "../data/products.json";
import CatalogPaginator from "../components/CatalogPaginator.vue";
import PageHero from "../components/PageHero.vue";
import ProductCardUnified from "../components/ProductCardUnified.vue";
import ProductModal from "../components/ProductModal.vue";
import { useCart } from "../composables/useCart";

const { showToast } = useCart();
const selectedProduct = ref(null);
const previewData = ref(null);
const previewError = ref("");
const perPage = 9;
const custom = reactive({ team: "", name: "", number: "" });
const pages = reactive({ retro: 1, current: 1, signed: 1 });
const products = productsData.products || [];

const sections = computed(() => [
  {
    key: "retro",
    kicker: "Coleccion",
    title: "Jerseys Retro",
    text: "Temporadas memorables con imagen amplia y lectura rapida de cada pieza.",
    summary: "Clasicos curados",
    products: products.filter((product) => product.collection === "jerseys-retro")
  },
  {
    key: "current",
    kicker: "Temporada",
    title: "Jerseys Actuales",
    text: "Modelos recientes para fans que quieren estrenar sin perder identidad.",
    summary: "Nuevas temporadas",
    soft: true,
    products: products.filter((product) => product.collection === "jerseys-actuales")
  },
  {
    key: "signed",
    kicker: "Autografiados",
    title: "Jerseys Firmados",
    text: "Piezas con foco de coleccion, pensadas para regalo o exhibicion.",
    summary: "Para vitrina",
    products: products.filter((product) => product.collection === "jerseys-firmados")
  }
]);

function paginatedSectionProducts(section) {
  const currentPage = pages[section.key] || 1;
  const start = (currentPage - 1) * perPage;
  return section.products.slice(start, start + perPage);
}

function preview() {
  if (!custom.team.trim() || !custom.name.trim() || !custom.number.trim()) {
    previewData.value = null;
    previewError.value = "Completa los campos obligatorios";
    return;
  }

  previewError.value = "";
  previewData.value = { ...custom };
}

function save() {
  if (!previewData.value) {
    previewError.value = "Primero genera la vista previa";
    return;
  }

  const saved = JSON.parse(localStorage.getItem("personalizados") || "[]");
  saved.push({ ...previewData.value, id: Date.now() });
  localStorage.setItem("personalizados", JSON.stringify(saved));
  custom.team = "";
  custom.name = "";
  custom.number = "";
  previewData.value = null;
  previewError.value = "Guardado correctamente";
  showToast("Jersey personalizado guardado.");
}
</script>
