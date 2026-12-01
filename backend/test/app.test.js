import request from 'supertest'
import { describe, expect, it, vi } from 'vitest'
import { createApp } from '../src/app.js'
import { createStatusReader } from '../src/status.js'

const silent = { error: () => {} }

describe('API', () => {
  it('GET /api/health returns ok', async () => {
    const app = createApp({ readStatus: vi.fn(), logger: silent })
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ status: 'ok' })
  })

  it('GET /api/status returns the server stats with a short cache', async () => {
    const readStatus = vi.fn(async () => ({ uptimeSeconds: 42, cpuTempC: 48.2 }))
    const app = createApp({ readStatus, logger: silent })
    const res = await request(app).get('/api/status')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ uptimeSeconds: 42, cpuTempC: 48.2 })
    expect(res.headers['cache-control']).toContain('max-age=10')
  })

  it('GET /api/status answers 500 if reading stats fails', async () => {
    const readStatus = vi.fn(async () => {
      throw new Error('boom')
    })
    const app = createApp({ readStatus, logger: silent })
    const res = await request(app).get('/api/status')
    expect(res.status).toBe(500)
  })

  it('unknown /api routes return 404 JSON', async () => {
    const app = createApp({ readStatus: vi.fn(), logger: silent })
    const res = await request(app).get('/api/nope')
    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: 'not_found' })
  })
})

describe('createStatusReader', () => {
  it('returns stats with the expected shape', async () => {
    const s = await createStatusReader()()
    expect(s.uptimeSeconds).toBeGreaterThan(0)
    expect(s.cpus).toBeGreaterThan(0)
    expect(s.memoryUsedPct).toBeGreaterThanOrEqual(0)
    expect(s).toHaveProperty('cpuTempC') // null off a Pi
  })

  it('caches results for 10 seconds', async () => {
    let t = 0
    const read = createStatusReader({ now: () => t })
    const a = await read()
    t = 5_000
    expect(await read()).toBe(a)
    t = 11_000
    expect(await read()).not.toBe(a)
  })
})
