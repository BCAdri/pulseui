<template>
  <Teleport to="body">
    <div class="pulse-toaster" aria-live="polite" aria-atomic="false">
      <TransitionGroup name="toast" tag="div" class="pulse-toaster__stack">
        <div
          v-for="t in toasts"
          :key="t.id"
          :class="['pulse-toast', `pulse-toast--${t.variant}`]"
        >
          <span class="pulse-toast__icon" aria-hidden="true">{{ variantIcon[t.variant] }}</span>
          <span class="pulse-toast__msg">{{ t.message }}</span>
          <button class="pulse-toast__close" @click="dismiss(t.id)" aria-label="Dismiss">✕</button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToast } from '../composables/useToast'

const { toasts, dismiss } = useToast()
const variantIcon = { neutral: 'ℹ', success: '✓', warning: '⚠', danger: '!' }
</script>

<style scoped>
.pulse-toaster {
  position: fixed;
  bottom: 24px; right: 24px;
  z-index: 9999;
  pointer-events: none;
}
.pulse-toaster__stack {
  display: flex; flex-direction: column;
  gap: 10px; align-items: flex-end;
}
.pulse-toast {
  pointer-events: all;
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius);
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  font-size: 13px; font-weight: 500;
  max-width: 340px;
  border: 1px solid transparent;
}
.pulse-toast--neutral { background: var(--ink);     color: #fff; }
.pulse-toast--success { background: #f0fdf4; color: #15803d; border-color: #bbf7d0; }
.pulse-toast--warning { background: #fffbeb; color: #b45309; border-color: #fde68a; }
.pulse-toast--danger  { background: #fff1f2; color: #be123c; border-color: #fecdd3; }

.pulse-toast__icon { font-size: 14px; flex-shrink: 0; }
.pulse-toast__msg  { flex: 1; line-height: 1.4; }
.pulse-toast__close {
  font-size: 12px; opacity: 0.5;
  flex-shrink: 0; transition: opacity 0.15s;
}
.pulse-toast__close:hover { opacity: 1; }

/* Transitions */
.toast-enter-from { opacity: 0; transform: translateX(20px); }
.toast-leave-to   { opacity: 0; transform: translateX(20px); }
.toast-enter-active, .toast-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.toast-move { transition: transform 0.2s ease; }
</style>
