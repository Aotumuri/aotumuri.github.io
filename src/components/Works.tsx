import { openfront, profile, projectGroups, projects } from '../content';
import { useLanguage } from '../i18n/language';
import './Works.css';

export default function Works() {
  const { messages, pick } = useLanguage();
  const text = messages.works;
  return (
    <>
      <div className="section-heading">
        <div>
          <h2 id="works-title">
            Works &amp; <em>OSS.</em>
          </h2>
          <p className="section-subtitle">{text.subtitle}</p>
        </div>
        <span className="small-label">PUBLIC PROJECTS / {projects.length}</span>
      </div>

      <article className="oss-contribution" aria-labelledby="openfront-title">
        <div className="oss-overview">
          <div>
            <p className="small-label">{text.ossLabel}</p>
            <h3 id="openfront-title">
              <a
                href="https://github.com/openfrontio/OpenFrontIO"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenFront <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>
              {text.openfrontIntro}
              <br />
              {text.openfrontRole(openfront.role, pick(openfront.asOf))}
              <br />
              {text.openfrontDevelopment}
            </p>
          </div>
        </div>
        <dl className="contribution-statistics">
          <div>
            <dt>{text.mergedPrs}</dt>
            <dd>
              <a
                href={openfront.mergedUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={text.mergedPrsLabel}
              >
                {openfront.mergedDisplay}
              </a>
            </dd>
          </div>
        </dl>
        <div className="contribution-examples">
          <span>{text.examplePrs}</span>
          <ul>
            {openfront.examples.map((example) => (
              <li key={example.number}>
                <a href={example.url} target="_blank" rel="noopener noreferrer">
                  <span>#{example.number}</span>
                  {pick(example.title)}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <section className="mls-project" aria-labelledby="mls-title">
          <div>
            <h4 id="mls-title">{openfront.mls.name}</h4>
            <p>{pick(openfront.mls.description)}</p>
          </div>
          <div className="mls-links">
            {openfront.mls.links.map(link => (
              <a
                className="underlined-link"
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </article>

      <div className="own-projects-heading">
        <h3>{text.ownHeading}</h3>
        <span>{text.ownNote}</span>
      </div>
      <div className="project-groups">
        {projectGroups.map((group) => (
          <section
            className="project-group"
            key={group.id}
            aria-labelledby={`project-group-${group.id}`}
          >
            <h4 id={`project-group-${group.id}`}>{pick(group.name)}</h4>
            <ul>
              {projects
                .filter((project) => project.group === group.id)
                .map((project) => (
                  <li key={project.name}>
                    <a
                      className="repository-link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="repository-name">{project.name}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <p>{pick(project.description)}</p>
                    {project.language && (
                      <span className="repository-language">{project.language}</span>
                    )}
                    <div className="project-actions">
                      {project.homepage && (
                        <a
                          className="project-visit"
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={text.tryItLabel(project.name)}
                        >
                          {text.tryIt} <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={text.sourceLabel(project.name)}
                      >
                        {text.source} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="works-footer">
        <a href={`${import.meta.env.BASE_URL}projects/`} className="underlined-link works-all-link">
          {text.seeAll} <span aria-hidden="true">→</span>
        </a>
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="underlined-link"
        >
          {text.githubList} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  );
}
