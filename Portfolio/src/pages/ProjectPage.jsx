import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { projects, ui } from '../data/content.js'
import { ProjectCardFace } from '../components/ProjectCard.jsx'

export default function ProjectPage() {
  const { slug } = useParams()
  const { t } = useLang()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    document.title = project ? `${t(project.name)} · Andy Douangpanya` : 'Andy Douangpanya'
  }, [project, t])

  if (!project) {
    return (
      <section className="section container not-found">
        <p>{t(ui.notFound)}</p>
        <Link className="btn btn--gold" to="/#collection">
          {t(ui.back)}
        </Link>
      </section>
    )
  }

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="project container">
      <Link to="/#collection" className="text-link project__back">
        {t(ui.back)}
      </Link>

      <div className="project__layout">
        <aside className="project__card">
          <ProjectCardFace project={project} />
        </aside>

        <div className="project__body">
          <p className="kicker">
            AD-26 · {project.number} · {t(project.rarity)}
          </p>
          <h1>{t(project.name)}</h1>
          <p className="project__summary">{t(project.summary)}</p>

          <dl className="project__facts">
            <div>
              <dt>{t(ui.year)}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>{t(ui.team)}</dt>
              <dd>{t(project.team)}</dd>
            </div>
            <div>
              <dt>{t(ui.status)}</dt>
              <dd>{t(project.status)}</dd>
            </div>
          </dl>

          {project.links.length > 0 && (
            <div className="project__links">
              {project.links.map((l) => (
                <a key={l.href} className="btn btn--gold" href={l.href} target="_blank" rel="noreferrer">
                  {t(l.label)} ↗
                </a>
              ))}
            </div>
          )}

          {project.gallery?.length > 0 && (
            <>
              <h2>{t(ui.gallery)}</h2>
              <div className="gallery">
                {project.gallery.map((img) => (
                  <figure key={img.src}>
                    <a href={img.src} target="_blank" rel="noreferrer">
                      <img src={img.src} alt={t(img.alt)} loading="lazy" />
                    </a>
                    <figcaption>{t(img.alt)}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          <h2>{t(ui.context)}</h2>
          <p>{t(project.context)}</p>

          <h2>{t(ui.myRole)}</h2>
          <p>{t(project.role)}</p>

          <h2>{t(ui.whatIDid)}</h2>
          <ul className="project__list">
            {project.did.map((d) => (
              <li key={d.fr}>{t(d)}</li>
            ))}
          </ul>

          <h2>{t(ui.tech)}</h2>
          <ul className="tag-list">
            {project.stack.map((s) => (
              <li key={t(s)}>{t(s)}</li>
            ))}
          </ul>

          <h2>{t(ui.learned)}</h2>
          <p>{t(project.learned)}</p>
        </div>
      </div>

      <nav className="project__pager" aria-label="Projets">
        <Link to={`/projets/${prev.slug}`}>
          <small>{t(ui.prev)}</small>
          {t(prev.name)}
        </Link>
        <Link to={`/projets/${next.slug}`} className="is-next">
          <small>{t(ui.next)}</small>
          {t(next.name)}
        </Link>
      </nav>
    </article>
  )
}
