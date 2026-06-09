import { collection, config, fields, singleton } from '@keystatic/core';

export default config({
  // ──────────────────────────────────────────────────────────────────────────
  // STORAGE: Git-based CMS via GitHub
  // El flujo editorial es puro Git:
  //   1. Empleado edita en /keystatic → crea rama "draft/mi-articulo"
  //   2. El campo `draft: true` impide que Astro lo genere en build de producción
  //   3. Empleado abre PR en GitHub → revisión y aprobación
  //   4. PR mergeado → CI/CD hace build → página publicada con `draft: false`
  // Sin backend tradicional: GitHub *ES* el backend.
  // ──────────────────────────────────────────────────────────────────────────
  storage: {
    kind: 'github',
    repo: {
      // ⚠️ Reemplaza con owner/repo reales al conectar el CMS
      owner: 'tu-organizacion',
      name:  'paginaPrincipal',
    },
    // Ramas de borrador se crean automáticamente con este prefijo
    branchPrefix: 'draft/',
  },

  // ──────────────────────────────────────────────────────────────────────────
  // SINGLETON — Configuración Global del Sitio
  // Ruta de archivo: src/content/configuracion/index.yaml
  // Leído en build-time por createReader() en Layout.astro
  // ──────────────────────────────────────────────────────────────────────────
  singletons: {
    configuracion: singleton({
      label: 'Configuración Global',
      path:  'src/content/configuracion',
      schema: {
        logo: fields.image({
          label:       'Logo de la empresa',
          description: 'Sube el logo en SVG o PNG. Se almacena en /public/images/',
          directory:   'public/images',
          publicPath:  '/images/',
        }),

        menu: fields.array(
          fields.object({
            nombre: fields.text({
              label: 'Nombre del enlace',
              validation: { isRequired: true },
            }),
            url: fields.text({
              label:       'URL o ancla',
              description: 'Ej: /servicios  o  #contacto',
              validation:  { isRequired: true },
            }),
          }),
          {
            label:     'Menú de navegación',
            itemLabel: (props) => props.fields.nombre.value ?? 'Enlace sin nombre',
          },
        ),

        colorPrincipal: fields.text({
          label:        'Color Principal (Hex)',
          description:  'Ej: #3B82F6 — se inyecta como --color-principal en :root',
          defaultValue: '#3B82F6',
          validation:   { isRequired: true },
        }),

        colorSecundario: fields.text({
          label:        'Color Secundario (Hex)',
          description:  'Ej: #10B981 — se inyecta como --color-secundario en :root',
          defaultValue: '#10B981',
          validation:   { isRequired: true },
        }),
      },
    }),
  },

  // ──────────────────────────────────────────────────────────────────────────
  // COLLECTIONS — Páginas / Artículos
  // Ruta de archivos: src/content/paginas/[slug].mdoc
  // El campo `draft` controla visibilidad en producción (filtrado en getStaticPaths)
  // ──────────────────────────────────────────────────────────────────────────
  collections: {
    paginas: collection({
      label:     'Páginas',
      slugField: 'titulo',
      path:      'src/content/paginas/*',
      format:    { contentField: 'contenido' },
      schema: {
        titulo: fields.slug({
          name: {
            label:       'Título de la página',
            description: 'Define también el slug en la URL.',
          },
        }),

        descripcion: fields.text({
          label:      'Descripción SEO',
          multiline:  true,
          description: 'Meta description para motores de búsqueda (máx. 160 caracteres).',
        }),

        // ── Campo de control editorial ─────────────────────────────────────
        // true  → borrador, excluido del build de producción
        // false → publicado, incluido en el build
        // El PR en GitHub actúa como la "aprobación editorial" que cambia este valor
        draft: fields.checkbox({
          label:        'Borrador (no publicar)',
          description:  'Actívalo para guardar sin publicar. Desactívalo al aprobar el PR.',
          defaultValue: true,
        }),

        // ── Contenido enriquecido con editor WYSIWYG ───────────────────────
        // Se almacena como body del archivo .mdoc (compatible con Markdoc/MDX)
        // Admite imágenes, tablas, listas, vínculos y componentes inline
        contenido: fields.document({
          label:      'Contenido de la página',
          formatting: true,
          dividers:   true,
          links:      true,
          images: {
            directory:  'public/images/contenido',
            publicPath: '/images/contenido/',
          },
        }),
      },
    }),
  },
});
