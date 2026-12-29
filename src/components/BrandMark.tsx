import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

/**
 * Architectural M³ (M cubic) wordmark with exponent locked to the upper-right corner of M.
 */
export function BrandMark({ className }: Props) {
  return (
    <span
      className={cn(
        'font-display relative inline-flex items-start font-bold leading-none tracking-[-0.03em] select-none',
        className,
      )}
    >
      <span className="leading-[0.82]">M</span>
      <span
        aria-label="hoch 3"
        className="-mt-[0.18em] ml-[0.04em] text-[0.46em] font-bold leading-none text-primary"
      >
        3
      </span>
    </span>
  )
}
