// Compressed geometry is local script data, including under the file:// origin.
const types = {u1:Uint8Array, u2:Uint16Array, u4:Uint32Array, i2:Int16Array, f4:Float32Array}

export async function unpack(encoded) {
  const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const buffer = await new Response(stream).arrayBuffer()
  const size = new DataView(buffer).getUint32(0, true)
  const {arrays, ...meta} = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)))
  for (const [name, [type, offset, count]] of Object.entries(arrays)) {
    meta[name] = new types[type](buffer, 4 + size + offset, count)
  }
  return meta
}

const cache = new Map()
export function loadPack(name) {
  const key = 'paintFigure_' + name
  if (!cache.has(name) && globalThis[key]) {
    // Portable builds carry the compressed packs inline, but still unpack
    // them on first use only.
    cache.set(name,unpack(globalThis[key]))
  }
  if (!cache.has(name)) {
    const script = document.createElement('script')
    script.src = 'assets/figure/' + name + '.js'
    const loaded = new Promise((resolve, reject) => {
      script.onload = () => resolve(unpack(globalThis[key]))
      script.onerror = () => reject(Error('无法读取 ' + script.src))
      document.head.append(script)
    }).catch(error => {
      cache.delete(name)
      throw error
    }).finally(() => {
      script.remove()
      delete globalThis[key]
    })
    cache.set(name, loaded)
  }
  return cache.get(name)
}
