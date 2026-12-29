import { useState } from 'react'
import { Activity, ArrowRight, Calendar, Check, Dumbbell, Flame, MessageSquare, Utensils } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useContent } from '@/useContent'
import { cn } from '@/lib/utils'

type GoalId = 'fatloss' | 'strength' | 'energy'
type FreqId = 2 | 3 | 4
type PlaceId = 'gym' | 'home' | 'hybrid'

export function ChallengeConfigurator({ isEn }: { isEn: boolean }) {
  const { contact } = useContent()
  const [goal, setGoal] = useState<GoalId>('fatloss')
  const [freq, setFreq] = useState<FreqId>(3)
  const [place, setPlace] = useState<PlaceId>('gym')

  const goals: { id: GoalId; de: string; en: string; icon: typeof Flame; foodDe: string; foodEn: string }[] = [
    {
      id: 'fatloss',
      de: 'Körperfett reduzieren',
      en: 'Reduce Body Fat',
      icon: Flame,
      foodDe: 'Persönlicher Kalorienrechner mit alltagstauglichem Defizit & klarem Protein-Anker — ohne Verbotsliste.',
      foodEn: 'Personal calorie calculator with a realistic deficit & clear protein anchor — zero food bans.',
    },
    {
      id: 'strength',
      de: 'Kraft & Muskulatur',
      en: 'Strength & Muscle',
      icon: Dumbbell,
      foodDe: 'Kalorien- & Protein-Ziel für sauberen Aufbau, volle Regeneration und spürbare Trainingsleistung.',
      foodEn: 'Calorie & protein target built for lean muscle growth, recovery, and measurable output.',
    },
    {
      id: 'energy',
      de: 'Energie & Routine',
      en: 'Energy & Routine',
      icon: Activity,
      foodDe: 'Stabiler Blutzucker, einfache Wochenstruktur und konstante Energie — auch an vollen Tagen.',
      foodEn: 'Steady blood sugar, simple weekly meal structure, and reliable energy on busy days.',
    },
  ]

  const freqs: { id: FreqId; tagDe: string; tagEn: string }[] = [
    { id: 2, tagDe: 'Minimal', tagEn: 'Minimal' },
    { id: 3, tagDe: 'Empfohlen', tagEn: 'Ideal' },
    { id: 4, tagDe: 'Ambitioniert', tagEn: 'Ambitious' },
  ]

  const places: { id: PlaceId; de: string; en: string; setupDe: string; setupEn: string }[] = [
    { id: 'gym', de: 'Studio', en: 'Gym', setupDe: 'im Fitnessstudio', setupEn: 'at the gym' },
    { id: 'home', de: 'Zuhause', en: 'Home', setupDe: 'zuhause (Minimal-Equipment)', setupEn: 'at home (minimal gear)' },
    { id: 'hybrid', de: 'Flexibel', en: 'Flexible', setupDe: 'flexibel (Studio & Home)', setupEn: 'hybrid (gym & home)' },
  ]

  const activeGoal = goals.find((g) => g.id === goal)!
  const activePlace = places.find((p) => p.id === place)!
  const totalSessions = freq * 13
  const splitText =
    freq === 2
      ? isEn
        ? '2× 45 Min. Full-Body'
        : '2× 45 Min. Ganzkörper'
      : freq === 3
        ? isEn
          ? '3× 45 Min. Full-Body / Push-Pull'
          : '3× 45 Min. Ganzkörper / Wechselplan'
        : isEn
          ? '4× 45 Min. Upper / Lower Split'
          : '4× 45 Min. Ober-/Unterkörper-Split'

  const waHref = contact.wa(
    isEn
      ? `Hi Michél, I built my personal 90-Day Challenge Blueprint (€99/mo · Jan 4 – Mar 31): Goal: ${activeGoal.en} | Frequency: ${freq}×/week (${totalSessions} sessions) | Location: ${activePlace.en}. I'm ready to start!`
      : `Hallo Michél, mein persönlicher 90-Tage-Blueprint steht (99 €/Monat · 4. Jan – 31.03.27): Ziel: ${activeGoal.de} | Frequenz: ${freq}×/Woche (${totalSessions} Einheiten) | Ort: ${activePlace.de}. Ich möchte starten!`,
  )

  return (
    <div className="grid border bg-card lg:grid-cols-12">
      {/* ─── LEFT: 3 CLEAN 1-CLICK STEPS ─── */}
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-6 lg:border-r">
        {/* Step 01: Goal */}
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
            {isEn ? '01 · Primary Goal' : '01 · Dein Hauptziel'}
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {goals.map((g) => {
              const Icon = g.icon
              const active = goal === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  aria-pressed={active}
                  className={cn(
                    'flex flex-col items-start gap-2.5 border p-4 text-left transition-colors',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background hover:border-foreground/45',
                  )}
                >
                  <Icon className={cn('size-4', active ? 'text-primary' : 'text-gold')} strokeWidth={1.75} />
                  <span className="text-xs font-extrabold uppercase leading-snug tracking-[0.1em]">
                    {isEn ? g.en : g.de}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Step 02: Frequency */}
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
            {isEn ? '02 · Weekly Budget' : '02 · Dein Zeitbudget'}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {freqs.map((f) => {
              const active = freq === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFreq(f.id)}
                  aria-pressed={active}
                  className={cn(
                    'flex flex-col items-center justify-center gap-0.5 border py-3.5 transition-colors',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background hover:border-foreground/45',
                  )}
                >
                  <span className="font-display text-2xl font-bold leading-none">{f.id}×</span>
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] opacity-70">
                    {isEn ? f.tagEn : f.tagDe}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Step 03: Location */}
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
            {isEn ? '03 · Where You Train' : '03 · Dein Trainingsort'}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {places.map((p) => {
              const active = place === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlace(p.id)}
                  aria-pressed={active}
                  className={cn(
                    'border py-3 text-xs font-extrabold uppercase tracking-[0.14em] transition-colors',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background hover:border-foreground/45',
                  )}
                >
                  {isEn ? p.en : p.de}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ─── RIGHT: LIVE PERSONALIZED 90-DAY BLUEPRINT ─── */}
      <div className="flex flex-col justify-between gap-8 border-t border-t-primary bg-stone-surface p-6 sm:p-10 lg:col-span-6 lg:border-t-0">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold">
              {isEn ? 'YOUR PERSONAL 90-DAY BLUEPRINT' : 'DEIN PERSÖNLICHER 90-TAGE-BLUEPRINT'}
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              {totalSessions} {isEn ? 'SESSIONS' : 'EINHEITEN'}
            </span>
          </div>

          <h3 className="font-display mt-3 text-2xl font-bold uppercase tracking-[-0.01em] sm:text-3xl">
            {isEn ? activeGoal.en : activeGoal.de} · {freq}×/{isEn ? 'Wk' : 'Woche'} ·{' '}
            {isEn ? activePlace.en : activePlace.de}
          </h3>

          <ul className="mt-6 divide-y border-y">
            <li className="flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-border bg-background text-gold">
                <Utensils className="size-4" strokeWidth={1.6} />
              </span>
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em]">
                  {isEn ? 'M¹ Nutrition' : 'M¹ Ernährung'}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {isEn ? activeGoal.foodEn : activeGoal.foodDe}
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-border bg-background text-gold">
                <Dumbbell className="size-4" strokeWidth={1.6} />
              </span>
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em]">
                  {isEn ? 'M² Training Plan' : 'M² Trainingsplan'}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {splitText} {isEn ? activePlace.setupEn : activePlace.setupDe} —{' '}
                  {isEn
                    ? `${totalSessions} structured workouts across 90 days.`
                    : `${totalSessions} strukturierte Einheiten über 90 Tage.`}
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-border bg-background text-gold">
                <MessageSquare className="size-4" strokeWidth={1.6} />
              </span>
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em]">
                  {isEn ? 'M³ Live Support' : 'M³ Begleitung'}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? 'Kick-off Sat, Jan 2 (19:00), weekly Saturday Zooms & WhatsApp group consultation whenever needed.'
                    : 'Kick-off Sa, 2. Jan. (19 Uhr), wöchentliche Samstags-Zooms & WhatsApp-Gruppenberatung wann immer nötig.'}
                </p>
              </div>
            </li>
          </ul>

          <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Check className="size-3.5 shrink-0 text-gold" />
            {isEn
              ? 'Starts Jan 4 – Mar 31, 2027 · €99 / month · Ready in 1 click'
              : 'Start 4. Jan – 31.03.27 · 99 € / Monat · Direkt mit deinen Angaben starten'}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-13 flex-1 rounded-none bg-foreground text-xs font-extrabold uppercase tracking-[0.16em] text-background hover:bg-primary hover:text-black"
          >
            <a href={waHref} target="_blank" rel="noreferrer">
              {isEn ? 'Start My Plan — €99/mo' : 'Meinen Plan starten — 99 €/Monat'}
              <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 rounded-none bg-background px-5 text-xs font-extrabold uppercase tracking-[0.14em]"
          >
            <a href={contact.cal} target="_blank" rel="noreferrer" data-cal-link="michelmeier/30min">
              <Calendar className="mr-1.5 size-4" strokeWidth={1.75} />
              {isEn ? 'Intro Call' : 'Vorgespräch'}
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
