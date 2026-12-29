import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { useUi } from '../copy'
import { useContent } from '../useContent'
import { InfoCard, Page, Section, SectionHeader } from '@/components/site/primitives'

function MapLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold transition-colors hover:bg-muted hover:text-primary"
    >
      <span>{children}</span>
      <ArrowRight className="size-3.5 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
    </Link>
  )
}

export function Sitemap() {
  const t = useUi()
  const { modules, pillars, posts } = useContent()

  return (
    <Page>
      <div className="container-page mb-4">
        <BackLink fallback="/" />
      </div>

      <Section tight>
        <SectionHeader as="h1" eyebrow={t.smEyebrow} title={t.smH} lead={t.smLead} />

        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard title={t.system}>
            <nav className="flex flex-col gap-1">
              <MapLink to="/">{t.smHome}</MapLink>
              <MapLink to="/90-tage-challenge">90-Tage-Challenge (Start 4. Januar)</MapLink>
              <MapLink to="/ueber-mich">{t.footerAboutMichel}</MapLink>
              {pillars.map((p) => (
                <MapLink key={p.slug} to={`/${p.slug}`}>
                  {p.mark} {p.name}
                </MapLink>
              ))}
              <MapLink to="/blog">{t.blog}</MapLink>
            </nav>
          </InfoCard>

          <InfoCard title={t.blog}>
            <nav className="flex flex-col gap-1">
              {posts.map((p) => (
                <MapLink key={p.slug} to={`/blog/${p.slug}`}>
                  {p.title}
                </MapLink>
              ))}
            </nav>
          </InfoCard>

          <InfoCard title={t.footerModules}>
            <nav className="flex flex-col gap-1">
              {modules.map((m) => (
                <MapLink key={m.slug} to={`/${m.slug}`}>
                  {m.title}
                </MapLink>
              ))}
            </nav>
          </InfoCard>

          <InfoCard title={t.footerContact}>
            <nav className="flex flex-col gap-1">
              <MapLink to="/buchen">{t.bookMichel}</MapLink>
              <MapLink to="/kontakt">{t.footerWaTalk}</MapLink>
              <MapLink to="/ueber-mich">{t.footerAboutMichel}</MapLink>
              <MapLink to="/#faq">{t.smFaq}</MapLink>
              <MapLink to="/impressum">{t.imprint}</MapLink>
              <MapLink to="/datenschutz">{t.privacy}</MapLink>
            </nav>
          </InfoCard>
        </div>
      </Section>
    </Page>
  )
}
