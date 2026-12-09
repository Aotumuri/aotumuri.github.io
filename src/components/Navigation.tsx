import { profile, sections } from '../content';
import { useLanguage } from '../i18n/language';
import { LanguageSwitch } from './LanguageSwitch';

export function Navigation({ active }: { active: string }) {
  const { messages } = useLanguage();
  return (
    <>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label={messages.header.home}>
          {profile.name}
          <span className="wordmark-dot" />
        </a>
        <nav aria-label={messages.header.mainNav}>
          {sections.slice(1).map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={active === section.id ? 'location' : undefined}
            >
              {section.name}
            </a>
          ))}
          <a className="header-projects" href={`${import.meta.env.BASE_URL}projects/`}>
            {messages.header.allWorks}
          </a>
        </nav>
        <a
          className="header-github"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={messages.header.github}
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <LanguageSwitch />
      </header>
      <nav className="depth-navigation" aria-label={messages.header.depthNav}>
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={active === section.id ? 'is-active' : ''}
            aria-label={messages.header.depthLabel(section.name, section.depth)}
            aria-current={active === section.id ? 'location' : undefined}
          >
            <span className="depth-label">{section.name}</span>
            <span className="mobile-section-label">{section.name}</span>
            <i />
          </a>
        ))}
      </nav>
      <div className="depth-readout" aria-hidden="true">
        <span className="depth-line" />
        <span>
          DEPTH <b data-depth>000</b>
          <small>m</small>
        </span>
      </div>
    </>
  );
}
