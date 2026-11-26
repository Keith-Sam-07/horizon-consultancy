import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserOrOrganizationSite = repository?.endsWith('.github.io')
const base =
  process.env.GITHUB_ACTIONS === 'true' && repository && !isUserOrOrganizationSite
    ? `/${repository}/`
    : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
