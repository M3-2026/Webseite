import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Clock, Download, Dumbbell, GripVertical, Minus, Plus, Video, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { downloadCustomPlanIcs } from '@/lib/challengeCalendar'
import { cn } from '@/lib/utils'

interface WorkoutSlot {
  dayIndex: number // 0 = Mon .. 6 = Sun
  minutes: number // minutes from midnight, e.g. 420 = 07:00, 1080 = 18:00
}

const MIN_TIME = 5 * 60 // 05:00
const MAX_TIME = 21 * 60 + 30 // 21:30
const QUICK_TIMES = [
  6 * 60 + 30, // 06:30
  7 * 60,      // 07:00
  8 * 60,      // 08:00
  12 * 60,     // 12:00
  17 * 60,     // 17:00
  18 * 60,     // 18:00
  19 * 60,     // 19:00
  20 * 60,     // 20:00
]

function fmtTime(totalMin: number) {
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function ChallengeCalendar({ isEn }: { isEn: boolean }) {
  // Default: Mon 07:00, Wed 18:00, Fri 07:00
  const [slots, setSlots] = useState<WorkoutSlot[]>([
    { dayIndex: 0, minutes: 7 * 60 },
    { dayIndex: 2, minutes: 18 * 60 },
    { dayIndex: 4, minutes: 7 * 60 },
  ])
  const [openPickerDay, setOpenPickerDay] = useState<number | null>(null)
  const [dragFrom, setDragFrom] = useState<number | null>(null)
  const [dragOver, setDragOver] = useState<number | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)

  const days = isEn ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

  // Close open time popover when clicking outside or pressing Escape
  useEffect(() => {
    if (openPickerDay === null) return
    const onDown = (e: MouseEvent) => {
      if (boardRef.current && !boardRef.current.contains(e.target as Node)) {
        setOpenPickerDay(null)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPickerDay(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [openPickerDay])

  const addDay = (dayIndex: number) => {
    setSlots((prev) =>
      prev.some((s) => s.dayIndex === dayIndex)
        ? prev
        : [...prev, { dayIndex, minutes: 18 * 60 }].sort((a, b) => a.dayIndex - b.dayIndex),
    )
    setOpenPickerDay(dayIndex)
  }

  const removeDay = (dayIndex: number) => {
    if (openPickerDay === dayIndex) setOpenPickerDay(null)
    setSlots((prev) => (prev.length > 1 ? prev.filter((s) => s.dayIndex !== dayIndex) : prev))
  }

  const setTime = (dayIndex: number, minutes: number) => {
    const clamped = Math.max(MIN_TIME, Math.min(MAX_TIME, minutes))
    setSlots((prev) => prev.map((s) => (s.dayIndex === dayIndex ? { ...s, minutes: clamped } : s)))
  }

  const nudgeTime = (dayIndex: number, delta: number) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.dayIndex === dayIndex
          ? { ...s, minutes: Math.max(MIN_TIME, Math.min(MAX_TIME, s.minutes + delta)) }
          : s,
      ),
    )
  }

  const moveSlot = (fromDay: number, toDay: number) => {
    if (fromDay === toDay) return
    setOpenPickerDay(null)
    setSlots((prev) => {
      const moving = prev.find((s) => s.dayIndex === fromDay)
      if (!moving) return prev
      const rest = prev.filter((s) => s.dayIndex !== fromDay && s.dayIndex !== toDay)
      return [...rest, { dayIndex: toDay, minutes: moving.minutes }].sort((a, b) => a.dayIndex - b.dayIndex)
    })
  }

  const handleExport = () => {
    downloadCustomPlanIcs(
      slots.map((s, i) => ({
        id: `train-${i + 1}`,
        title: isEn ? `Workout ${i + 1}` : `Training ${i + 1}`,
        dayIndex: s.dayIndex,
        hour: Math.floor(s.minutes / 60),
        minute: s.minutes % 60,
        durationMin: 45,
      })),
      isEn ? 'en' : 'de',
    )
    toast.success(
      isEn
        ? 'Your 90-day calendar (.ics) has been downloaded.'
        : 'Dein 90-Tage-Kalender (.ics) wurde heruntergeladen.',
    )
  }

  const count = slots.length

  return (
    <div ref={boardRef} className="border bg-background">
      {/* 7-Day Minimal Calendar */}
      <div className="grid divide-y sm:grid-cols-7 sm:divide-x sm:divide-y-0">
        {days.map((label, dayIdx) => {
          const slot = slots.find((s) => s.dayIndex === dayIdx)
          const isZoomDay = dayIdx === 5 // Saturday 19:00
          const isOver = dragOver === dayIdx
          const isPickerOpen = openPickerDay === dayIdx

          return (
            <div
              key={label}
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(dayIdx)
              }}
              onDragLeave={() => setDragOver((cur) => (cur === dayIdx ? null : cur))}
              onDrop={(e) => {
                e.preventDefault()
                const from = Number(e.dataTransfer.getData('text/plain'))
                if (!Number.isNaN(from)) moveSlot(from, dayIdx)
                setDragFrom(null)
                setDragOver(null)
              }}
              className={cn(
                'relative grid grid-cols-[56px_1fr] transition-colors sm:flex sm:min-h-[184px] sm:flex-col',
                isOver && 'bg-primary/10',
              )}
            >
              {/* Day Label */}
              <div
                className={cn(
                  'flex items-center justify-center border-r py-3 text-xs font-extrabold uppercase tracking-[0.18em] sm:border-b sm:border-r-0 sm:py-3',
                  isZoomDay ? 'bg-primary/10 text-gold' : 'bg-muted/25 text-muted-foreground',
                )}
              >
                {label}
              </div>

              {/* Day Cell */}
              <div className="flex flex-1 flex-col justify-center gap-2 p-2.5 sm:justify-between">
                {slot ? (
                  <div className={cn('relative bg-foreground text-background', dragFrom === dayIdx && 'opacity-40')}>
                    {/* Drag Handle Header */}
                    <div
                      draggable
                      onDragStart={(e) => {
                        setOpenPickerDay(null)
                        e.dataTransfer.setData('text/plain', String(dayIdx))
                        setDragFrom(dayIdx)
                      }}
                      onDragEnd={() => {
                        setDragFrom(null)
                        setDragOver(null)
                      }}
                      title={isEn ? 'Drag to move to another day' : 'Ziehen um den Tag zu wechseln'}
                      className="flex cursor-grab items-center justify-between gap-1 px-2.5 pb-2 pt-2.5 active:cursor-grabbing"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                        <Dumbbell className="size-3.5 shrink-0" strokeWidth={1.75} />
                        {isEn ? 'Workout' : 'Training'}
                      </span>
                      <div className="flex items-center gap-0.5">
                        <GripVertical className="size-3.5 opacity-45" />
                        {count > 1 && (
                          <button
                            type="button"
                            onClick={() => removeDay(dayIdx)}
                            aria-label={isEn ? 'Remove workout' : 'Training entfernen'}
                            className="p-0.5 opacity-60 transition-opacity hover:opacity-100"
                          >
                            <X className="size-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Tactile Time Stepper + Popover Trigger (zero drag conflict) */}
                    <div className="flex items-center justify-between border-t border-background/15 px-1.5 py-1.5">
                      <button
                        type="button"
                        onClick={() => nudgeTime(dayIdx, -30)}
                        aria-label={isEn ? '30 minutes earlier' : '30 Minuten früher'}
                        className="flex size-6 items-center justify-center opacity-70 transition-colors hover:bg-background/15 hover:opacity-100"
                      >
                        <Minus className="size-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setOpenPickerDay(isPickerOpen ? null : dayIdx)}
                        aria-expanded={isPickerOpen}
                        className={cn(
                          'inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-extrabold tabular-nums transition-colors',
                          isPickerOpen ? 'bg-primary text-black' : 'hover:text-primary',
                        )}
                      >
                        <Clock className="size-3 opacity-75" />
                        {fmtTime(slot.minutes)}
                      </button>

                      <button
                        type="button"
                        onClick={() => nudgeTime(dayIdx, 30)}
                        aria-label={isEn ? '30 minutes later' : '30 Minuten später'}
                        className="flex size-6 items-center justify-center opacity-70 transition-colors hover:bg-background/15 hover:opacity-100"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>

                    {/* Sleek Architectural Quick-Time Popover */}
                    {isPickerOpen && (
                      <div className="absolute left-0 right-0 top-full z-30 mt-1 border border-border bg-card p-2 text-card-foreground shadow-xl sm:min-w-[164px]">
                        <div className="mb-1.5 flex items-center justify-between px-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
                            {isEn ? 'Start time' : 'Startzeit'}
                          </span>
                          <span className="text-[10px] font-bold text-muted-foreground">45 Min.</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {QUICK_TIMES.map((m) => {
                            const selected = slot.minutes === m
                            return (
                              <button
                                key={m}
                                type="button"
                                onClick={() => {
                                  setTime(dayIdx, m)
                                  setOpenPickerDay(null)
                                }}
                                className={cn(
                                  'border py-1.5 text-xs font-bold tabular-nums transition-colors',
                                  selected
                                    ? 'border-foreground bg-foreground text-background'
                                    : 'border-border bg-background hover:border-foreground/50',
                                )}
                              >
                                {fmtTime(m)}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => addDay(dayIdx)}
                    className="flex min-h-[68px] w-full items-center justify-center border border-dashed border-border/70 text-muted-foreground/50 transition-colors hover:border-foreground/40 hover:text-foreground"
                    aria-label={isEn ? `Add workout on ${label}` : `Training am ${label} hinzufügen`}
                  >
                    <Plus className="size-4" strokeWidth={1.6} />
                  </button>
                )}

                {isZoomDay && (
                  <div className="border border-primary/40 bg-primary/10 px-3 py-2">
                    <div className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold">
                      <Video className="size-3" /> 19:00
                    </div>
                    <div className="text-xs font-extrabold">{isEn ? 'Live Zoom' : 'Live-Zoom'}</div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Single Clean Footer Line */}
      <div className="flex flex-col items-start justify-between gap-3 border-t bg-muted/20 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-foreground">
            {count}× / {isEn ? 'Week' : 'Woche'}
          </span>
          {' · '}
          {count * 13} {isEn ? 'Workouts + 13 Zooms in 90 Days' : 'Trainings + 13 Zooms in 90 Tagen'}
        </p>

        <Button
          type="button"
          size="sm"
          onClick={handleExport}
          className="h-10 w-full rounded-none bg-foreground px-5 text-xs font-extrabold uppercase tracking-[0.14em] text-background hover:bg-primary hover:text-black sm:h-9 sm:w-auto"
        >
          <Download className="mr-1.5 size-3.5" />
          {isEn ? 'Save to Calendar (.ics)' : 'In Kalender laden (.ics)'}
        </Button>
      </div>
    </div>
  )
}
