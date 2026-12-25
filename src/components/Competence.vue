<script setup>
import { computed } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { usePortfolio } from '@/composables/usePortfolio'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const content = usePortfolio()
const skillCategories = computed(() => content.value.skillCategories)
const softSkills = computed(() => content.value.softSkills)
const aiHighlights = computed(() => content.value.aiHighlights)
</script>

<template>
  <section id="skill" class="section" aria-labelledby="skill-title">
    <div class="container-page">
      <SectionHeading
        id="skill-title"
        index="02"
        :eyebrow="t('skills.eyebrow')"
        :title="t('skills.title')"
        :description="t('skills.description')"
      />

      <div class="tw-mt-10 tw-grid tw-gap-4 md:tw-grid-cols-2 lg:tw-gap-5">
        <article
          v-for="(category, index) in skillCategories"
          :key="category.title"
          v-reveal="(index % 2) * 100"
          class="card tw-p-4 xs:tw-p-5 sm:tw-p-6"
        >
          <header class="tw-flex tw-items-center tw-justify-between tw-gap-3">
            <div class="tw-flex tw-items-center tw-gap-3">
              <span class="icon-tile tw-h-10 tw-w-10 tw-text-lg">
                <i :class="category.icon" aria-hidden="true"></i>
              </span>
              <h3 class="tw-text-lg tw-font-semibold">{{ category.title }}</h3>
            </div>
            <span class="tw-text-xs tw-text-slate-500">{{ t('skills.count', { count: category.skills.length }) }}</span>
          </header>

          <ul class="tw-mt-5 tw-grid tw-grid-cols-2 tw-gap-2 sm:tw-gap-2.5">
            <li
              v-for="skill in category.skills"
              :key="skill.name"
              class="skill tw-flex tw-items-center tw-gap-2.5 tw-rounded-xl tw-border tw-border-white/[0.06] tw-bg-white/[0.02] tw-p-2 tw-transition tw-duration-200 sm:tw-gap-3 sm:tw-p-2.5"
              :style="{ '--c': skill.color }"
            >
              <span class="skill-icon tw-inline-flex tw-h-9 tw-w-9 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-lg tw-text-lg sm:tw-h-10 sm:tw-w-10 sm:tw-text-xl">
                <BrandIcon :brand="skill.brand" :icon="skill.icon" />
              </span>
              <span class="tw-min-w-0">
                <span class="tw-block tw-text-[0.8125rem] tw-font-semibold tw-leading-tight tw-text-white sm:tw-text-sm">{{ skill.name }}</span>
                <span class="tw-mt-0.5 tw-block tw-text-xs tw-leading-snug tw-text-slate-400">{{ skill.desc }}</span>
              </span>
            </li>
          </ul>
        </article>
      </div>

      <div
        v-reveal
        class="card tw-mt-4 tw-overflow-hidden tw-p-5 sm:tw-p-6 lg:tw-mt-5"
        aria-labelledby="ai-skills-title"
      >
        <div class="tw-flex tw-flex-col tw-gap-3 sm:tw-flex-row sm:tw-items-center sm:tw-gap-4">
          <span class="icon-tile tw-h-11 tw-w-11 tw-shrink-0 tw-text-xl">
            <i class="bi bi-stars" aria-hidden="true"></i>
          </span>
          <div>
            <h3 id="ai-skills-title" class="tw-text-lg tw-font-semibold">{{ t('skills.aiTitle') }}</h3>
            <p class="tw-mt-1 tw-text-sm tw-leading-relaxed tw-text-slate-400">{{ t('skills.aiDescription') }}</p>
          </div>
        </div>

        <div class="tw-mt-6 tw-grid tw-gap-4 lg:tw-grid-cols-2">
          <article
            v-for="highlight in aiHighlights"
            :key="highlight.id"
            class="ai-highlight tw-rounded-2xl tw-border tw-border-white/[0.06] tw-bg-white/[0.02] tw-p-4 sm:tw-p-5"
            :style="{ '--c': highlight.color }"
          >
            <h4 class="tw-flex tw-items-start tw-gap-3 tw-text-base tw-font-semibold tw-leading-snug">
              <span class="ai-highlight-icon tw-mt-0.5 tw-inline-flex tw-h-8 tw-w-8 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-lg">
                <i :class="highlight.icon" aria-hidden="true"></i>
              </span>
              {{ highlight.title }}
            </h4>
            <ul class="tw-mt-4 tw-space-y-2.5">
              <li
                v-for="point in highlight.points"
                :key="point"
                class="tw-flex tw-gap-2.5 tw-text-sm tw-leading-relaxed tw-text-slate-400"
              >
                <i class="bi bi-check2-circle ai-highlight-check tw-mt-0.5 tw-flex-shrink-0" aria-hidden="true"></i>
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>

      <div
        v-reveal
        class="card tw-mt-4 tw-flex tw-flex-col tw-gap-4 tw-p-4 xs:tw-p-5 sm:tw-flex-row sm:tw-items-center sm:tw-gap-6 sm:tw-p-6 lg:tw-mt-5"
      >
        <h3 class="tw-flex tw-shrink-0 tw-items-center tw-gap-3 tw-text-lg tw-font-semibold">
          <span class="icon-tile tw-h-10 tw-w-10 tw-text-lg">
            <i class="bi bi-person-heart" aria-hidden="true"></i>
          </span>
          {{ t('skills.soft') }}
        </h3>
        <ul class="tw-flex tw-flex-wrap tw-gap-2">
          <li v-for="skill in softSkills" :key="skill.name" class="chip tw-py-1.5 tw-text-sm">
            <i :class="skill.icon" class="tw-text-emerald-300" aria-hidden="true"></i>
            {{ skill.name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-icon {
  color: var(--c);
  background-color: color-mix(in srgb, var(--c) 12%, transparent);
}

.ai-highlight-icon {
  color: var(--c);
  background-color: color-mix(in srgb, var(--c) 14%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 28%, transparent);
}

.ai-highlight-check {
  color: var(--c);
}

@media (hover: hover) {
  .skill:hover {
    border-color: color-mix(in srgb, var(--c) 45%, transparent);
    background-color: color-mix(in srgb, var(--c) 7%, transparent);
  }
}
</style>
