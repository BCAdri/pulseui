<template>
  <span :class="['pulse-badge', `pulse-badge--${variant}`, `pulse-badge--${size}`, { 'pulse-badge--dot': dot }]">
    <span v-if="dot" class="pulse-badge__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'neutral' }, // neutral | success | warning | danger | info | accent
  size:    { type: String, default: 'md' },       // sm | md
  dot:     { type: Boolean, default: false },
})
</script>

<style scoped>
.pulse-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-sans);
  font-weight: 600;
  border-radius: 100px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.pulse-badge--sm { font-size: 11px; padding: 2px 8px; }
.pulse-badge--md { font-size: 12px; padding: 3px 10px; }

/* Variants */
.pulse-badge--neutral { background: var(--paper-2); color: var(--ink-2); }
.pulse-badge--success { background: #d1fae5; color: #065f46; }
.pulse-badge--warning { background: #fef3c7; color: #92400e; }
.pulse-badge--danger  { background: #fee2e2; color: #991b1b; }
.pulse-badge--info    { background: #dbeafe; color: #1e40af; }
.pulse-badge--accent  { background: var(--accent-bg); color: var(--accent); }

/* Dot */
.pulse-badge__dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}
</style>
