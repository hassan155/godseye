import { describe, expect, it } from 'vitest'
import { cameraMarkerDataUri } from './markers'

describe('camera markers', () => {
  it('creates an encoded self-contained SVG with distinct selected styling', () => {
    const normal = cameraMarkerDataUri()
    const selected = cameraMarkerDataUri(true)
    expect(normal).toMatch(/^data:image\/svg\x2bxml,/)
    expect(normal).not.toBe(selected)
    expect(decodeURIComponent(normal)).toContain('<svg')
    expect(normal).not.toContain('<script')
  })
})
