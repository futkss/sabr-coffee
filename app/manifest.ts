// app/manifest.ts
import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SABR - قهوة صبر الجبلية',
    short_name: 'SABR',
    description: 'تجربة قهوة مختصة أصيلة من جبل صبر - تعز',
    start_url: '/',
    display: 'standalone', // هذا يجعل المتصفح يختفي ويصبح كتطبيق
    background_color: '#FCF8F3', // لون خلفية براند صبر
    theme_color: '#C58C3E',      // لون شريط الحالة (الذهب)
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}