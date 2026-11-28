import type { MetadataRoute } from 'next'

import { SITE } from '@/constants/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.author,
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#1a1a1a',
    theme_color: '#1a1a1a',
    icons: [
      {
        src: SITE.icon,
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: SITE.icon,
        sizes: '512x512',
        type: 'image/png'
      }
    ]
  }
}
