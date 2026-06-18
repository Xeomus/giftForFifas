<template>
  <section class="contact-section" id="contacto">
    <div class="container">
      <div class="contact-panel">
        <div class="row g-0">
          <div class="col-lg-5">
            <div class="contact-info">
              <span class="label-pill">Contacto</span>
              <h2 class="mt-3 mb-4">Buscamos la pieza perfecta para ti.</h2>
              <p class="mb-4">
                Escribenos si quieres cotizar un jersey firmado, pedir una pieza especial o resolver dudas sobre envios.
              </p>
              <div class="contact-detail mb-3"><strong>Email</strong><span>contacto@giftforfifas.com</span></div>
              <div class="contact-detail mb-3"><strong>WhatsApp</strong><span>+52 55 0000 0000</span></div>
              <div class="contact-detail"><strong>Horario</strong><span>Lunes a viernes, 10:00 - 18:00</span></div>
            </div>
          </div>
          <div class="col-lg-7">
            <form class="contact-form" @submit.prevent>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Nombre</label>
                  <input type="text" class="form-control" placeholder="Tu nombre" />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Email</label>
                  <input type="email" class="form-control" placeholder="tu@email.com" />
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Tema</label>
                <select class="form-select">
                  <option>Quiero cotizar una pieza</option>
                  <option>Duda sobre envios</option>
                  <option>Solicitud para regalo</option>
                  <option>Otro</option>
                </select>
              </div>
              <div class="mb-4">
                <label class="form-label fw-semibold">Mensaje</label>
                <textarea class="form-control" placeholder="Cuentanos que estas buscando"></textarea>
              </div>
              <button type="submit" class="btn btn-accent btn-lg">Enviar mensaje</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
