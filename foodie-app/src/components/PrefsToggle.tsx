import { useState } from 'react'
import { Moon, Sun, Languages } from 'lucide-react'
import { getLang, getTheme, setLang, setTheme } from '../lib/prefs'

/** أزرار ثابتة في الركن: تبديل الثيم الداكن واللغة (عربي / English). */
export default function PrefsToggle() {
  const [theme, setThemeState] = useState(getTheme())
  const lang = getLang()

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  const btn =
    'flex h-10 items-center gap-1.5 rounded-full border border-line bg-surface-white px-3 text-sm font-semibold text-ink shadow-float transition hover:border-primary-container'

  return (
    <div className="fixed bottom-4 left-4 z-[60] flex gap-2" dir="ltr">
      <button type="button" onClick={toggleTheme} className={btn} aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <button type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className={btn} aria-label="Language">
        <Languages size={16} />
        <span>{lang === 'en' ? 'ع' : 'EN'}</span>
      </button>
    </div>
  )
}
