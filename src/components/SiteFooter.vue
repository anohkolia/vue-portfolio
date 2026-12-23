<script setup>
import { computed } from 'vue'
import { usePortfolio } from '@/composables/usePortfolio'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const content = usePortfolio()
const profile = computed(() => content.value.profile)
const socials = computed(() => content.value.socials)
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer tw-border-t tw-border-white/[0.06]">
    <div class="container-page tw-flex tw-flex-col tw-items-center tw-gap-5 tw-py-8 tw-text-center sm:tw-flex-row sm:tw-justify-between sm:tw-text-left">
      <div>
        <p class="tw-font-display tw-text-sm tw-font-semibold tw-text-white">
          {{ profile.firstName }} {{ profile.lastName }}
        </p>
        <p class="tw-mt-1 tw-text-xs tw-text-slate-500">
          © {{ year }} · {{ t('footer.builtWith') }}
        </p>
      </div>

      <ul class="tw-flex tw-items-center tw-gap-2" :aria-label="t('nav.socialsLabel')">
        <li v-for="social in socials" :key="social.name">
          <a
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-btn tw-h-10 tw-w-10"
            :aria-label="`${social.name} (${t('common.newTab')})`"
          >
            <i :class="social.icon" aria-hidden="true"></i>
          </a>
        </li>
        <li>
          <a :href="`mailto:${profile.email}`" class="icon-btn tw-h-10 tw-w-10" :aria-label="t('footer.emailAria')">
            <i class="bi bi-envelope" aria-hidden="true"></i>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
</style>
