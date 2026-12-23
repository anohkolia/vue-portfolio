import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { portfolioByLocale } from '@/data/portfolio'

/**
 * Contenu du portfolio dans la langue active.
 * À utiliser comme `const content = usePortfolio()` puis `content.value.profile`
 * en script, ou `content.profile` dans le template.
 */
export const usePortfolio = () => {
  const { locale } = useI18n()
  return computed(() => portfolioByLocale[locale.value] ?? portfolioByLocale.fr)
}
