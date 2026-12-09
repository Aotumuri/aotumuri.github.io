import { useEffect, useState } from 'react';
import savedProjects from '../data/hub-projects.json';
import './ProjectFinder.css';
import { matchesPath, readProjects, type Project } from '../lib/hub';
import { useLanguage } from '../i18n/language';

const source = 'https://raw.githubusercontent.com/Aotumuri/hub/main/_data/projects.json';

export default function ProjectFinder() {
  const [projects, setProjects] = useState<Project[]>(savedProjects);
  const [query, setQuery] = useState('');
  const { messages } = useLanguage();
  const text = messages.finder;
  const [loadedFromHub, setLoadedFromHub] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(source, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Hub unavailable');
        const next = readProjects(await response.json());
        if (!controller.signal.aborted) {
          setProjects(next);
          setLoadedFromHub(true);
        }
      })
      .catch(() => { /* The bundled list remains available offline. */ })
      .finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); controller.abort(); };
  }, []);
  const normalized = query.trim().toLocaleLowerCase();
  const filtered = projects.filter(p => `${p.name} ${p.description}`.toLocaleLowerCase().includes(normalized));
  const suggested = projects.filter(p => matchesPath(p, location.href)).sort((a, b) => b.url.length - a.url.length)[0];
  return (
    <section className="project-finder" aria-labelledby="finder-title">
      {suggested && (
        <aside className="project-suggestion" aria-label={text.suggestionLabel}>
          <p>{text.suggestionText}</p>
          <a href={suggested.url}>{text.suggestionLink(suggested.name)} <span aria-hidden="true">↗</span></a>
        </aside>
      )}
      <div className="finder-heading">
        <h2 id="finder-title">{text.heading}</h2>
        <a href="https://aotumuri.github.io/hub/">{text.openHub} <span aria-hidden="true">↗</span></a>
      </div>
      <p className="finder-description">{text.description}</p>
      <label htmlFor="project-search">{text.searchLabel}</label>
      <input id="project-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={text.placeholder} />
      <p className="finder-count" role="status">{text.count(filtered.length, Boolean(normalized))}</p>
      <ul className="finder-results">
        {filtered.map(project => (
          <li key={project.github_url}>
            <a className="finder-project" href={project.url}>{project.name} <span aria-hidden="true">↗</span></a>
            {project.description && <p>{project.description}</p>}
            <a className="finder-repository" href={project.github_url} aria-label={text.viewOnGithubLabel(project.name)}>{text.viewOnGithub}</a>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p className="finder-empty">{text.empty}</p>}
      <p className="finder-source">{loadedFromHub ? text.loadedHub : text.savedList} <a href="https://github.com/Aotumuri/hub">{text.sourceLink}</a></p>
    </section>
  );
}
