import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

/**
 * Custom geometric M³ monogram — wide, straight vertical pillars,
 * rock-solid base, and crisp gold cubic exponent at the upper-right corner.
 */
export function BrandMark({ className }: Props) {
  return (
    <span
      className={cn('inline-flex items-center select-none', className)}
      aria-label="M³"
    >
      <svg
        viewBox="0 0 68 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[0.95em] w-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Solid, wide, straight-legged architectural M */}
        <path
          d="M2 36V6H12.5L23.5 23.2L34.5 6H45V36H36.2V18.2L26.2 33.4H20.8L10.8 18.2V36H2Z"
          fill="currentColor"
        />
        {/* Crisp, straight geometric exponent 3 at upper-right corner */}
        <path
          d="M50 2H65.5V6.2L59.4 10.6C63.6 11.2 66.2 13.7 66.2 17.4C66.2 21.8 62.6 24.4 57.1 24.4C53.2 24.4 50.4 23.1 48.8 20.8L52.2 17.8C53.3 19.3 54.9 20.1 57 20.1C59.5 20.1 61 19 61 17.2C61 15.3 59.4 14.3 56.5 14.3H53.8V10.8L59.1 6.3H50V2Z"
          fill="var(--primary)"
        />
      </svg>
    </span>
  )
}
