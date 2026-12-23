<script setup>
import CustomCursor from './components/CustomCursor.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteNav from './components/SiteNav.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()
</script>

<template>
  <p class="tw-sr-only" aria-live="polite" aria-atomic="true">{{ t('common.languageChanged') }}</p>
  <SiteNav />
  <div class="site-shell">
    <RouterView />
    <SiteFooter />
  </div>
  <CustomCursor />
</template>

<style scoped>
/* Le contenu se décale de la largeur de la barre latérale (0 sur mobile) */
.site-shell {
  padding-left: var(--sidebar-w);
}
</style>
