import { existsSync, readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { portfolioSeo, readSiteUrl } from './build/portfolioSeo.ts'
import { approvedResume, portfolioAssets, resumePath } from './build/portfolioAssets.ts'
import { identity } from './src/data/identity.ts'

function findPublicAsset(folder: string, supported: RegExp, preferred: RegExp) {
  const directory = new URL(`./public/${folder}/`, import.meta.url)
  if (!existsSync(directory)) return null

  const candidates = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && supported.test(entry.name))
    .map((entry) => entry.name)
  const preferredFiles = candidates.filter((name) => preferred.test(name))
  const matches = preferredFiles.length ? preferredFiles : candidates

  return matches.length === 1 ? `${folder}/${encodeURIComponent(matches[0])}` : null
}

export default defineConfig(({ mode, command, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), 'PORTFOLIO_')
  const site = command === 'build' || isPreview ? readSiteUrl(env.PORTFOLIO_SITE_URL) : null
  const email = (env.PORTFOLIO_CONTACT_EMAIL ?? identity.email).trim()
  const resume = approvedResume(env.PORTFOLIO_PUBLIC_RESUME_SHA256)
  if (email && !/^[a-z\d._%+-]+@[a-z\d.-]+\.[a-z]{2,}$/i.test(email)) {
    throw new Error('PORTFOLIO_CONTACT_EMAIL must be a valid public contact email.')
  }

  return {
    base: site?.pathname ?? '/',
    devtools: false,
    plugins: [portfolioAssets(resume), react(), tailwindcss(), portfolioSeo(site)],
    build: { copyPublicDir: false },
    define: {
      __PORTFOLIO_EMAIL__: JSON.stringify(email || null),
      __PORTFOLIO_PORTRAIT__: JSON.stringify(
        findPublicAsset('images', /\.(avif|jpe?g|png|webp)$/i, /^profile\./i),
      ),
      __PORTFOLIO_RESUME__: JSON.stringify(resume ? resumePath : null),
    },
  }
})
