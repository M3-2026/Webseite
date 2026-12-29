import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Img } from './Img'
import { useUi } from '../copy'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Offer = {
  slug: string
  badge: string
  title: string
  kicker: string
  text: string
  image: string
  tier?: string
  priceLabel?: string
}

export function OfferCard({ offer }: { offer: Offer }) {
  const t = useUi()
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <Card className="group overflow-hidden rounded-2xl p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[16/10] overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105">
        <Img src={offer.image} alt="" />
      </div>
      <CardContent className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="rounded-full text-[11px] font-bold uppercase tracking-wider">
            {offer.badge}
          </Badge>
          {offer.priceLabel && (
            <Badge variant="outline" className="rounded-full border-primary/40 font-bold text-gold">
              {offer.priceLabel}
            </Badge>
          )}
        </div>
        <h3 className="text-xl font-extrabold leading-snug">{offer.title}</h3>
        <p className="text-sm text-muted-foreground">{offer.kicker}</p>
        {open && (
          <p id={panelId} className="text-sm leading-relaxed text-muted-foreground">
            {offer.text}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-full font-bold"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.lessLearn : t.moreLearn}
            <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} />
          </Button>
          <Button asChild variant="outline" size="sm" className="rounded-full font-bold">
            <Link to={`/${offer.slug}`}>
              {t.details} <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
