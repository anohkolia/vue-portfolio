<script setup>
import { useI18n } from '@/i18n'

const { t } = useI18n()
</script>

<template>
  <main id="contenu" tabindex="-1" class="tw-flex tw-min-h-[100svh] tw-items-center tw-justify-center tw-px-4 tw-pb-16 tw-pt-32 tw-outline-none lg:tw-pt-16">
    <section class="card tw-w-full tw-max-w-xl tw-p-8 tw-text-center sm:tw-p-10">
      <p class="eyebrow tw-text-rose-300">{{ t('notFound.eyebrow') }}</p>
      <h1 class="tw-mt-4 tw-font-display tw-text-7xl tw-font-bold sm:tw-text-8xl">
        <span class="text-gradient">404</span>
      </h1>
      <p class="tw-mt-4 tw-text-lg tw-text-white">{{ t('notFound.title') }}</p>
      <p class="tw-mt-2 tw-text-slate-400">{{ t('notFound.description') }}</p>
      <RouterLink to="/" class="btn btn-primary tw-mt-8">
        <i class="bi bi-arrow-left" aria-hidden="true"></i>
        {{ t('notFound.backHome') }}
      </RouterLink>
    </section>
  </main>
</template>
