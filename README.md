# PulseUI

A handcrafted collection of accessible, animated Vue 3 UI components. No external UI library dependencies — just Vue 3, CSS Modules and a composable for programmatic toasts.

Built as a demonstration of component architecture, CSS animations, accessibility patterns and Vue 3 Composition API.

![PulseUI preview](https://placehold.co/900x480/f8f5f0/d4380d?text=PulseUI+Component+Demo&font=syne)

---

## Components

| Component | Description |
|-----------|-------------|
| `PulseButton` | 5 variants × 3 sizes, loading state, shine sweep animation |
| `PulseInput` | v-model, label, hint/error states, prefix/suffix slots |
| `PulseBadge` | 6 semantic variants, dot indicator, two sizes |
| `PulseAlert` | Inline feedback banners, dismissable via Vue Transition |
| `PulseModal` | Teleported dialog, focus management, Escape key, footer slot |
| `PulseToaster` + `useToast` | Programmatic toast notifications via composable |
| `PulseToggle` | Animated switch, spring-eased thumb, screen-reader accessible |
| `PulseCard` | 4 variants, header/body/footer slots, optional hover lift |

---

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:5174` to see the interactive demo with all components.

---

## Stack

- **Vue 3** (Composition API, `<script setup>`, Teleport, TransitionGroup)
- **Vite 5** for dev server and build
- **CSS custom properties** for theming — no Tailwind, no CSS-in-JS
- **Zero runtime dependencies** beyond Vue itself

---

## Key implementation notes

**Composable-based toasts** — `useToast` is a singleton using Vue `reactive` shared across the app. No global store needed.

**Accessible modals** — `PulseModal` uses `aria-modal`, `aria-labelledby`, Teleport to `<body>` and restores `overflow` on unmount.

**Scoped CSS with custom properties** — each component has its own `<style scoped>` block, but reads from global design tokens via CSS variables.

**Spring animation on toggle** — the thumb uses `cubic-bezier(0.34, 1.56, 0.64, 1)` to overshoot slightly, giving it a physical feel without JavaScript.

---

## License

MIT
