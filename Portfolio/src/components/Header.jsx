import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { ui } from '../data/content.js'

const sections = ['collection', 'journey', 'skills', 'about', 'contact']

export default function Header() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__row">
        <Link to="/" className="logo" onClick={() => setOpen(false)} aria-label="Andy Douangpanya">
          <span className="logo__card">AD</span>
          <span className="logo__name">Andy Douangpanya</span>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Navigation">
          {sections.map((id) => (
            <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>
              {t(ui.nav[id])}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <button type="button" className="lang-btn" onClick={toggle} aria-label={t(ui.langSwitchLabel)}>
            {t(ui.langSwitch)}
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
