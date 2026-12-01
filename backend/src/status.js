import { readFile } from 'node:fs/promises'
import os from 'node:os'

const CACHE_MS = 10_000

async function readText(path) {
  try {
    return (await readFile(path, 'utf8')).replace(/\0/g, '').trim()
  } catch {
    return null
  }
}

// CPU temperature in °C (Raspberry Pi exposes it in millidegrees).
async function cpuTemp() {
  const raw = await readText('/sys/class/thermal/thermal_zone0/temp')
  const n = Number(raw)
  return raw && Number.isFinite(n) ? Math.round(n / 100) / 10 : null
}

async function boardModel() {
  return (
    (await readText('/proc/device-tree/model')) ??
    (await readText('/sys/firmware/devicetree/base/model'))
  )
}

// Live server stats. /proc and /sys inside a container reflect the host,
// so uptime, load, memory and temperature are the Pi's own values.
export function createStatusReader({ now = () => Date.now() } = {}) {
  let cache = null
  let cachedAt = 0

  return async function readStatus() {
    if (cache && now() - cachedAt < CACHE_MS) return cache

    const total = os.totalmem()
    const free = os.freemem()
    cache = {
      model: await boardModel(),
      uptimeSeconds: Math.round(os.uptime()),
      cpuTempC: await cpuTemp(),
      load1: Math.round(os.loadavg()[0] * 100) / 100,
      cpus: os.cpus().length,
      memoryUsedPct: total ? Math.round(((total - free) / total) * 100) : null,
      arch: os.arch(),
      node: process.version,
      generatedAt: new Date(now()).toISOString(),
    }
    cachedAt = now()
    return cache
  }
}
