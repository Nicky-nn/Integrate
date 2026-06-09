// ─── src/content.config.ts ──────────────────────────────────────────────────
//
// Astro 5 Content Layer API — define el esquema de las colecciones.
// Keystatic ESCRIBE los archivos; Astro los LEE aquí en build-time.
// Son complementarios, no alternativos.
//
// El campo `draft` es la llave del flujo Git-as-backend:
//   true  → borrador → excluido del build de producción (filtrado en [slug].astro)
//   false → publicado → incluido en el output estático
// ────────────────────────────────────────────────────────────────────────────

import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const paginas = defineCollection({
  // glob loader escanea archivos .mdoc (Keystatic) y .mdx en la carpeta
  loader: glob({
    pattern: '**/*.{md,mdx,mdoc}',
    base:    './src/content/paginas',
  }),

  schema: z.object({
    // Título de la página — también es la base del slug (manejado por Keystatic slugField)
    titulo: z.string(),

    // Meta description opcional para SEO
    descripcion: z.string().optional(),

    // ── Control de visibilidad en producción ──────────────────────────────
    // El flujo de aprobación es 100% Git:
    //   1. Keystatic crea rama "draft/nombre-pagina" con draft: true
    //   2. Empleado abre PR → revisor lo aprueba → cambia a draft: false
    //   3. Merge a main → CI/CD hace `astro build` → página aparece en producción
    draft: z.boolean().default(true),
  }),
});

export const collections = { paginas };
