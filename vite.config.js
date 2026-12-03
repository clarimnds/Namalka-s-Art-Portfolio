import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Endereço público do site (sem barra no final). No GitHub Pages ele é
// preenchido automaticamente pelo workflow de deploy; localmente fica vazio.
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '')

export default defineConfig({
  // Caminhos relativos: funciona em usuario.github.io/nome-do-repo/ sem configurar o nome do repositório
  base: './',
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: html => html.replaceAll('__SITE_URL__', SITE_URL),
    },
  ],
})
