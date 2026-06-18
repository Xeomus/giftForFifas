<template>
  <Teleport to="body">
    <div v-if="open" class="modal-layer" role="dialog" aria-modal="true" @click.self="$emit('close')">
      <section class="store-modal custom-modal" :class="{ 'simple-modal': simple }">
        <div class="modal-header">
          <div>
            <div v-if="kicker" class="modal-brand">{{ kicker }}</div>
            <h5 class="modal-title">{{ title }}</h5>
          </div>
          <button class="btn-close-custom" type="button" aria-label="Cerrar" @click="$emit('close')">x</button>
        </div>

        <slot />

        <div v-if="$slots.footer" class="modal-footer">
          <slot name="footer" />
        </div>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  open: Boolean,
  simple: Boolean,
  kicker: { type: String, default: "" },
  title: { type: String, required: true }
});

defineEmits(["close"]);
</script>
