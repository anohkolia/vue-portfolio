// Logos de marques (simple-icons). Seuls les SVG importés ici sont inclus dans le bundle.
// On n'en garde que le tracé pour les rendre en <svg> inline, colorables via `currentColor`.
import chartdotjs from 'simple-icons/icons/chartdotjs.svg?raw'
import claude from 'simple-icons/icons/claude.svg?raw'
import cloudflareworkers from 'simple-icons/icons/cloudflareworkers.svg?raw'
import css from 'simple-icons/icons/css.svg?raw'
import git from 'simple-icons/icons/git.svg?raw'
import github from 'simple-icons/icons/github.svg?raw'
import githubactions from 'simple-icons/icons/githubactions.svg?raw'
import gitlab from 'simple-icons/icons/gitlab.svg?raw'
import greensock from 'simple-icons/icons/greensock.svg?raw'
import html5 from 'simple-icons/icons/html5.svg?raw'
import javascript from 'simple-icons/icons/javascript.svg?raw'
import laravel from 'simple-icons/icons/laravel.svg?raw'
import mysql from 'simple-icons/icons/mysql.svg?raw'
import npm from 'simple-icons/icons/npm.svg?raw'
import nuxt from 'simple-icons/icons/nuxt.svg?raw'
import openjdk from 'simple-icons/icons/openjdk.svg?raw'
import photopea from 'simple-icons/icons/photopea.svg?raw'
import php from 'simple-icons/icons/php.svg?raw'
import pinia from 'simple-icons/icons/pinia.svg?raw'
import primevue from 'simple-icons/icons/primevue.svg?raw'
import python from 'simple-icons/icons/python.svg?raw'
import sentry from 'simple-icons/icons/sentry.svg?raw'
import stripe from 'simple-icons/icons/stripe.svg?raw'
import tailwindcss from 'simple-icons/icons/tailwindcss.svg?raw'
import trello from 'simple-icons/icons/trello.svg?raw'
import typescript from 'simple-icons/icons/typescript.svg?raw'
import vite from 'simple-icons/icons/vite.svg?raw'
import vitest from 'simple-icons/icons/vitest.svg?raw'
import vuedotjs from 'simple-icons/icons/vuedotjs.svg?raw'

const pathOf = (svg) => svg.match(/<path d="([^"]+)"/)?.[1] ?? ''

export const brandIcons = Object.fromEntries(
  Object.entries({
    chartdotjs,
    claude,
    cloudflareworkers,
    css,
    git,
    github,
    githubactions,
    gitlab,
    greensock,
    html5,
    javascript,
    laravel,
    mysql,
    npm,
    nuxt,
    openjdk,
    photopea,
    php,
    pinia,
    primevue,
    python,
    sentry,
    stripe,
    tailwindcss,
    trello,
    typescript,
    vite,
    vitest,
    vuedotjs,
  }).map(([name, svg]) => [name, pathOf(svg)]),
)
