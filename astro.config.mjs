// @ts-check
import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import keystatic from '@keystatic/astro';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Astro 5: 'static' es el default y admite rutas SSR individuales (prerender = false).
  // Antes era 'hybrid'; en Astro 5 ambos modos se unificaron en 'static'.
  // El adaptador Node es necesario para las rutas server-rendered de Keystatic Admin.
  output: 'static',

  adapter: node({ mode: 'standalone' }),

  integrations: [
    // React — necesario únicamente para renderizar el Admin UI de Keystatic.
    // Las páginas públicas del sitio siguen siendo Zero-JS (solo Astro).
    react(),

    // applyBaseStyles: false → el propio proyecto controla @tailwind en globals.css
    tailwind({ applyBaseStyles: false }),

    // MDX para contenido enriquecido con componentes Astro inyectables
    mdx(),

    // keystatic() inyecta automáticamente:
    //   GET /keystatic/* → Admin UI (client-side React)
    //   ALL /api/keystatic/* → REST API del CMS
    // Las rutas del admin usan prerender = false (SSR) con el adaptador Node
    keystatic(),
  ],

  // 👇 AQUÍ ESTÁ EL CÓDIGO NUEVO PARA PERMITIR EL TÚNEL DE CLOUDFLARE
  vite: {
    server: {
      allowedHosts: true
    }
  }
});