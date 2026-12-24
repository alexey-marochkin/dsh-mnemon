import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

describe('fork Loader bridge for client-modules', () => {
  it('anchors the Host entry on a package-relative bridge whose nearest manifest is dsh-mnemon', async () => {
    const patch = readFileSync(join(root, 'cordis.patch.yml'), 'utf8')
    expect(patch).toContain("name: './bridge/index.mjs'")
    expect(patch).not.toContain("name: './node_modules/")

    const bridgeManifest = JSON.parse(readFileSync(join(root, 'bridge/package.json'), 'utf8'))
    expect(bridgeManifest.name).toBe('dsh-mnemon')
    expect(bridgeManifest.dsh.client.platform).toBe('web')
    expect(typeof bridgeManifest.exports['./client']).toBe('string')
    const clientPath = resolve(join(root, 'bridge'), bridgeManifest.exports['./client'])
    expect(clientPath).toBe(join(root, 'lib', 'client.js'))
    expect(existsSync(clientPath)).toBe(true)
    expect(clientPath.startsWith(join(root, 'bridge'))).toBe(false)

    // dsh-app-boot anchorInsertedPluginNames resolves './...' against dirname(bundle cordis.patch.yml),
    // producing a file:// URL. Simulate both the anchor and client-modules locatePkgJson/nearestPackage on it.
    const patchFileUrl = pathToFileURL(join(root, 'cordis.patch.yml')).href
    const anchoredHref = new URL('./bridge/index.mjs', patchFileUrl).href
    const anchoredPath = fileURLToPath(anchoredHref)
    expect(existsSync(anchoredPath)).toBe(true)
    expect(anchoredPath).toBe(join(root, 'bridge', 'index.mjs'))

    // nearestPackage(moduleUrl, undefined): walk up from dirname(file) until a package.json with string name.
    let dir = dirname(anchoredPath)
    let found = null
    for (;;) {
      const manifestFile = join(dir, 'package.json')
      if (existsSync(manifestFile)) {
        const pkg = JSON.parse(readFileSync(manifestFile, 'utf8'))
        if (typeof pkg.name === 'string') { found = { pkg, dir }; break }
      }
      const parent = dirname(dir)
      if (parent === dir) break
      dir = parent
    }
    expect(found?.pkg.name).toBe('dsh-mnemon')
    expect(found?.dir).toBe(join(root, 'bridge'))
    const nearestClient = resolve(found.dir, found.pkg.exports['./client'])
    expect(existsSync(nearestClient)).toBe(true)
    expect(nearestClient).toBe(join(root, 'lib', 'client.js'))

    // The bridge re-exports the fork host apply with Config and provide metadata.
    const bridgeModule = await import(pathToFileURL(join(root, 'bridge/index.mjs')).href)
    expect(typeof bridgeModule.apply).toBe('function')
    expect(bridgeModule.provide).toEqual(['mnemonMemory'])
  })

  it('builds a self-contained client bundle registered as dsh-mnemon with no dsh-mnemon/client external', () => {
    const bundle = readFileSync(join(root, 'lib/client.js'), 'utf8')
    expect(/__ModuleLoader__\.load\(\{\s*id:\s*[`"']([^`"']+)[`"']/.exec(bundle.slice(0, 600))?.[1]).toBe('dsh-mnemon')
    expect(bundle.includes('("dsh-mnemon/client")')).toBe(false)
    expect(bundle.includes("('dsh-mnemon/client')")).toBe(false)
    // All UI exports used by official Source clients via require("dsh-mnemon/client") must exist in the bundle factory.
    const requireList = [...bundle.slice(0, 3000).matchAll(/\((?:"|')([^"')]+)(?:"|')\)/g)].map(m => m[1])
    expect(requireList.filter(specifier => specifier.startsWith('dsh-mnemon'))).toEqual([])
  })
})
