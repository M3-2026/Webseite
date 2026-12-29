import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

export function BrandMark({ className }: Props) {
  return (
    <span className={cn('inline-flex items-start font-extrabold leading-none tracking-tight', className)}>
      <span>M</span>
      <sup className="ml-0.5 text-[0.55em] font-extrabold text-primary">3</sup>
    </span>
  )
}
