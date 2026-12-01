import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { projects } from '../data/content.js'
import TradingCard from './TradingCard.jsx'

export function ProjectArt({ project }) {
  const { art, cover } = project
  const [failed, setFailed] = useState(false)
  const showCover = cover && !failed
  return (
    <div
      className="tcg__art"
      style={{
        '--art-from': art.from,
        '--art-to': art.to,
        ...(showCover && cover.bg ? { background: cover.bg } : null),
      }}
    >
      {showCover ? (
        <img
          className="tcg__cover"
          src={cover.src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          style={{
            objectFit: cover.fit || 'cover',
            objectPosition: cover.position || 'center',
            padding: cover.padding,
            transform: cover.zoom ? `scale(${cover.zoom})` : undefined,
            transformOrigin: cover.origin,
          }}
        />
      ) : (
        <span className="tcg__glyph">{art.glyph}</span>
      )}
    </div>
  )
}

export function ProjectCardFace({ project }) {
  const { t } = useLang()
  return (
    <TradingCard typeKey={project.typeKey} holo={project.holo}>
      <header className="tcg__head">
        <h3 className="tcg__name">{t(project.name)}</h3>
        <span className="tcg__type">{t(project.type)}</span>
      </header>
      <ProjectArt project={project} />
      <p className="tcg__text">{t(project.summary)}</p>
      <ul className="tcg__chips">
        {project.stack.slice(0, 3).map((s) => (
          <li key={t(s)}>{t(s)}</li>
        ))}
      </ul>
      <footer className="tcg__foot">
        <span>
          AD-26 · {project.number}/{String(projects.length).padStart(3, '0')}
        </span>
        <span className="tcg__rarity">★ {t(project.rarity)}</span>
      </footer>
    </TradingCard>
  )
}

export default function ProjectCard({ project }) {
  const { t } = useLang()
  return (
    <Link to={`/projets/${project.slug}`} className="card-link" aria-label={t(project.name)}>
      <ProjectCardFace project={project} />
    </Link>
  )
}
