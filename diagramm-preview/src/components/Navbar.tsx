import { useState } from 'react'
import { Github, ExternalLink, Globe, ChevronDown, Activity } from 'lucide-react'
import { useT, LANGUAGES, type LangCode } from '../i18n'

export default function Navbar() {
  const { lang, setLang } = useT()
  const [open, setOpen] = useState(false)
  const current = LANGUAGES.find((l) => l.code === lang)!

  return (
    <nav className="bg-black text-white h-16 flex items-center px-8 relative z-50">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border border-neutral-600 rounded-lg flex items-center justify-center">
            <Activity size={18} />
          </div>
          <span className="text-lg font-semibold">npm</span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-neutral-300 hover:text-white transition"
          >
            <Github size={16} />
            GitHub
            <ExternalLink size={12} />
          </a>
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1.5 text-sm border border-neutral-700 rounded-lg px-3 py-1.5 hover:bg-neutral-900 transition"
            >
              <Globe size={14} />
              {current.code.toUpperCase()}
              <ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
              <>
                <div className="fixed inset-0" onClick={() => setOpen(false)} />
                <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded-lg shadow-xl border border-neutral-200 py-1 z-50">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code as LangCode)
                        setOpen(false)
                      }}
                      className={`flex items-center gap-3 w-full px-4 py-2 text-sm text-left hover:bg-neutral-100 transition ${
                        l.code === lang ? 'font-semibold' : ''
                      }`}
                    >
                      <span>{l.flag}</span>
                      {l.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
