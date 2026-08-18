import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return { name: 'Horóscopo Diario', short_name: 'Horóscopo', description: 'Descubre lo que los astros tienen preparado para ti — horóscopo diario, semanal y mensual gratis.', start_url: '/es', display: 'standalone', background_color: '#ffffff', theme_color: '#8b5cf6', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] };
}
