<template>
  <CatalogView
    :hero="hero"
    label="Catalogo"
    title="Articulos firmados"
    :products="products"
    tone="signed"
  />
</template>

<script setup>
import productsData from "../data/products.json";
import CatalogView from "./CatalogView.vue";

const hero = {
  kicker: "Autografiados",
  title: "Piezas firmadas para coleccionistas.",
  text: "Jerseys, balones y memorabilia con seleccion curada para fans que buscan piezas con historia.",
  image: "/src/assets/img/home/balon-firmado.jpg"
};

const products = (productsData.products || []).filter((product) => product.collection === "firmados-page");
</script>
