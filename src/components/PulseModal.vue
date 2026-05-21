<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="pulse-modal-overlay" @mousedown.self="handleBackdrop">
        <div
          class="pulse-modal"
          :style="{ maxWidth: width }"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          @keydown.esc="handleEsc"
          ref="dialogEl"
        >
          <div class="pulse-modal-header">
            <h2 :id="titleId" class="pulse-modal-title">{{ title }}</h2>
            <button class="pulse-modal-close" @click="$emit('update:modelValue', false)" aria-label="Close dialog">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="pulse-modal-body">
            <slot />
          </div>

          <div v-if="$slots.footer" class="pulse-modal-footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title:      { type: String, required: true },
  width:      { type: String, default: '480px' },
  closeOnBackdrop: { type: Boolean, default: true },
})

const emit     = defineEmits(['update:modelValue'])
const dialogEl = ref(null)
const titleId  = `pulse-modal-title-${Math.random().toString(36).slice(2, 7)}`

watch(() => props.modelValue, async (open) => {
  if (open) {
    document.body.style.overflow = 'hidden'
    await nextTick()
    dialogEl.value?.focus()
  } else {
    document.body.style.overflow = ''
  }
})

function handleBackdrop() {
  if (props.closeOnBackdrop) emit('update:modelValue', false)
}
function handleEsc() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.pulse-modal-overlay {
  position: fixed; inset: 0; z-index: 500;
  background: rgba(14,14,14,0.45);
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
  backdrop-filter: blur(3px);
}
.pulse-modal {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: 100%;
  outline: none;
  overflow: hidden;
}
.pulse-modal-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px 0;
}
.pulse-modal-title {
  font-family: var(--font-serif);
  font-size: 22px;
  color: var(--ink);
  letter-spacing: -0.02em;
}
.pulse-modal-close {
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 6px;
  color: var(--ink-3);
  transition: background 0.15s, color 0.15s;
}
.pulse-modal-close:hover { background: var(--paper-2); color: var(--ink); }
.pulse-modal-body { padding: 16px 24px 20px; font-size: 14px; line-height: 1.6; color: var(--ink-2); }
.pulse-modal-footer {
  padding: 14px 24px;
  border-top: 1px solid var(--line);
  display: flex; gap: 10px; justify-content: flex-end;
}

/* Transition */
.modal-enter-from .pulse-modal, .modal-leave-to .pulse-modal {
  opacity: 0; transform: scale(0.96) translateY(10px);
}
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-active .pulse-modal, .modal-leave-active .pulse-modal {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
</style>
