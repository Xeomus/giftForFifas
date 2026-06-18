<template>
  <main>
    <PageHero
      kicker="Experiencias Mundial 2026"
      title="Partidos, boletos y acceso para fans."
      text="Reserva entradas para encuentros especiales con una experiencia visual alineada a la tienda Gift for Fifas."
      image="/src/assets/img/home/fanaticos.jpg"
    />
    <section class="page-shell soft-bg">
      <div class="container">
        <div class="event-experience event-experience--featured">
          <div>
            <span class="label-pill label-light">Ruta de compra</span>
            <h2>Elige partido, revisa sede y reserva en minutos.</h2>
            <p>Un calendario visual para comparar sedes, precios y fechas sin entrar y salir de cada detalle.</p>
          </div>
          <div class="event-steps">
            <span>01 Partido</span>
            <span>02 Detalle</span>
            <span>03 Boletos</span>
          </div>
        </div>

        <div class="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
          <div>
            <span class="section-kicker">Calendario</span>
            <h2 class="section-title mb-0">Partidos destacados</h2>
          </div>
          <RouterLink class="btn btn-outline-dark" to="/tienda">Ver tienda</RouterLink>
        </div>
        <div class="row g-4 catalog-grid event-grid">
          <div v-for="(event, index) in events" :key="event.id" class="col-md-6 col-xl-4">
            <article class="event-card">
              <div class="event-card-media">
                <img :src="asset(event.image)" :alt="event.title" />
                <div class="event-card-ribbon">
                  <span>{{ event.city }}</span>
                  <strong>{{ event.date }}</strong>
                </div>
              </div>
              <div class="event-card-body">
                <div class="event-card-topline">
                  <span>Match {{ String(index + 1).padStart(2, "0") }}</span>
                  <strong>{{ formatPrice(event.price) }}</strong>
                </div>
                <h3>{{ event.title }}</h3>
                <p>{{ event.desc }}</p>
                <div class="event-card-meta">
                  <span>Sede</span>
                  <strong>{{ event.venue }}</strong>
                </div>
                <div class="event-card-actions">
                  <button class="btn btn-outline-dark" type="button" @click="selectedEvent = event">Ver detalle</button>
                  <RouterLink class="btn btn-accent" :to="{ name: 'ticket-purchase', query: { match: event.id } }">
                    Comprar
                  </RouterLink>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <BaseModal
      :open="Boolean(selectedEvent)"
      :kicker="selectedEvent ? `${selectedEvent.city} - ${selectedEvent.date}` : ''"
      :title="selectedEvent?.title || ''"
      @close="selectedEvent = null"
    >
      <div v-if="selectedEvent" class="modal-body">
        <div class="modal-img-col">
          <img :src="asset(selectedEvent.purchaseImage || selectedEvent.image)" class="modal-img" :alt="selectedEvent.title" />
        </div>
        <div class="modal-info-col">
          <p>{{ selectedEvent.desc }}</p>
          <ul class="retro-details">
            <li><span>Sede</span><strong>{{ selectedEvent.venue }}</strong></li>
            <li><span>Fecha</span><strong>{{ selectedEvent.date }}</strong></li>
            <li><span>Ciudad</span><strong>{{ selectedEvent.city }}</strong></li>
          </ul>
          <div class="modal-price-row">
            <span class="modal-price">{{ formatPrice(selectedEvent.price) }}</span>
            <span class="modal-reviews">Boleto digital</span>
          </div>
        </div>
      </div>

      <template #footer>
        <button class="btn btn-outline-dark" type="button" @click="selectedEvent = null">Cerrar</button>
        <RouterLink class="btn btn-accent text-center" :to="{ name: 'ticket-purchase', query: { match: selectedEvent.id } }">
          Comprar boletos
        </RouterLink>
      </template>
    </BaseModal>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import BaseModal from "../components/BaseModal.vue";
import PageHero from "../components/PageHero.vue";
import { events } from "../data/events";
import { asset } from "../utils/assets";

const selectedEvent = ref(null);
const formatPrice = (value) => `$${Number(value).toLocaleString("es-MX")} MXN`;
</script>
