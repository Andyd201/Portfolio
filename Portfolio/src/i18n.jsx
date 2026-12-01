import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const LangContext = createContext(null)
const STORAGE_KEY = 'lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // storage blocked: fall through to default
  }
  return 'fr'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore
    }
  }, [lang])

  // t() accepts either a plain value or a { fr, en } object.
  const t = useCallback(
    (value) =>
      value && typeof value === 'object' && !Array.isArray(value) && 'fr' in value
        ? value[lang]
        : value,
    [lang],
  )

  const toggle = useCallback(() => setLang((l) => (l === 'fr' ? 'en' : 'fr')), [])
  const ctx = useMemo(() => ({ lang, t, toggle }), [lang, t, toggle])

  return <LangContext.Provider value={ctx}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LangContext)
}
