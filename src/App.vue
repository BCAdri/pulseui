<template>
  <div class="app">
    <PulseToaster />

    <!-- Nav -->
    <header class="nav">
      <div class="nav__inner">
        <div class="nav__brand">
          <span class="nav__mark">P</span>
          <span class="nav__name">PulseUI</span>
          <span class="nav__tag">v1.0</span>
        </div>
        <nav class="nav__links">
          <a v-for="s in sections" :key="s.id" :href="`#${s.id}`" class="nav__link">{{ s.label }}</a>
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="hero__inner">
        <p class="hero__eyebrow">Vue 3 · CSS Modules · Zero dependencies</p>
        <h1 class="hero__title">
          Components that<br />
          <em>actually feel</em> designed.
        </h1>
        <p class="hero__sub">
          A handcrafted collection of accessible, animated Vue 3 components.
          Copy, adapt, use anywhere.
        </p>
        <div class="hero__cta">
          <PulseButton size="lg" @click="toast.success('Welcome to PulseUI!')">
            Try the demo
          </PulseButton>
          <PulseButton size="lg" variant="ghost">
            <template #icon>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </template>
            View source
          </PulseButton>
        </div>
      </div>
      <div class="hero__grid" aria-hidden="true">
        <span v-for="n in 64" :key="n" class="hero__cell" />
      </div>
    </section>

    <main class="main">

      <!-- ── Buttons ── -->
      <section id="buttons" class="section">
        <div class="section__label">01</div>
        <h2 class="section__title">Buttons</h2>
        <p class="section__desc">Five variants × three sizes. Hover state includes a shine sweep; all states keyboard-accessible.</p>

        <div class="demo-block">
          <h3 class="demo-title">Variants</h3>
          <div class="demo-row wrap">
            <PulseButton variant="primary">Primary</PulseButton>
            <PulseButton variant="secondary">Secondary</PulseButton>
            <PulseButton variant="ghost">Ghost</PulseButton>
            <PulseButton variant="outline">Outline</PulseButton>
            <PulseButton variant="danger">Danger</PulseButton>
          </div>
        </div>

        <div class="demo-block">
          <h3 class="demo-title">Sizes</h3>
          <div class="demo-row wrap" style="align-items: center">
            <PulseButton size="sm">Small</PulseButton>
            <PulseButton size="md">Medium</PulseButton>
            <PulseButton size="lg">Large</PulseButton>
          </div>
        </div>

        <div class="demo-block">
          <h3 class="demo-title">States</h3>
          <div class="demo-row wrap">
            <PulseButton :loading="btnLoading" @click="simulateLoad">
              {{ btnLoading ? 'Loading…' : 'Click to load' }}
            </PulseButton>
            <PulseButton disabled>Disabled</PulseButton>
            <PulseButton variant="secondary" @click="toast.success('Action complete!')">
              Trigger toast
            </PulseButton>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseButton variant="secondary" size="lg" :loading="loading"&gt;
  Save changes
&lt;/PulseButton&gt;</code></pre>
        </div>
      </section>

      <!-- ── Inputs ── -->
      <section id="inputs" class="section">
        <div class="section__label">02</div>
        <h2 class="section__title">Inputs</h2>
        <p class="section__desc">Label, hint, error states and prefix/suffix slots. Fully v-model compatible.</p>

        <div class="demo-block">
          <div class="demo-col">
            <PulseInput id="demo-name" v-model="inputVal" label="Full name" placeholder="Ada Lovelace" hint="As it appears on your ID" />
            <PulseInput id="demo-email" v-model="emailVal" label="Email" type="email" placeholder="ada@example.com">
              <template #prefix>@</template>
            </PulseInput>
            <PulseInput id="demo-err" v-model="errVal" label="Username" placeholder="choose a username" error="Username is already taken" required />
            <PulseInput id="demo-dis" v-model="disabledVal" label="Locked field" disabled />
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseInput
  id="email"
  v-model="email"
  label="Email"
  :error="emailError"
  required
&gt;
  &lt;template #prefix&gt;@&lt;/template&gt;
&lt;/PulseInput&gt;</code></pre>
        </div>
      </section>

      <!-- ── Badges ── -->
      <section id="badges" class="section">
        <div class="section__label">03</div>
        <h2 class="section__title">Badges</h2>
        <p class="section__desc">Status labels with optional dot indicator. Six semantic variants.</p>

        <div class="demo-block">
          <div class="demo-row wrap">
            <PulseBadge variant="neutral">Neutral</PulseBadge>
            <PulseBadge variant="success" dot>Active</PulseBadge>
            <PulseBadge variant="warning" dot>Pending</PulseBadge>
            <PulseBadge variant="danger"  dot>Failed</PulseBadge>
            <PulseBadge variant="info">v2.4.1</PulseBadge>
            <PulseBadge variant="accent">New</PulseBadge>
          </div>
          <div class="demo-row wrap" style="margin-top:12px">
            <PulseBadge variant="success" size="sm" dot>Online</PulseBadge>
            <PulseBadge variant="neutral" size="sm">Draft</PulseBadge>
            <PulseBadge variant="danger"  size="sm">Overdue</PulseBadge>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseBadge variant="success" dot&gt;Active&lt;/PulseBadge&gt;</code></pre>
        </div>
      </section>

      <!-- ── Alerts ── -->
      <section id="alerts" class="section">
        <div class="section__label">04</div>
        <h2 class="section__title">Alerts</h2>
        <p class="section__desc">Inline feedback banners with optional dismiss. Animate in and out via Vue Transition.</p>

        <div class="demo-block">
          <div class="demo-col">
            <PulseAlert variant="info" title="Heads up">
              A new version of the API is available. Check the changelog for details.
            </PulseAlert>
            <PulseAlert variant="success" title="Changes saved" dismissable>
              Your profile has been updated successfully.
            </PulseAlert>
            <PulseAlert variant="warning">
              Your trial expires in 3 days. Upgrade to keep access.
            </PulseAlert>
            <PulseAlert variant="danger" title="Authentication failed" dismissable>
              Invalid credentials. Please check your email and password.
            </PulseAlert>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseAlert variant="success" title="Saved" dismissable&gt;
  Your changes have been applied.
&lt;/PulseAlert&gt;</code></pre>
        </div>
      </section>

      <!-- ── Toasts ── -->
      <section id="toasts" class="section">
        <div class="section__label">05</div>
        <h2 class="section__title">Toasts</h2>
        <p class="section__desc">Programmatic notifications via the <code>useToast</code> composable. Auto-dismiss after 3.5 s.</p>

        <div class="demo-block">
          <div class="demo-row wrap">
            <PulseButton variant="ghost"   @click="toast.info('Here is some information.')">Info</PulseButton>
            <PulseButton variant="ghost"   @click="toast.success('Operation successful!')">Success</PulseButton>
            <PulseButton variant="ghost"   @click="toast.warning('Proceed with caution.')">Warning</PulseButton>
            <PulseButton variant="outline" @click="toast.error('Something went wrong.')">Error</PulseButton>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">js</span>
          <pre><code>import { useToast } from '@/composables/useToast'

const toast = useToast()
toast.success('Profile updated!')
toast.error('Upload failed.', { duration: 5000 })</code></pre>
        </div>
      </section>

      <!-- ── Toggle ── -->
      <section id="toggles" class="section">
        <div class="section__label">06</div>
        <h2 class="section__title">Toggle</h2>
        <p class="section__desc">Animated switch with spring-eased thumb. Fully keyboard and screen-reader accessible.</p>

        <div class="demo-block">
          <div class="demo-col" style="max-width: 300px">
            <PulseToggle v-model="t1">Notifications</PulseToggle>
            <PulseToggle v-model="t2">Dark mode</PulseToggle>
            <PulseToggle v-model="t3" disabled>Auto-update (locked)</PulseToggle>
          </div>
          <p class="demo-note">
            notifications: <strong>{{ t1 }}</strong> · dark mode: <strong>{{ t2 }}</strong>
          </p>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseToggle v-model="darkMode"&gt;Dark mode&lt;/PulseToggle&gt;</code></pre>
        </div>
      </section>

      <!-- ── Modal ── -->
      <section id="modal" class="section">
        <div class="section__label">07</div>
        <h2 class="section__title">Modal</h2>
        <p class="section__desc">Teleports to <code>&lt;body&gt;</code>, traps focus, closes on Escape. Header and footer slots included.</p>

        <div class="demo-block">
          <div class="demo-row">
            <PulseButton @click="modal1 = true">Open modal</PulseButton>
            <PulseButton variant="ghost" @click="modal2 = true">Confirmation dialog</PulseButton>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseModal v-model="open" title="Edit profile"&gt;
  &lt;p&gt;Modal content goes here.&lt;/p&gt;
  &lt;template #footer&gt;
    &lt;PulseButton variant="ghost" @click="open = false"&gt;Cancel&lt;/PulseButton&gt;
    &lt;PulseButton @click="save"&gt;Save&lt;/PulseButton&gt;
  &lt;/template&gt;
&lt;/PulseModal&gt;</code></pre>
        </div>
      </section>

      <!-- ── Cards ── -->
      <section id="cards" class="section">
        <div class="section__label">08</div>
        <h2 class="section__title">Cards</h2>
        <p class="section__desc">Four variants. Header, body and footer slots. Optional hover lift effect.</p>

        <div class="demo-block">
          <div class="cards-grid">
            <PulseCard title="Default card" subtitle="Standard bordered surface" variant="default">
              <p style="font-size:14px;color:var(--ink-2);line-height:1.6">
                The default card uses a clean white background with a 1px border.
                Suitable for most content areas.
              </p>
              <template #footer>
                <PulseBadge variant="neutral" size="sm">Default</PulseBadge>
              </template>
            </PulseCard>

            <PulseCard title="Elevated card" subtitle="Drop shadow, no border" variant="elevated" hoverable>
              <p style="font-size:14px;color:var(--ink-2);line-height:1.6">
                Hover this card to see the lift animation.
                The elevated variant uses a shadow instead of a border.
              </p>
              <template #footer>
                <PulseBadge variant="info" size="sm">Hoverable</PulseBadge>
              </template>
            </PulseCard>

            <PulseCard title="Accent card" subtitle="Tinted accent background" variant="accent">
              <p style="font-size:14px;color:var(--ink-2);line-height:1.6">
                Use the accent variant to draw attention to important content
                or calls to action.
              </p>
              <template #footer>
                <PulseButton size="sm" variant="secondary">Get started</PulseButton>
              </template>
            </PulseCard>
          </div>
        </div>

        <div class="code-block">
          <span class="code-lang">vue</span>
          <pre><code>&lt;PulseCard title="Hello" variant="elevated" hoverable&gt;
  &lt;p&gt;Card body content.&lt;/p&gt;
  &lt;template #footer&gt;
    &lt;PulseButton size="sm"&gt;Action&lt;/PulseButton&gt;
  &lt;/template&gt;
&lt;/PulseCard&gt;</code></pre>
        </div>
      </section>

    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>PulseUI — built with Vue 3 and vanilla CSS · MIT license</p>
    </footer>

    <!-- Modals -->
    <PulseModal v-model="modal1" title="Edit profile">
      <div style="display:flex;flex-direction:column;gap:16px">
        <PulseInput id="m-name" v-model="inputVal" label="Display name" placeholder="Your name" />
        <PulseInput id="m-email" v-model="emailVal" label="Email" type="email" placeholder="you@example.com" />
      </div>
      <template #footer>
        <PulseButton variant="ghost" @click="modal1 = false">Cancel</PulseButton>
        <PulseButton @click="() => { modal1 = false; toast.success('Profile saved!') }">Save changes</PulseButton>
      </template>
    </PulseModal>

    <PulseModal v-model="modal2" title="Delete account" width="400px">
      <PulseAlert variant="danger">
        This action is permanent and cannot be undone.
      </PulseAlert>
      <p style="font-size:14px;color:var(--ink-2);margin-top:14px;line-height:1.6">
        All your data, boards and settings will be deleted immediately.
        Are you sure you want to continue?
      </p>
      <template #footer>
        <PulseButton variant="ghost" @click="modal2 = false">No, keep account</PulseButton>
        <PulseButton variant="secondary" @click="() => { modal2 = false; toast.error('Account deleted.') }">
          Yes, delete
        </PulseButton>
      </template>
    </PulseModal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from './composables/useToast'
import PulseButton  from './components/PulseButton.vue'
import PulseInput   from './components/PulseInput.vue'
import PulseBadge   from './components/PulseBadge.vue'
import PulseAlert   from './components/PulseAlert.vue'
import PulseModal   from './components/PulseModal.vue'
import PulseToggle  from './components/PulseToggle.vue'
import PulseCard    from './components/PulseCard.vue'
import PulseToaster from './components/PulseToaster.vue'

const toast = useToast()

const sections = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'inputs',  label: 'Inputs' },
  { id: 'badges',  label: 'Badges' },
  { id: 'alerts',  label: 'Alerts' },
  { id: 'toasts',  label: 'Toasts' },
  { id: 'toggles', label: 'Toggle' },
  { id: 'modal',   label: 'Modal' },
  { id: 'cards',   label: 'Cards' },
]

// Button demo
const btnLoading = ref(false)
function simulateLoad() {
  btnLoading.value = true
  setTimeout(() => { btnLoading.value = false; toast.success('Done!') }, 1800)
}

// Input demo
const inputVal    = ref('')
const emailVal    = ref('')
const errVal      = ref('adalovelace')
const disabledVal = ref('read-only value')

// Toggle demo
const t1 = ref(true)
const t2 = ref(false)
const t3 = ref(true)

// Modal demo
const modal1 = ref(false)
const modal2 = ref(false)
</script>

<style scoped>
.app { min-height: 100vh; display: flex; flex-direction: column; }

/* Nav */
.nav {
  position: sticky; top: 0; z-index: 100;
  background: rgba(248,245,240,0.92);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(8px);
}
.nav__inner {
  max-width: 1040px; margin: 0 auto; padding: 0 24px;
  height: 54px; display: flex; align-items: center; justify-content: space-between;
}
.nav__brand { display: flex; align-items: center; gap: 10px; }
.nav__mark {
  width: 28px; height: 28px; background: var(--accent); color: #fff;
  border-radius: 6px; display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 15px; font-family: var(--font-serif);
}
.nav__name { font-weight: 700; font-size: 16px; letter-spacing: -0.02em; }
.nav__tag {
  font-size: 11px; font-family: var(--font-mono); color: var(--ink-3);
  background: var(--paper-2); padding: 2px 7px; border-radius: 4px;
}
.nav__links { display: flex; gap: 24px; }
.nav__link {
  font-size: 13px; font-weight: 500; color: var(--ink-2);
  transition: color 0.15s;
}
.nav__link:hover { color: var(--ink); }

/* Hero */
.hero {
  position: relative; overflow: hidden;
  padding: 80px 24px 60px;
  border-bottom: 1px solid var(--line);
}
.hero__inner {
  max-width: 640px; margin: 0 auto; position: relative; z-index: 1;
  animation: fadeUp 0.5s ease both;
}
.hero__eyebrow {
  font-size: 12px; font-family: var(--font-mono);
  color: var(--accent); font-weight: 500;
  letter-spacing: 0.05em; text-transform: uppercase;
  margin-bottom: 16px;
}
.hero__title {
  font-family: var(--font-serif);
  font-size: clamp(38px, 6vw, 60px);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin-bottom: 18px;
}
.hero__title em { color: var(--accent); font-style: italic; }
.hero__sub {
  font-size: 17px; color: var(--ink-2); line-height: 1.6;
  max-width: 480px; margin-bottom: 32px;
}
.hero__cta { display: flex; gap: 12px; flex-wrap: wrap; }

/* Decorative grid background */
.hero__grid {
  position: absolute; inset: 0; z-index: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  opacity: 0.35; pointer-events: none;
}
.hero__cell {
  border: 0.5px solid var(--line);
}

/* Main content */
.main {
  max-width: 1040px; margin: 0 auto; padding: 0 24px 80px;
  width: 100%;
}

/* Section */
.section {
  padding: 64px 0 0;
  border-bottom: 1px solid var(--paper-2);
  padding-bottom: 48px;
}
.section__label {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--ink-3); letter-spacing: 0.1em;
  margin-bottom: 8px;
}
.section__title {
  font-family: var(--font-serif);
  font-size: 32px; letter-spacing: -0.02em;
  color: var(--ink); margin-bottom: 8px;
}
.section__desc { font-size: 15px; color: var(--ink-2); line-height: 1.6; margin-bottom: 28px; max-width: 560px; }

/* Demo blocks */
.demo-block {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-bottom: 16px;
}
.demo-title { font-size: 12px; font-weight: 600; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 16px; }
.demo-row   { display: flex; gap: 12px; }
.demo-row.wrap { flex-wrap: wrap; }
.demo-col   { display: flex; flex-direction: column; gap: 16px; }
.demo-note  { font-size: 13px; color: var(--ink-3); margin-top: 14px; font-family: var(--font-mono); }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

/* Code block */
.code-block {
  position: relative;
  background: var(--ink);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.code-lang {
  position: absolute; top: 12px; right: 14px;
  font-family: var(--font-mono); font-size: 11px;
  color: rgba(255,255,255,0.3); letter-spacing: 0.05em; text-transform: uppercase;
}
.code-block pre {
  padding: 20px 24px;
  overflow-x: auto;
}
.code-block code {
  font-family: var(--font-mono);
  font-size: 13px; line-height: 1.7;
  color: rgba(255,255,255,0.85);
}

/* Footer */
.footer {
  margin-top: auto;
  border-top: 1px solid var(--line);
  padding: 24px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-3);
}
</style>
