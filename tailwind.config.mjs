import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Paleta de marca ───────────────────────────────────────────────────
        // Variables CSS inyectadas desde Layout.astro (editables en el CMS).
        // Uso: bg-principal, text-principal, border-principal, etc.
        // Uso: bg-secundario, text-secundario, border-secundario, etc.
        principal:  'var(--color-principal)',   // #2C569F (Azul corporativo)
        secundario: 'var(--color-secundario)',  // #FFD030 (Amarillo dorado)

        // Tokens estáticos de marca (no cambian desde el CMS)
        marca: {
          azul:     '#2C569F',  // principal
          amarillo: '#FFD030',  // secundario
          blanco:   '#FFFFFF',
          negro:    '#000000',
        },
      },
    },
  },
  plugins: [
    // DaisyUI provee componentes (btn, card, navbar, badge, alert, etc.)
    daisyui,
  ],
  daisyui: {
    themes: ['light', 'dark'],
  },
};
