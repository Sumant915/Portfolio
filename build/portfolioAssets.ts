import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

export const resumePath = 'resume/Sumantra_Singh_Resume.pdf'
const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const isResumeRequest = /\.pdf(?:[./]|$)|(?:^|\/)resume(?:\/|$)/i

function requestPath(url: string | undefined) {
  try {
    return decodeURIComponent((url ?? '').split('?')[0]).replaceAll('\\', '/')
  } catch {
    return null
  }
}

export function approvedResume(digest: string | undefined, directory = publicDir) {
  const file = join(directory, resumePath)
  if (!digest || !/^[a-f\d]{64}$/i.test(digest) || !existsSync(file)) return null
  const pdf = readFileSync(file)
  if (pdf.subarray(0, 5).toString() !== '%PDF-') return null
  return createHash('sha256').update(pdf).digest('hex') === digest.toLowerCase() ? pdf : null
}

function* publicAssets(directory: string, prefix = ''): Generator<[string, Buffer]> {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || /^resume$/i.test(entry.name)) continue
    const file = join(directory, entry.name)
    const path = `${prefix}${entry.name}`
    if (entry.isDirectory()) yield* publicAssets(file, `${path}/`)
    if (entry.isFile() && !/\.pdf$/i.test(entry.name)) yield [path, readFileSync(file)]
  }
}

export function portfolioAssets(resume: Buffer | null): Plugin {
  return {
    name: 'portfolio-public-assets',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = requestPath(request.url)
        if (pathname === null) {
          response.statusCode = 400
          return response.end()
        }
        if (!isResumeRequest.test(pathname)) return next()
        if (resume && pathname === `/${resumePath}` && (request.method === 'GET' || request.method === 'HEAD')) {
          response.setHeader('Content-Type', 'application/pdf')
          response.setHeader('Content-Length', resume.length)
          return response.end(request.method === 'HEAD' ? undefined : resume)
        }
        response.statusCode = 404
        return response.end()
      })
    },
    configurePreviewServer(server) {
      const { root, base, build } = server.config
      const builtResume = resolve(root, build.outDir, resumePath)
      server.middlewares.use((request, response, next) => {
        const pathname = requestPath(request.url)
        if (pathname === null || !isResumeRequest.test(pathname)) return next()
        const expected = `${base}${resumePath}`
        if (pathname === expected && existsSync(builtResume)) return next()
        response.statusCode = 404
        return response.end()
      })
    },
    generateBundle() {
      for (const [fileName, source] of publicAssets(publicDir)) this.emitFile({ type: 'asset', fileName, source })
      if (resume) this.emitFile({ type: 'asset', fileName: resumePath, source: resume })
    },
  }
}
