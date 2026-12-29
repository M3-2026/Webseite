import { useLayoutEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

const IconPaths = {
  Instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  Facebook:
    'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  Youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
}
const brandIcon = (d: string) =>
  function BrandIcon({ className }: { className?: string }) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={d} />
      </svg>
    )
  }
const Instagram = brandIcon(IconPaths.Instagram)
const Facebook = brandIcon(IconPaths.Facebook)
const Youtube = brandIcon(IconPaths.Youtube)
import { BrandMark } from './BrandMark'
import { contact } from '../content'
import { useUi } from '../copy'
import { useTheme } from '../theme'
import { useLocale } from '../locale'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { pillarMeta, type Pillar } from './site/primitives'

function scrollToPageStart() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ block: 'start', behavior: 'auto' })
        return
      }
    }
    const main = document.querySelector('main')
    if (main instanceof HTMLElement) {
      if (!main.hasAttribute('tabindex')) main.tabIndex = -1
      main.focus({ preventScroll: true })
    }
    scrollToPageStart()
  }, [pathname, hash])
  return null
}

const pillars: { key: Pillar; de: string; en: string }[] = [
  { key: 'm1', de: 'Metabolismus', en: 'Metabolism' },
  { key: 'm2', de: 'Biomechanik', en: 'Biomechanics' },
  { key: 'm3', de: 'Mindset', en: 'Mindset' },
]

function useNav() {
  const { lang } = useLocale()
  const isEn = lang === 'en'
  return {
    isEn,
    services: [
      { label: isEn ? '90-Day Challenge' : '90-Tage Challenge', to: '/90-tage-challenge' },
      { label: isEn ? 'About Michél' : 'Über Michél', to: '/ueber-mich' },
      { label: 'Blog', to: '/blog' },
      { label: isEn ? 'Contact' : 'Kontakt', to: '/kontakt' },
    ],
  }
}

function NavDrawer() {
  const [open, setOpen] = useState(false)
  const t = useUi()
  const { isEn, services } = useNav()
  const { lang, setLang } = useLocale()
  const { theme, setMode } = useTheme()
  const night = theme === 'night'

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={isEn ? 'Open menu' : 'Menü öffnen'}
          className="group inline-flex h-10 items-center gap-2.5 px-1 text-xs font-extrabold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold"
        >
          <Menu className="size-5" strokeWidth={1.6} />
          <span className="hidden sm:inline">{isEn ? 'Menu' : 'Menü'}</span>
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[88vw] max-w-sm flex-col gap-0 rounded-none p-0">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle asChild>
            <Link to="/" onClick={() => setOpen(false)} className="text-2xl">
              <BrandMark />
            </Link>
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-1 flex-col gap-7 overflow-y-auto px-6 py-6" aria-label="Hauptnavigation">
          {/* Primary Navigation */}
          <div className="flex flex-col divide-y border-y">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3.5 text-sm font-extrabold uppercase tracking-[0.14em] transition-colors hover:text-gold"
            >
              <span>{isEn ? 'Home' : 'Startseite'}</span>
              <ArrowRight className="size-3.5 opacity-40" />
            </Link>
            {services.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 text-sm font-extrabold uppercase tracking-[0.14em] transition-colors hover:text-gold"
              >
                <span>{s.label}</span>
                <ArrowRight className="size-3.5 opacity-40" />
              </Link>
            ))}
            <Link
              to="/buchen"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3.5 text-sm font-extrabold uppercase tracking-[0.14em] transition-colors hover:text-gold"
            >
              <span>{t.bookMichel}</span>
              <ArrowRight className="size-3.5 opacity-40" />
            </Link>
          </div>

          {/* Pillars */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              {isEn ? 'The M³ System' : 'Das M³ System'}
            </span>
            <div className="grid gap-1.5">
              {pillars.map((p) => {
                const m = pillarMeta[p.key]
                return (
                  <Link
                    key={p.key}
                    to={m.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border px-3.5 py-2.5 transition-colors hover:border-foreground/40 hover:bg-muted/40"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={cn('text-xs font-extrabold', m.text)}>{m.sup}</span>
                      <span className="text-xs font-extrabold uppercase tracking-[0.14em]">{m.name}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">{isEn ? p.en : p.de}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Preferences inside Menu: Language + Day/Night */}
          <div className="mt-auto grid grid-cols-2 gap-3 border-t pt-5">
            <div>
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {isEn ? 'Language' : 'Sprache'}
              </span>
              <div className="grid grid-cols-2 border">
                {(['de', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cn(
                      'py-2 text-xs font-extrabold uppercase tracking-[0.14em] transition-colors first:border-r',
                      lang === code ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {isEn ? 'Theme' : 'Ansicht'}
              </span>
              <div className="grid grid-cols-2 border">
                <button
                  type="button"
                  onClick={() => setMode('day')}
                  aria-pressed={!night}
                  aria-label={isEn ? 'Light mode' : 'Tagmodus'}
                  className={cn(
                    'flex items-center justify-center border-r py-2 transition-colors',
                    !night ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Sun className="size-3.5" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => setMode('night')}
                  aria-pressed={night}
                  aria-label={isEn ? 'Dark mode' : 'Nachtmodus'}
                  className={cn(
                    'flex items-center justify-center py-2 transition-colors',
                    night ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Moon className="size-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

function Header() {
  const { isEn } = useNav()
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
      <div className="container-page relative flex h-14 items-center justify-between sm:h-16">
        {/* Left: Minimal Menu Trigger */}
        <NavDrawer />

        {/* Center: Symmetrical Brand Mark */}
        <Link
          to="/"
          aria-label="M³ Performance"
          className="absolute left-1/2 -translate-x-1/2 text-xl tracking-tight transition-opacity hover:opacity-80 sm:text-2xl"
        >
          <BrandMark />
        </Link>

        {/* Right: Single High-Contrast CTA */}
        <Button
          asChild
          className="h-9 rounded-none bg-foreground px-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-background hover:bg-primary hover:text-black sm:h-10 sm:px-6 sm:text-xs"
        >
          <Link to="/90-tage-challenge">
            <span className="sm:hidden">{isEn ? '90 Days' : '90 Tage'}</span>
            <span className="hidden sm:inline">{isEn ? '90 Days · Jan 4' : '90 Tage · 4. Jan'}</span>
            <ArrowRight className="ml-1.5 size-3.5" />
          </Link>
        </Button>
      </div>
    </header>
  )
}

function Footer() {
  const t = useUi()
  const { isEn, services } = useNav()
  const social = [
    { href: contact.instagram, label: 'Instagram', Icon: Instagram },
    { href: contact.facebook, label: 'Facebook', Icon: Facebook },
    { href: contact.youtube, label: 'YouTube', Icon: Youtube },
  ]
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-white">
      <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        {/* Brand & Direct Line */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <Link to="/" onClick={scrollToPageStart} className="w-fit text-3xl" aria-label="M³ Performance">
            <BrandMark />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            {isEn
              ? 'Performance through health. Metabolism, biomechanics, and mindset united in one sustainable system.'
              : 'Leistung beginnt mit Gesundheit. Stoffwechsel, Biomechanik und Mindset vereint in einem tragfähigen System.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-bold uppercase tracking-[0.16em]">
            <a
              href={`tel:+${contact.phone}`}
              className="text-white/80 transition-colors hover:text-primary"
            >
              +49 176 99016640
            </a>
            <span className="text-white/25">·</span>
            <a
              href={contact.cal}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-primary transition-opacity hover:opacity-80"
            >
              {isEn ? 'Book Intro Call' : 'Vorgespräch buchen'}
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          <FooterCol title={isEn ? 'The System' : 'Das System'}>
            {pillars.map((p) => (
              <FooterLink key={p.key} to={pillarMeta[p.key].to}>
                <span className="text-primary">{pillarMeta[p.key].sup}</span> {pillarMeta[p.key].name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={isEn ? 'Programs' : 'Angebote'}>
            <FooterLink to="/buchen">{t.bookMichel}</FooterLink>
            {services.map((s) => (
              <FooterLink key={s.to} to={s.to}>
                {s.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={isEn ? 'Legal' : 'Rechtliches'}>
            <FooterLink to="/impressum">{t.imprint}</FooterLink>
            <FooterLink to="/datenschutz">{t.privacy}</FooterLink>
            <FooterLink to="/sitemap">Sitemap</FooterLink>
          </FooterCol>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-white/45">
            © {new Date().getFullYear()} M³ Performance · Michél Meier
          </p>
          <div className="flex items-center gap-2">
            {social.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-white/45">{title}</span>
      {children}
    </div>
  )
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} onClick={scrollToPageStart} className="text-sm font-medium text-white/75 transition-colors hover:text-white">
      {children}
    </Link>
  )
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
