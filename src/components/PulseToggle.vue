<template>
  <label class="pulse-toggle" :class="{ 'pulse-toggle--disabled': disabled }">
    <input
      type="checkbox"
      class="pulse-toggle__input"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="pulse-toggle__track" aria-hidden="true">
      <span class="pulse-toggle__thumb" />
    </span>
    <span v-if="$slots.default" class="pulse-toggle__label">
      <slot />
    </span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  disabled:   { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.pulse-toggle {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}
.pulse-toggle--disabled { opacity: 0.45; cursor: not-allowed; }

.pulse-toggle__input {
  position: absolute; width: 1px; height: 1px;
  margin: -1px; overflow: hidden; clip: rect(0,0,0,0);
}

.pulse-toggle__track {
  position: relative;
  width: 42px; height: 24px;
  background: var(--line);
  border-radius: 100px;
  transition: background 0.2s ease;
  flex-shrink: 0;
}
.pulse-toggle__thumb {
  position: absolute;
  top: 3px; left: 3px;
  width: 18px; height: 18px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s;
}

.pulse-toggle__input:checked ~ .pulse-toggle__track {
  background: var(--ink);
}
.pulse-toggle__input:checked ~ .pulse-toggle__track .pulse-toggle__thumb {
  transform: translateX(18px);
}
.pulse-toggle__input:focus-visible ~ .pulse-toggle__track {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.pulse-toggle__label { font-size: 14px; font-weight: 500; color: var(--ink-2); }
</style>
