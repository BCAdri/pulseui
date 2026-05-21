<template>
  <Transition name="alert">
    <div
      v-if="visible"
      :class="['pulse-alert', `pulse-alert--${variant}`]"
      role="alert"
    >
      <span class="pulse-alert__icon" aria-hidden="true">{{ icons[variant] }}</span>
      <div class="pulse-alert__body">
        <p v-if="title" class="pulse-alert__title">{{ title }}</p>
        <p class="pulse-alert__msg"><slot /></p>
      </div>
      <button v-if="dismissable" class="pulse-alert__close" @click="visible = false" aria-label="Dismiss">✕</button>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  variant:    { type: String, default: 'info' }, // info | success | warning | danger
  title:      { type: String, default: '' },
  dismissable:{ type: Boolean, default: false },
})

const icons   = { info: 'ℹ', success: '✓', warning: '⚠', danger: '✕' }
const visible = ref(true)
</script>

<style scoped>
.pulse-alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius);
  border-left: 3px solid currentColor;
  animation: fadeUp 0.25s ease both;
}
.pulse-alert--info    { background: #eff6ff; color: #1d4ed8; }
.pulse-alert--success { background: #f0fdf4; color: #15803d; }
.pulse-alert--warning { background: #fffbeb; color: #b45309; }
.pulse-alert--danger  { background: #fff1f2; color: #be123c; }

.pulse-alert__icon {
  font-size: 15px;
  flex-shrink: 0;
  margin-top: 1px;
}
.pulse-alert__body { flex: 1; min-width: 0; }
.pulse-alert__title {
  font-size: 13px; font-weight: 700;
  margin-bottom: 2px;
}
.pulse-alert__msg { font-size: 13px; opacity: 0.85; line-height: 1.5; }

.pulse-alert__close {
  font-size: 13px;
  opacity: 0.5;
  flex-shrink: 0;
  margin-top: 1px;
  transition: opacity 0.15s;
}
.pulse-alert__close:hover { opacity: 1; }

/* Transition */
.alert-enter-from, .alert-leave-to { opacity: 0; transform: translateY(-6px); }
.alert-enter-active, .alert-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
</style>
