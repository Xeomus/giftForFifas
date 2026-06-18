<template>
  <main class="ticket-shell">
    <section class="ticket-panel">
      <div class="ticket-summary" :style="{ '--ticket-image': `url('${asset(selectedEvent.purchaseImage || selectedEvent.image)}')` }">
        <span class="section-kicker">Boletos</span>
        <h1>{{ selectedEvent.title }}</h1>
        <p>{{ selectedEvent.venue }} - {{ selectedEvent.city }} - {{ selectedEvent.date }}</p>
        <div class="ticket-price-row">
          <span>Precio por boleto</span>
          <strong>{{ formatPrice(selectedEvent.price) }}</strong>
        </div>
      </div>

      <form class="ticket-form" novalidate @submit.prevent="submit">
        <div class="row g-3">
          <div class="col-12">
            <label class="form-label" for="nombre">Nombre completo</label>
            <input v-model="form.name" type="text" class="form-control" id="nombre" required />
          </div>
          <div class="col-12">
            <label class="form-label" for="correo">Correo electronico</label>
            <input v-model="form.email" type="email" class="form-control" id="correo" required />
          </div>
          <div class="col-md-6">
            <label class="form-label" for="boletos">Cantidad de boletos</label>
            <input v-model.number="form.quantity" type="number" class="form-control" id="boletos" min="1" max="10" required />
          </div>
          <div class="col-md-6">
            <label class="form-label" for="metodo">Metodo de pago</label>
            <select v-model="form.payment" id="metodo" class="form-select" required>
              <option value="">Seleccionar</option>
              <option value="tarjeta">Tarjeta</option>
            </select>
          </div>
        </div>

        <div class="ticket-total">
          <span>Total</span>
          <strong>{{ formatPrice(total) }}</strong>
        </div>

        <div v-if="form.payment === 'tarjeta'" class="payment-box">
          <span class="section-kicker">Pago seguro</span>
          <div class="row g-3 mt-1">
            <div class="col-12">
              <label class="form-label" for="numTarjeta">Numero de tarjeta</label>
              <input v-model="form.cardNumber" type="text" class="form-control" id="numTarjeta" inputmode="numeric" maxlength="16" />
              <div v-if="errors.cardNumber" class="invalid-copy">Debe contener exactamente 16 numeros.</div>
            </div>
            <div class="col-12">
              <label class="form-label" for="nombreTarjeta">Nombre en la tarjeta</label>
              <input v-model="form.cardName" type="text" class="form-control" id="nombreTarjeta" />
            </div>
            <div class="col-md-6">
              <label class="form-label" for="expTarjeta">Expiracion</label>
              <input v-model="form.exp" type="text" class="form-control" id="expTarjeta" placeholder="MM/AA" maxlength="5" />
              <div v-if="errors.exp" class="invalid-copy">Formato invalido. Ejemplo: 02/28.</div>
            </div>
            <div class="col-md-6">
              <label class="form-label" for="cvvTarjeta">CVV</label>
              <input v-model="form.cvv" type="text" class="form-control" id="cvvTarjeta" inputmode="numeric" maxlength="3" />
              <div v-if="errors.cvv" class="invalid-copy">Debe contener exactamente 3 numeros.</div>
            </div>
          </div>
        </div>

        <div class="d-flex flex-column flex-sm-row gap-2 mt-4">
          <RouterLink class="btn btn-outline-dark flex-fill" to="/eventos">Volver</RouterLink>
          <button type="submit" class="btn btn-accent flex-fill">Adquirir boletos</button>
        </div>
      </form>
    </section>

    <BaseModal :open="success" simple kicker="Eventos" title="Compra exitosa" @close="success = false">
      <div class="modal-body text-center">
        <p class="mb-0">Tus boletos se enviaron al correo <strong>{{ form.email }}</strong>.</p>
      </div>

      <template #footer>
        <RouterLink class="btn btn-accent text-center" to="/eventos">Aceptar</RouterLink>
      </template>
    </BaseModal>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { RouterLink, useRoute } from "vue-router";
import BaseModal from "../components/BaseModal.vue";
import { events } from "../data/events";
import { asset } from "../utils/assets";
import { useCart } from "../composables/useCart";

const route = useRoute();
const { showToast } = useCart();
const selectedEvent = computed(() => events.find((event) => event.id === route.query.match) || events[0]);
const success = ref(false);
const form = reactive({
  name: "",
  email: "",
  quantity: 1,
  payment: "",
  cardNumber: "",
  cardName: "",
  exp: "",
  cvv: ""
});
const errors = reactive({ cardNumber: false, exp: false, cvv: false });

const total = computed(() => {
  const quantity = Math.min(Math.max(Number(form.quantity) || 1, 1), 10);
  return quantity * selectedEvent.value.price;
});

const formatPrice = (value) => `$${Number(value).toLocaleString("es-MX")} MXN`;

function validateCard() {
  errors.cardNumber = !/^[0-9]{16}$/.test(form.cardNumber.trim());
  errors.exp = !/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.exp.trim());
  errors.cvv = !/^[0-9]{3}$/.test(form.cvv.trim());
  return !errors.cardNumber && !errors.exp && !errors.cvv;
}

function submit() {
  if (!form.name.trim() || !/.+@.+\..+/.test(form.email) || !form.payment) {
    showToast("Completa los campos requeridos.", "warning");
    return;
  }

  if (form.payment !== "tarjeta" || !validateCard()) {
    showToast("Revisa los datos de pago.", "warning");
    return;
  }

  success.value = true;
  showToast("Compra registrada correctamente.");
}
</script>
