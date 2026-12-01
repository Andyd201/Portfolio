import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { about, journey, profile, projects, skills, ui } from '../data/content.js'
import ProjectCard from './ProjectCard.jsx'

function SectionHead({ kicker, title, intro }) {
  const { t } = useLang()
  return (
    <div className="section-head">
      <p className="kicker">{t(kicker)}</p>
      <h2>{t(title)}</h2>
      {intro && <p className="section-head__intro">{t(intro)}</p>}
    </div>
  )
}

export function Collection() {
  return (
    <section id="collection" className="section container">
      <SectionHead kicker={ui.collectionKicker} title={ui.collectionTitle} intro={ui.collectionIntro} />
      <div className="card-grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}

export function Journey() {
  const { t } = useLang()
  return (
    <section id="journey" className="section container">
      <SectionHead kicker={ui.journeyKicker} title={ui.journeyTitle} />
      <ol className="timeline">
        {journey.map((item) => (
          <li key={t(item.title)} className={`timeline__item is-${item.kind}`}>
            <div className="timeline__meta">
              <span className="timeline__period">{t(item.period)}</span>
              <span className="timeline__kind">{t(ui[item.kind])}</span>
            </div>
            <div className="timeline__body">
              <h3>{t(item.title)}</h3>
              <p className="timeline__place">{t(item.place)}</p>
              {item.points.length > 0 && (
                <ul>
                  {item.points.map((pt) => (
                    <li key={t(pt)}>{t(pt)}</li>
                  ))}
                </ul>
              )}
              {item.project && (
                <Link className="text-link" to={`/projets/${item.project}`}>
                  {t(ui.seeProject)} →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Skills() {
  const { t } = useLang()
  return (
    <section id="skills" className="section container">
      <SectionHead kicker={ui.skillsKicker} title={ui.skillsTitle} />
      <div className="skills">
        {skills.map((group) => (
          <div key={group.key} className={`skill-group type-${group.key}`}>
            <h3>
              <span className="energy" aria-hidden="true" />
              {t(group.name)}
            </h3>
            <ul>
              {group.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function About() {
  const { t } = useLang()
  return (
    <section id="about" className="section container">
      <SectionHead kicker={ui.aboutKicker} title={ui.aboutTitle} />
      <div className="about">
        {about.paragraphs.map((p) => (
          <p key={p.fr}>{t(p)}</p>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useLang()
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t(ui.mailSubject))}`
  return (
    <section id="contact" className="section container">
      <div className="contact">
        <SectionHead kicker={ui.contactKicker} title={ui.contactTitle} intro={ui.contactIntro} />
        <div className="contact__actions">
          <a className="btn btn--gold" href={mailto}>
            {t(ui.writeMe)}
          </a>
          <a className="btn btn--ghost" href={profile.cv} download>
            {t(ui.heroCtaCv)}
          </a>
        </div>
        <ul className="contact__links">
          <li>
            <a href={mailto}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          {profile.linkedin && (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        <p>
          <span className="pi-dot" aria-hidden="true" />
          {t(ui.footerHost)}
        </p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
