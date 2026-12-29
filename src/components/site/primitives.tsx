import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Img } from '../Img'

/* ──────────────────────────────────────────────────────────────
 * M³ site primitives — unified sharp architectural editorial system.
 * ────────────────────────────────────────────────────────────── */

export type Pillar = 'm1' | 'm2' | 'm3'

export const pillarMeta: Record<Pillar, { sup: string; name: string; to: string; text: string; bg: string; soft: string; ring: string }> = {
  m1: { sup: 'M¹', name: 'FOOD', to: '/metabolism', text: 'text-m1', bg: 'bg-m1', soft: 'bg-m1-soft', ring: 'ring-m1/40' },
  m2: { sup: 'M²', name: 'MOVE', to: '/biomechanics', text: 'text-m2', bg: 'bg-m2', soft: 'bg-m2-soft', ring: 'ring-m2/40' },
  m3: { sup: 'M³', name: 'REPEAT', to: '/mental', text: 'text-m3', bg: 'bg-m3', soft: 'bg-m3-soft', ring: 'ring-m3/40' },
}

/** Small uppercase architectural label used at the top of cards. */
export function CardBadge({ children, accent }: { children: ReactNode; accent?: Pillar }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em]',
        accent ? cn(pillarMeta[accent].text, 'border-current/30 bg-current/5') : 'border-primary/35 bg-primary/10 text-gold',
      )}
    >
      {children}
    </span>
  )
}

/** Structured architectural content card: 1px hairline border, sharp corners. */
export function InfoCard({
  badge,
  title,
  children,
  footer,
  accent,
  className,
}: {
  badge?: ReactNode
  title?: ReactNode
  children?: ReactNode
  footer?: ReactNode
  accent?: Pillar
  className?: string
}) {
  return (
    <article className={cn('relative flex flex-col gap-4 overflow-hidden border bg-card p-6 text-card-foreground sm:p-8', className)}>
      {accent && <div className={cn('absolute inset-x-0 top-0 h-0.5', pillarMeta[accent].bg)} />}
      {badge && <CardBadge accent={accent}>{badge}</CardBadge>}
      {title && <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>}
      {children}
      {footer && <div className="mt-auto pt-3 text-xs font-extrabold uppercase tracking-[0.14em]">{footer}</div>}
    </article>
  )
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn('size-4', className)}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

/** Sharp architectural tile linking to a module/offer or article. */
export function ModuleTile({
  to,
  image,
  title,
  kicker,
  meta,
  cta,
  accent,
}: {
  to: string
  image: string
  title: ReactNode
  kicker?: ReactNode
  meta?: ReactNode
  cta?: ReactNode
  accent?: Pillar
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col overflow-hidden border bg-card transition-colors duration-300 hover:border-foreground/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950 [&_img]:editorial-img [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105">
        <Img src={image} alt={typeof title === 'string' ? title : ''} />
        {accent && <div className={cn('absolute inset-x-0 bottom-0 h-0.5', pillarMeta[accent].bg)} />}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-extrabold leading-snug tracking-tight">{title}</h3>
          {meta && <span className="shrink-0 border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{meta}</span>}
        </div>
        {kicker && <p className="text-sm text-muted-foreground">{kicker}</p>}
        {cta && <ArrowCue className={cn('mt-auto pt-3 text-xs uppercase tracking-[0.16em]', accent ? pillarMeta[accent].text : 'text-gold')}>{cta}</ArrowCue>}
      </div>
    </Link>
  )
}

/** Compact hairline row linking to an article. */
export function PostRow({ to, title, meta }: { to: string; title: ReactNode; meta?: ReactNode }) {
  return (
    <Link to={to} className="group flex items-center justify-between gap-4 border bg-muted/30 p-4 transition-colors hover:border-foreground/40 hover:bg-muted/60">
      <div className="min-w-0">
        <strong className="block text-sm font-bold">{title}</strong>
        {meta && <span className="mt-0.5 block truncate text-xs text-muted-foreground">{meta}</span>}
      </div>
      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
    </Link>
  )
}

/** Page shell: consistent top spacing below the sticky header. */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cn('pb-20 pt-6 sm:pt-10', className)}>{children}</main>
}

/** Vertical section with container + editorial rhythm. */
export function Section({
  children,
  className,
  id,
  tight,
}: {
  children: ReactNode
  className?: string
  id?: string
  tight?: boolean
}) {
  return (
    <section id={id} className={cn('container-page scroll-mt-24', tight ? 'py-5 sm:py-8' : 'py-10 sm:py-18', className)}>
      {children}
    </section>
  )
}

/** Eyebrow + display headline + lead. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  className,
  as: Tag = 'h2',
  accent,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  accent?: Pillar
}) {
  return (
    <header className={cn('mb-10 flex flex-col gap-3 sm:mb-12', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <Eyebrow accent={accent}>{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          'text-balance font-extrabold tracking-[-0.03em]',
          Tag === 'h1' ? 'font-display text-4xl uppercase tracking-[-0.01em] sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl',
        )}
      >
        {title}
      </Tag>
      {lead && <p className={cn('max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg', align === 'center' && 'mx-auto')}>{lead}</p>}
    </header>
  )
}

export function Eyebrow({ children, accent, className }: { children: ReactNode; accent?: Pillar; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em]',
        accent ? pillarMeta[accent].text : 'text-gold',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Sharp architectural M¹/M²/M³ tag. */
export function PillarTag({ pillar, className, withName = true }: { pillar: Pillar; className?: string; withName?: boolean }) {
  const m = pillarMeta[pillar]
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white', m.bg, className)}>
      {m.sup}
      {withName && <span>{m.name}</span>}
    </span>
  )
}

/** Full-bleed editorial photo card with unified color grading & crisp veil. */
export function PhotoCard({
  src,
  alt,
  to,
  href,
  children,
  className,
  priority,
  accent,
  style,
}: {
  src: string
  alt: string
  to?: string
  href?: string
  children: ReactNode
  className?: string
  priority?: boolean
  accent?: Pillar
  style?: CSSProperties
}) {
  const inner = (
    <>
      <div className="absolute inset-0 [&_img]:editorial-img [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105">
        <Img src={src} alt={alt} priority={priority} />
      </div>
      <div className="photo-veil absolute inset-0" />
      {accent && <div className={cn('absolute inset-x-0 top-0 h-0.5', pillarMeta[accent].bg)} />}
      <div className="relative z-10 flex h-full flex-col justify-end gap-3 p-6 text-white sm:p-10">{children}</div>
    </>
  )
  const cls = cn(
    'group relative isolate flex min-h-[300px] overflow-hidden bg-neutral-950 transition-all duration-300 sm:min-h-[360px]',
    (to || href) && 'hover:opacity-95 focus-visible:ring-2 focus-visible:ring-ring',
    className,
  )
  if (to) return <Link to={to} className={cls} style={style}>{inner}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls} style={style}>{inner}</a>
  return <article className={cls} style={style}>{inner}</article>
}

/** Arrow affordance used inside cards. */
export function ArrowCue({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em]', className)}>
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
    </span>
  )
}

/** Architectural dark closing CTA band. */
export function CtaBand({
  title,
  lead,
  children,
  image,
}: {
  title: ReactNode
  lead?: ReactNode
  children: ReactNode
  image?: string
}) {
  return (
    <Section>
      <div className="relative isolate overflow-hidden bg-neutral-950 px-5 py-12 text-white sm:px-14 sm:py-24">
        {image && (
          <>
            <div className="absolute inset-0 -z-10 [&_img]:editorial-img [&_img]:size-full [&_img]:object-cover">
              <Img src={image} alt="" />
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
          </>
        )}
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-3xl font-bold uppercase tracking-[-0.01em] sm:text-5xl">{title}</h2>
          {lead && <p className="mt-4 text-base text-white/80 sm:text-lg">{lead}</p>}
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
      </div>
    </Section>
  )
}
