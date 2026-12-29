import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

/**
 * Architectural M³ (M cubic) wordmark with optically aligned exponent.
 */
export function BrandMark({ className }: Props) {
  return (
    <span
      className={cn(
        'font-display relative inline-flex items-baseline font-bold leading-none tracking-[-0.03em] select-none',
        className,
      )}
    >
      <span className="leading-[0.85]">M</span>
      <span
        aria-label="hoch 3"
        className="relative -top-[0.46em] ml-[0.05em] text-[0.52em] font-bold leading-none text-primary"
      >
        3
      </span>
    </span>
  )
}
