import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import TradingCard from './TradingCard.jsx'

export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero container">
      <div className="hero__copy">
        <p className="badge-available">
          <span className="pulse" aria-hidden="true" />
          {t(profile.availability)}
        </p>
        <h1 className="hero__title">
          {profile.name}
          <span className="hero__role">{t(profile.role)}</span>
        </h1>
        <p className="hero__pitch">{t(profile.pitch)}</p>
        <div className="hero__ctas">
          <Link to="/#collection" className="btn btn--gold">
            {t(ui.heroCtaProjects)}
          </Link>
          <a href={profile.cv} className="btn btn--ghost" download>
            {t(ui.heroCtaCv)}
          </a>
        </div>
      </div>

      <div className="hero__card">
        <TradingCard typeKey="gold" holo className="tcg--player">
          <header className="tcg__head">
            <h2 className="tcg__name">{profile.name}</h2>
            <span className="tcg__type">{t(ui.playerCard)}</span>
          </header>
          <div className="tcg__art tcg__art--player">
            <img className="tcg__photo" src={profile.photo} alt={profile.name} width="640" height="640" />
          </div>
          <dl className="tcg__stats">
            {profile.stats.map((s) => (
              <div key={t(s.label)}>
                <dt>{t(s.label)}</dt>
                <dd>{t(s.value)}</dd>
              </div>
            ))}
          </dl>
          <footer className="tcg__foot">
            <span>AD-26 · 000</span>
            <span className="tcg__rarity">★ Promo</span>
          </footer>
        </TradingCard>
      </div>
    </section>
  )
}
