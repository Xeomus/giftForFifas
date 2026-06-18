<template>
  <main>
    <PageHero
      kicker="Sobre nosotros"
      title="Vivimos el futbol como coleccionistas."
      text="Rastreamos, verificamos y entregamos piezas con historia para fanaticos que quieren algo mas que una camiseta."
      image="/src/assets/img/about/background.jpg"
    />
    <section class="page-shell soft-bg">
      <div class="container">
        <div class="about-manifesto">
          <span class="label-pill label-light">Nuestro criterio</span>
          <h2>Curamos piezas por historia, estado visual y valor para el fan.</h2>
          <p>La tienda se organiza para que cada comprador entienda rapido que esta viendo, por que importa y como pedir ayuda si busca algo especifico.</p>
        </div>
        <div class="row g-4 catalog-grid">
          <div v-for="card in cards" :key="card.title" class="col-lg-4">
            <article class="content-card info-card">
              <span class="section-kicker">{{ card.kicker }}</span>
              <h3>{{ card.title }}</h3>
              <p>{{ card.text }}</p>
              <RouterLink v-if="card.cta" class="btn btn-accent mt-auto" to="/#contacto">Registrate</RouterLink>
            </article>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { RouterLink } from "vue-router";
import PageHero from "../components/PageHero.vue";

const cards = [
  { kicker: "Origen", title: "Nuestra historia", text: "Nacimos en las gradas, rodeados de canticos y banderas de todo el mundo. Convertimos la busqueda de tesoros futbolisticos en una tienda para verdaderos coleccionistas." },
  { kicker: "Proposito", title: "Mision", text: "No vendemos solo ropa: protegemos memoria deportiva. Conectamos aficionados de distintas generaciones con jerseys iconicos, replicas cuidadas y souvenirs oficiales." },
  { kicker: "Comunidad", title: "Entra a la cancha", text: "Unete para recibir acceso a lanzamientos limitados, descuentos en jerseys retro y preventas antes que nadie.", cta: true }
];
</script>
