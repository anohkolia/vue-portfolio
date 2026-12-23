// Créations graphiques. Les originaux (jusqu'à 7 Mo chacun) sont redimensionnés et
// convertis en WebP au build par vite-imagetools :
//  - `thumb` : vignette légère pour les albums et la pellicule,
//  - `full`  : version haute définition chargée uniquement dans la visionneuse.
const thumbs = import.meta.glob('../assets/designs/*.png', {
  eager: true,
  import: 'default',
  query: { w: 640, format: 'webp', quality: 72 },
})

const fulls = import.meta.glob('../assets/designs/*.png', {
  eager: true,
  import: 'default',
  query: { w: 1800, format: 'webp', quality: 82 },
})

const image = (file, alt) => {
  const key = `../assets/designs/${file}.png`
  return { id: file, alt, thumb: thumbs[key], full: fulls[key] }
}

const designCopy = {
  fr: {
    categories: {
      logo: 'Logos',
      flyer: 'Flyers',
      etiquette: 'Étiquettes produit',
    },
    logoAlt: [
      'Logo CC',
      'Logo Ivice SARL',
      'Logo EASI',
      'Logo CAB Services',
      "Logo Trésor d'Estrella",
      'Logo Cosméthique',
      'Logo CAB Services — variante',
      'Logo La Tata',
    ],
    flyerAlt: (i) => `Flyer ${i}`,
    labelAlt: (i) => `Étiquette produit ${i}`,
  },
  en: {
    categories: {
      logo: 'Logos',
      flyer: 'Flyers',
      etiquette: 'Product labels',
    },
    logoAlt: [
      'CC logo',
      'Ivice SARL logo',
      'EASI logo',
      'CAB Services logo',
      "Trésor d'Estrella logo",
      'Cosméthique logo',
      'CAB Services logo — variant',
      'La Tata logo',
    ],
    flyerAlt: (i) => `Flyer ${i}`,
    labelAlt: (i) => `Product label ${i}`,
  },
}

const buildDesignCategories = (locale) => {
  const copy = designCopy[locale] ?? designCopy.fr
  return [
    {
      id: 'logo',
      title: copy.categories.logo,
      icon: 'bi bi-pentagon-fill',
      color: '#A78BFA',
      images: copy.logoAlt.map((alt, i) => image(`logo-${i}`, alt)),
    },
    {
      id: 'flyer',
      title: copy.categories.flyer,
      icon: 'bi bi-file-earmark-richtext-fill',
      color: '#4ADE80',
      images: Array.from({ length: 14 }, (_, i) => image(`flyer-${i + 1}`, copy.flyerAlt(i + 1))),
    },
    {
      id: 'etiquette',
      title: copy.categories.etiquette,
      icon: 'bi bi-tag-fill',
      color: '#FBBF24',
      images: Array.from({ length: 2 }, (_, i) => image(`etiquette-${i + 1}`, copy.labelAlt(i + 1))),
    },
  ]
}

export const designsByLocale = {
  fr: buildDesignCategories('fr'),
  en: buildDesignCategories('en'),
}

export const designCount = designsByLocale.fr.reduce((total, category) => total + category.images.length, 0)
