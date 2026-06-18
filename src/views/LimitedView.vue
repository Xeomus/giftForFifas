<template>
  <CatalogView
    :hero="hero"
    label="Coleccion especial"
    title="Ediciones limitadas"
    :products="products"
    tone="limited"
  />
</template>

<script setup>
import productsData from "../data/products.json";
import CatalogView from "./CatalogView.vue";

const hero = {
  kicker: "Ediciones limitadas",
  title: "Memorabilia dificil de repetir.",
  text: "Una seleccion de piezas firmadas, coleccionables y productos especiales para fanaticos que buscan algo unico.",
  image: "/src/assets/img/home/memorabilia.jpg"
};

const products = (productsData.products || [])
  .filter((product) => product.collection === "firmados-page")
  .filter((product) => {
    const value = `${product.badge || ""} ${product.category || ""} ${product.name || ""}`.toLowerCase();
    return value.includes("limitado") || value.includes("legend") || value.includes("coleccion") || value.includes("firmado");
  });
</script>
