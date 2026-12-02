import { profile } from '~/content/site'
import { createPageSeo, SEARCH_ROUTES, serializeStructuredData } from '~/utils/seo'

export function usePageSeo(route: keyof typeof SEARCH_ROUTES) {
  const { canonical, meta, structuredData } = createPageSeo({
    profile,
    requestUrl: import.meta.dev ? useRequestURL().origin : undefined,
    siteUrl: useRuntimeConfig().public.siteUrl,
    route: SEARCH_ROUTES[route],
  })

  useSeoMeta(meta)
  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: [{
      type: 'application/ld+json',
      innerHTML: serializeStructuredData(structuredData),
    }],
  })
}
