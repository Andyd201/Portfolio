import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { ui } from '../data/content.js'

const REFRESH_MS = 30_000

function formatUptime(seconds, t) {
  const d = Math.floor(seconds / 86400)
  const h = Math.floor((seconds % 86400) / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (d > 0) return `${d} ${t(ui.server.days)} ${h} h`
  if (h > 0) return `${h} h ${m} min`
  return `${m} min`
}

// Live stats from the Raspberry Pi that serves this site.
// Falls back to a static line when the API isn't reachable (e.g. local dev).
export default function ServerStatus() {
  const { t } = useLang()
  const [status, setStatus] = useState(null)

  useEffect(() => {
    let alive = true
    async function load() {
      try {
        const res = await fetch('/api/status')
        if (!res.ok) throw new Error()
        const data = await res.json()
        if (alive) setStatus(data)
      } catch {
        if (alive) setStatus(null)
      }
    }
    load()
    const id = setInterval(load, REFRESH_MS)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])

  if (!status) {
    return (
      <p className="server-status">
        <span className="pi-dot" aria-hidden="true" />
        {t(ui.footerHost)}
      </p>
    )
  }

  const items = [
    status.uptimeSeconds != null && [t(ui.server.uptime), formatUptime(status.uptimeSeconds, t)],
    status.cpuTempC != null && [t(ui.server.temp), `${status.cpuTempC.toFixed(1)} °C`],
    status.load1 != null && [t(ui.server.load), `${status.load1} / ${status.cpus}`],
    status.memoryUsedPct != null && [t(ui.server.memory), `${status.memoryUsedPct} %`],
  ].filter(Boolean)

  return (
    <div className="server-status is-live">
      <p>
        <span className="pi-dot" aria-hidden="true" />
        <strong>{t(ui.server.online)}</strong>
        <span className="server-status__model">{status.model || 'Raspberry Pi'}</span>
        <span className="server-status__sep">·</span>
        <span>{t(ui.footerHost)}</span>
      </p>
      <dl className="server-status__stats">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
