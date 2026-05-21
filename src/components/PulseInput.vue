<template>
  <div :class="['pulse-input-wrap', { 'pulse-input-wrap--error': error, 'pulse-input-wrap--disabled': disabled }]">
    <label v-if="label" :for="id" class="pulse-input-label">
      {{ label }}
      <span v-if="required" class="pulse-input-required" aria-hidden="true">*</span>
    </label>

    <div class="pulse-input-field">
      <span v-if="$slots.prefix" class="pulse-input-affix pulse-input-affix--pre">
        <slot name="prefix" />
      </span>

      <input
        :id="id"
        v-bind="$attrs"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined"
        :aria-invalid="!!error"
        class="pulse-input-el"
        :class="{ 'has-prefix': $slots.prefix, 'has-suffix': $slots.suffix }"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      />

      <span v-if="$slots.suffix" class="pulse-input-affix pulse-input-affix--post">
        <slot name="suffix" />
      </span>
    </div>

    <p v-if="error" :id="`${id}-error`" class="pulse-input-message pulse-input-message--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="pulse-input-message pulse-input-message--hint">
      {{ hint }}
    </p>
  </div>
</template>

<script setup>
defineOptions({ inheritAttrs: false })

defineProps({
  id:          { type: String, required: true },
  modelValue:  { type: String, default: '' },
  label:       { type: String, default: '' },
  placeholder: { type: String, default: '' },
  type:        { type: String, default: 'text' },
  hint:        { type: String, default: '' },
  error:       { type: String, default: '' },
  disabled:    { type: Boolean, default: false },
  required:    { type: Boolean, default: false },
})

defineEmits(['update:modelValue', 'blur', 'focus'])
</script>

<style scoped>
.pulse-input-wrap { display: flex; flex-direction: column; gap: 6px; }

.pulse-input-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
  letter-spacing: 0.01em;
}
.pulse-input-required { color: var(--accent); margin-left: 2px; }

.pulse-input-field { position: relative; display: flex; align-items: center; }

.pulse-input-el {
  width: 100%;
  background: #fff;
  border: 1.5px solid var(--line);
  border-radius: var(--radius);
  padding: 9px 13px;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.pulse-input-el::placeholder { color: var(--ink-3); }
.pulse-input-el:focus {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(14,14,14,0.08);
}
.pulse-input-el.has-prefix { padding-left: 40px; }
.pulse-input-el.has-suffix { padding-right: 40px; }

.pulse-input-affix {
  position: absolute;
  display: flex; align-items: center; justify-content: center;
  width: 38px; height: 100%;
  color: var(--ink-3);
  pointer-events: none;
  font-size: 14px;
}
.pulse-input-affix--pre  { left: 0; }
.pulse-input-affix--post { right: 0; }

/* Error state */
.pulse-input-wrap--error .pulse-input-el {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-bg);
}

/* Disabled */
.pulse-input-wrap--disabled .pulse-input-el {
  background: var(--paper-2);
  color: var(--ink-3);
  cursor: not-allowed;
}

.pulse-input-message { font-size: 12px; line-height: 1.4; }
.pulse-input-message--error { color: var(--accent); }
.pulse-input-message--hint  { color: var(--ink-3); }
</style>
