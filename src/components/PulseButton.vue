<template>
  <button
    :class="['pulse-btn', `pulse-btn--${variant}`, `pulse-btn--${size}`, { 'pulse-btn--loading': loading, 'pulse-btn--icon-only': iconOnly }]"
    :disabled="disabled || loading"
    v-bind="$attrs"
  >
    <span v-if="loading" class="pulse-btn__spinner" aria-hidden="true" />
    <span v-if="$slots.icon && !loading" class="pulse-btn__icon">
      <slot name="icon" />
    </span>
    <span v-if="!iconOnly" class="pulse-btn__label">
      <slot />
    </span>
    <span class="pulse-btn__shine" aria-hidden="true" />
  </button>
</template>

<script setup>
defineOptions({ inheritAttrs: false })

defineProps({
  variant:  { type: String, default: 'primary' }, // primary | secondary | ghost | danger | outline
  size:     { type: String, default: 'md' },       // sm | md | lg
  loading:  { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  iconOnly: { type: Boolean, default: false },
})
</script>

<style scoped>
.pulse-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-sans);
  font-weight: 600;
  letter-spacing: -0.01em;
  border-radius: var(--radius);
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
  white-space: nowrap;
  outline-offset: 3px;
}

/* Sizes */
.pulse-btn--sm  { font-size: 12px; padding: 6px 14px;  height: 32px; }
.pulse-btn--md  { font-size: 14px; padding: 8px 20px;  height: 40px; }
.pulse-btn--lg  { font-size: 16px; padding: 11px 28px; height: 50px; }
.pulse-btn--icon-only.pulse-btn--sm  { padding: 0; width: 32px; }
.pulse-btn--icon-only.pulse-btn--md  { padding: 0; width: 40px; }
.pulse-btn--icon-only.pulse-btn--lg  { padding: 0; width: 50px; }

/* Variants */
.pulse-btn--primary {
  background: var(--ink);
  color: var(--paper);
  border: 1.5px solid var(--ink);
}
.pulse-btn--secondary {
  background: var(--accent);
  color: #fff;
  border: 1.5px solid var(--accent);
}
.pulse-btn--ghost {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--line);
}
.pulse-btn--outline {
  background: transparent;
  color: var(--accent);
  border: 1.5px solid var(--accent);
}
.pulse-btn--danger {
  background: #fff0ee;
  color: var(--accent);
  border: 1.5px solid #fac7bc;
}

/* Hover / active */
.pulse-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--shadow); }
.pulse-btn:active:not(:disabled) { transform: translateY(0); box-shadow: none; }
.pulse-btn--primary:hover:not(:disabled)   { background: #2a2a2a; }
.pulse-btn--secondary:hover:not(:disabled) { background: var(--accent-2); border-color: var(--accent-2); }
.pulse-btn--ghost:hover:not(:disabled)     { background: var(--paper-2); }
.pulse-btn--outline:hover:not(:disabled)   { background: var(--accent-bg); }
.pulse-btn--danger:hover:not(:disabled)    { background: #ffe5e0; }

/* Disabled */
.pulse-btn:disabled { opacity: 0.45; cursor: not-allowed; }

/* Shine sweep on hover */
.pulse-btn__shine {
  position: absolute;
  top: 0; left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
  transition: left 0.4s ease;
  pointer-events: none;
}
.pulse-btn:hover:not(:disabled) .pulse-btn__shine { left: 150%; }

/* Spinner */
.pulse-btn__spinner {
  width: 14px; height: 14px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }

.pulse-btn__icon { display: flex; align-items: center; flex-shrink: 0; }
.pulse-btn__label { line-height: 1; }
</style>
