<script setup>
import { computed } from 'vue'
import { LOCALE_OPTIONS, useI18n } from '@/i18n'

// Bouton de bascule FR ↔ EN : affiche la langue vers laquelle on va basculer.
defineProps({
  block: { type: Boolean, default: false },
})

const { locale, t, toggleLocale } = useI18n()

const nextLocale = computed(() => (locale.value === 'fr' ? 'en' : 'fr'))
const nextOption = computed(() => LOCALE_OPTIONS[nextLocale.value])
const nextLabel = computed(() =>
  nextLocale.value === 'en' ? t('nav.switchToEnglish') : t('nav.switchToFrench'),
)
</script>

<template>
  <button
    type="button"
    class="lang-toggle"
    :class="{ 'tw-w-full': block }"
    :aria-label="nextLabel"
    :title="nextLabel"
    @click="toggleLocale"
  >
    <i class="bi bi-translate tw-text-base" aria-hidden="true"></i>
    <span class="lang-code" :lang="nextLocale" aria-hidden="true">{{ nextOption.short }}</span>
    <span class="lang-name" :lang="nextLocale" aria-hidden="true">{{ nextOption.name }}</span>
  </button>
</template>

<style scoped>
.lang-toggle {
  display: inline-flex;
  min-height: 2.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 0.4375rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  padding: 0.5rem 0.875rem;
  font-family: theme('fontFamily.display');
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #e2e8f0;
  transition: color 200ms ease, background-color 200ms ease, border-color 200ms ease;
}

.lang-name {
  display: none;
  letter-spacing: 0;
}

@media (hover: hover) {
  .lang-toggle:hover {
    border-color: rgba(110, 231, 183, 0.4);
    background: rgba(52, 211, 153, 0.1);
    color: #fff;
  }
}

/* Barre latérale complète et tiroir mobile : le nom de la langue en toutes lettres */
@container sidenav (min-width: 14rem) {
  .lang-code {
    display: none;
  }

  .lang-name {
    display: inline;
    font-family: theme('fontFamily.sans');
    font-size: 0.8125rem;
    font-weight: 600;
  }
}
</style>
