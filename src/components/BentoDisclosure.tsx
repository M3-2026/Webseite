import type { ReactNode } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface BentoDisclosureProps {
  title: string
  subtitle?: string
  badge?: string
  children: ReactNode
  defaultOpen?: boolean
  className?: string
  /** kept for API compatibility – styling now follows the global theme */
  theme?: 'light' | 'dark' | 'auto'
}

/** Single collapsible panel built on shadcn Accordion. */
export function BentoDisclosure({ title, subtitle, badge, children, defaultOpen = false, className }: BentoDisclosureProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen ? 'item' : undefined}
      className={cn('border bg-card px-5 text-card-foreground', className)}
    >
      <AccordionItem value="item" className="border-0">
        <AccordionTrigger className="group/acc items-center gap-4 py-5 hover:no-underline">
          <div className="flex flex-col items-start gap-1.5 text-left">
            {badge && (
              <Badge variant="secondary" className="rounded-full text-[11px] font-bold uppercase tracking-wider">
                {badge}
              </Badge>
            )}
            <h3 className="text-base font-extrabold sm:text-lg">{title}</h3>
            {subtitle && <p className="text-sm font-normal text-muted-foreground group-data-[state=open]/acc:hidden">{subtitle}</p>}
          </div>
        </AccordionTrigger>
        <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
