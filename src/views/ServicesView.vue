<template>
  <main>
    <PageHero kicker="Servicios premium" title="Regalos deportivos listos para impactar."
      text="Gestionamos saludos, firmas, cotizaciones y envios con una experiencia clara para compradores y coleccionistas."
      image="/src/assets/img/home/custom.jpeg" />

    <section class="services-overview">
      <div class="container">
        <div class="services-overview-panel">
          <div>
            <span class="label-pill label-light">Experiencia guiada</span>
            <h2>De la idea al regalo listo, sin perder el control del pedido.</h2>
          </div>
          <div class="services-overview-grid">
            <article v-for="item in overview" :key="item.title">
              <strong>{{ item.value }}</strong>
              <span>{{ item.title }}</span>
              <p>{{ item.text }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section v-for="service in services" :id="service.id" :key="service.id" class="page-shell service-section"
      :class="{ 'soft-bg': service.soft }">
      <div class="container">
        <div class="row g-4 align-items-center service-panel" :class="{ 'flex-lg-row-reverse': service.reverse }">
          <div class="col-lg-5">
            <div class="service-intro">
              <span class="label-pill label-light">{{ service.kicker }}</span>
              <h2 class="section-title mt-3">{{ service.title }}</h2>
              <p class="text-secondary fs-5">{{ service.text }}</p>
              <ul class="service-points">
                <li v-for="(point, index) in service.points" :key="point">
                  <span>{{ String(index + 1).padStart(2, "0") }}</span>
                  {{ point }}
                </li>
              </ul>
              <div class="service-proof">
                <strong>{{ service.proof.value }}</strong>
                <span>{{ service.proof.label }}</span>
              </div>
            </div>
          </div>
          <div class="col-lg-3">
            <div class="service-visual">
              <img :src="asset(service.image)" :alt="service.kicker" />
              <span>{{ service.badge }}</span>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="form-card">
              <h5 class="mb-3">{{ service.formTitle }}</h5>
              <component :is="service.component" @done="openServiceModal(service.modal)" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <BaseModal :open="Boolean(modal)" simple :kicker="modal?.brand || ''" :title="modal?.title || ''"
      @close="modal = null">
      <div class="modal-body text-center">
        <p class="fs-5 mb-0">{{ modal?.text }}</p>
      </div>
    </BaseModal>
  </main>
</template>

<script setup>
import { h, ref } from "vue";
import BaseModal from "../components/BaseModal.vue";
import PageHero from "../components/PageHero.vue";
import { useCart } from "../composables/useCart";
import { asset } from "../utils/assets";

const modal = ref(null);
const { showToast } = useCart();

function openServiceModal(nextModal) {
  modal.value = nextModal;
  showToast(nextModal.title);
}

const GreetingForm = {
  emits: ["done"],
  setup(_, { emit }) {
    return () => h("form", { onSubmit: (event) => event.preventDefault() }, [
      h("div", { class: "mb-3" }, [
        h("label", { class: "form-label fw-semibold" }, "Selecciona al famoso"),
        h("select", { class: "form-select", required: true }, [
          h("option", { disabled: true, selected: true, value: "" }, "Selecciona una opcion..."),
          h("option", "Famoso 1"),
          h("option", "Famoso 2"),
          h("option", "Famoso 3")
        ])
      ]),
      h("div", { class: "row" }, [
        h("div", { class: "col-md-6 mb-3" }, [h("label", { class: "form-label" }, "Para quien es"), h("input", { class: "form-control", placeholder: "Ej. mi mejor amigo" })]),
        h("div", { class: "col-md-6 mb-3" }, [h("label", { class: "form-label" }, "Quien lo envia"), h("input", { class: "form-control", placeholder: "Tu nombre" })])
      ]),
      h("div", { class: "mb-3" }, [h("label", { class: "form-label" }, "Instrucciones"), h("textarea", { class: "form-control", rows: 3, placeholder: "Describe que quieres que diga" })]),
      h("button", { class: "btn btn-accent w-100", type: "button", onClick: () => emit("done") }, "Agregar al carrito")
    ]);
  }
};

const QuoteForm = {
  emits: ["done"],
  setup(_, { emit }) {
    return () => h("form", { onSubmit: (event) => event.preventDefault() }, [
      h("div", { class: "mb-3" }, [
        h("label", { class: "form-label" }, "Ya tienes el jersey?"),
        h("div", { class: "form-check" }, [h("input", { class: "form-check-input", type: "radio", name: "jerseyRadio", checked: true }), h("label", { class: "form-check-label" }, "Si, yo lo enviare por paqueteria")]),
        h("div", { class: "form-check" }, [h("input", { class: "form-check-input", type: "radio", name: "jerseyRadio" }), h("label", { class: "form-check-label" }, "No, quiero uno")])
      ]),
      h("div", { class: "mb-3" }, [h("label", { class: "form-label" }, "Jugador"), h("input", { class: "form-control", placeholder: "Ej. Ronaldinho, Messi, CR7" })]),
      h("div", { class: "mb-3" }, [h("label", { class: "form-label" }, "Marco de exhibicion"), h("select", { class: "form-select" }, [h("option", "No, solo quiero la firma"), h("option", "Si, con marco premium"), h("option", "Si, con marco premium y luces LED")])]),
      h("button", { class: "btn btn-accent w-100", type: "button", onClick: () => emit("done") }, "Solicitar cotizacion")
    ]);
  }
};

const ShippingForm = {
  emits: ["done"],
  setup(_, { emit }) {
    return () => h("form", { onSubmit: (event) => event.preventDefault() }, [
      h("div", { class: "row" }, [
        h("div", { class: "col-md-6 mb-3" }, [h("label", { class: "form-label" }, "Remitente: CP"), h("input", { class: "form-control", placeholder: "Ej. 06000" })]),
        h("div", { class: "col-md-6 mb-3" }, [h("label", { class: "form-label" }, "Destinatario: CP"), h("input", { class: "form-control", placeholder: "Ej. 64000" })])
      ]),
      h("div", { class: "mb-3" }, [h("label", { class: "form-label" }, "Tipo de articulo"), h("select", { class: "form-select" }, [h("option", "Balon"), h("option", "Jersey"), h("option", "Accesorios")])]),
      h("button", { class: "btn btn-accent w-100", type: "button", onClick: () => emit("done") }, "Calcular costo aprox.")
    ]);
  }
};

const overview = [
  { value: "01", title: "Brief rapido", text: "Elige pieza, talento o destino con datos claros desde el inicio." },
  { value: "02", title: "Validacion", text: "Revisamos disponibilidad, tiempos y condiciones antes de confirmar." },
  { value: "03", title: "Entrega cuidada", text: "Seguimiento, empaque y proteccion para piezas de coleccion." }
];

const services = [
  {
    id: "seccion-saludos",
    kicker: "Saludo personalizado",
    title: "Compra un mensaje para alguien especial.",
    text: "Entrega estimada en un maximo de 20 dias habiles, con confirmacion de solicitud.",
    image: "/src/assets/img/home/fanaticos.jpg",
    badge: "Brief claro",
    points: ["Selecciona talento", "Define el mensaje", "Recibe confirmacion"],
    proof: { value: "20 dias", label: "tiempo maximo estimado" },
    formTitle: "Detalles del saludo",
    component: GreetingForm,
    modal: { brand: "Servicios", title: "Solicitud guardada", text: "Tu solicitud de saludo fue guardada correctamente." }
  },
  {
    id: "seccion-firmas",
    kicker: "Firma de jersey",
    title: "Cotiza una pieza firmada.",
    text: "Dinos si ya tienes el jersey, el jugador que buscas y si quieres marco de exhibicion.",
    image: "/src/assets/img/home/balon-firmado.jpg",
    badge: "Cotizacion",
    points: ["Jugador objetivo", "Marco opcional", "Seguimiento por correo"],
    proof: { value: "A medida", label: "firma, jersey y marco" },
    formTitle: "Formulario de cotizacion",
    component: QuoteForm,
    reverse: true,
    soft: true,
    modal: { brand: "Cotizacion", title: "Solicitud recibida", text: "Tu solicitud fue recibida y se enviara a tu correo electronico." }
  },
  {
    id: "seccion-envios",
    kicker: "Envios",
    title: "Calcula tu envio.",
    text: "Trabajamos con paqueterias nacionales e internacionales y ofrecemos seguro contra perdida o dano.",
    image: "/src/assets/img/sports/extra-paq.jpg",
    badge: "Logistica",
    points: ["Origen y destino", "Tipo de articulo", "Costo aproximado"],
    proof: { value: "Seguro", label: "contra perdida o dano" },
    formTitle: "Calculadora aproximada",
    component: ShippingForm,
    modal: { brand: "Envios", title: "Costo aproximado", text: "El costo de envio se calculara con la paqueteria disponible." }
  }
];
</script>
