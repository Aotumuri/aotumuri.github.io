// Button that toggles the UI between Japanese and English.
import { useLanguage } from '../i18n/language';

/** Switches to the other supported language; the label names the language it switches to. */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { language, messages, setLanguage } = useLanguage();
  const next = language === 'ja' ? 'en' : 'ja';
  return (
    <button
      type="button"
      className={`language-switch ${className}`.trim()}
      lang={next}
      aria-label={`${messages.language.label}: ${messages.language.switchTo}`}
      onClick={() => setLanguage(next)}
    >
      {messages.language.switchTo}
    </button>
  );
}
