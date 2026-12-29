import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useUi } from '../copy'
import { Button } from '@/components/ui/button'

type Props = {
  fallback?: string
  label?: string
  home?: boolean
}

export function BackLink({ fallback = '/', label, home = false }: Props) {
  const t = useUi()
  const navigate = useNavigate()
  const text = label ?? t.back

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 rounded-none text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground"
        onClick={() => {
          if (window.history.length > 1) {
            navigate(-1)
            return
          }
          navigate(fallback)
        }}
      >
        <ArrowLeft className="size-4" /> {text}
      </Button>
      {home && (
        <Button asChild variant="link" size="sm" className="text-muted-foreground">
          <Link to={fallback}>{t.backHome}</Link>
        </Button>
      )}
    </div>
  )
}
