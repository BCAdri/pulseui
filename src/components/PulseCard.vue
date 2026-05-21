<template>
  <div :class="['pulse-card', `pulse-card--${variant}`, { 'pulse-card--hoverable': hoverable }]">
    <div v-if="$slots.header || title" class="pulse-card__header">
      <slot name="header">
        <h3 class="pulse-card__title">{{ title }}</h3>
        <p v-if="subtitle" class="pulse-card__subtitle">{{ subtitle }}</p>
      </slot>
    </div>
    <div class="pulse-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="pulse-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title:     { type: String, default: '' },
  subtitle:  { type: String, default: '' },
  variant:   { type: String, default: 'default' }, // default | outlined | elevated | accent
  hoverable: { type: Boolean, default: false },
})
</script>

<style scoped>
.pulse-card {
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.pulse-card--default  { background: #fff; border: 1px solid var(--line); }
.pulse-card--outlined { background: transparent; border: 1.5px solid var(--line); }
.pulse-card--elevated { background: #fff; box-shadow: var(--shadow); border: 1px solid var(--paper-3); }
.pulse-card--accent   { background: var(--accent-bg); border: 1.5px solid #f5c1b2; }

.pulse-card--hoverable:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.pulse-card__header {
  padding: 18px 20px 0;
  border-bottom: 1px solid var(--paper-2);
  padding-bottom: 14px;
  margin-bottom: 0;
}
.pulse-card__title {
  font-family: var(--font-serif);
  font-size: 18px;
  color: var(--ink);
  letter-spacing: -0.01em;
}
.pulse-card__subtitle {
  font-size: 13px;
  color: var(--ink-3);
  margin-top: 3px;
}
.pulse-card__body { padding: 20px; }
.pulse-card__footer {
  padding: 14px 20px;
  border-top: 1px solid var(--paper-2);
  display: flex; gap: 8px; align-items: center;
}
</style>
