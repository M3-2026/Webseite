import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

/**
 * Custom geometric M³ monogram — tight, straight vertical pillars,
 * rock-solid base, and crisp gold cubic exponent at the upper-right corner.
 */
export function BrandMark({ className }: Props) {
  return (
    <span
      className={cn('inline-flex items-center select-none', className)}
      aria-label="M³"
    >
      <svg
        viewBox="0 0 56 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[0.95em] w-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Tight, straight-legged, stable architectural M */}
        <path
          d="M2 36V6H10.5L18.5 21.5L26.5 6H35V36H27.8V17.8L20.8 31H16.2L9.2 17.8V36H2Z"
          fill="currentColor"
        />
        {/* Crisp geometric exponent 3 locked to upper-right corner */}
        <path
          d="M39.5 2H54.2V6L48.4 10.2C52.4 10.8 54.8 13.2 54.8 16.7C54.8 20.9 51.4 23.4 46.2 23.4C42.5 23.4 39.8 22.1 38.3 20L41.5 17.1C42.6 18.5 44.1 19.3 46.1 19.3C48.5 19.3 49.9 18.2 49.9 16.5C49.9 14.7 48.4 13.8 45.7 13.8H43.1V10.4L48.2 6.1H39.5V2Z"
          fill="var(--primary)"
        />
      </svg>
    </span>
  )
}
