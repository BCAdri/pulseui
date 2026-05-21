import { reactive } from 'vue'

const toasts = reactive([])
let nextId = 1

function show(message, options = {}) {
  const id = nextId++
  const toast = {
    id,
    message,
    variant: options.variant || 'neutral',  // neutral | success | warning | danger
    duration: options.duration ?? 3500,
  }
  toasts.push(toast)
  if (toast.duration > 0) {
    setTimeout(() => dismiss(id), toast.duration)
  }
  return id
}

function dismiss(id) {
  const idx = toasts.findIndex(t => t.id === id)
  if (idx !== -1) toasts.splice(idx, 1)
}

export function useToast() {
  return {
    toasts,
    show,
    dismiss,
    success: (msg, opts) => show(msg, { variant: 'success', ...opts }),
    error:   (msg, opts) => show(msg, { variant: 'danger',  ...opts }),
    warning: (msg, opts) => show(msg, { variant: 'warning', ...opts }),
    info:    (msg, opts) => show(msg, { variant: 'neutral', ...opts }),
  }
}
