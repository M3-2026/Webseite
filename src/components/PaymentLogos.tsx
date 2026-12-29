import { Lock } from 'lucide-react'
import { useLocale } from '../locale'

const PAYMENT_METHODS = [
  { name: 'Visa', src: '/images/payments/visa.svg' },
  { name: 'Mastercard', src: '/images/payments/mastercard.svg' },
  { name: 'Apple Pay', src: '/images/payments/apple-pay.svg' },
  { name: 'Google Pay', src: '/images/payments/google-pay.svg' },
  { name: 'PayPal', src: '/images/payments/paypal.svg' },
  { name: 'Klarna', src: '/images/payments/klarna.svg' },
  { name: 'SEPA', src: '/images/payments/sepa.svg' },
]

export function PaymentLogos() {
  const { lang } = useLocale()
  const isEn = lang === 'en'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          <Lock className="size-3 text-gold" strokeWidth={1.75} />
          {isEn ? 'Secure Checkout · Stripe' : 'Sicher bezahlen · Stripe'}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {PAYMENT_METHODS.map((method) => (
            <div
              key={method.name}
              title={method.name}
              className="flex h-7 w-11 items-center justify-center border border-border/80 bg-background px-1.5"
            >
              <img
                src={method.src}
                alt={method.name}
                width="32"
                height="18"
                loading="lazy"
                decoding="async"
                className="max-h-4 max-w-full object-contain opacity-70 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 dark:invert"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground">
        {isEn
          ? '256-bit encrypted checkout. Credit cards, Apple Pay, Google Pay, PayPal, Klarna & SEPA.'
          : '256-Bit SSL-verschlüsselt. Kreditkarten, Apple Pay, Google Pay, PayPal, Klarna & SEPA.'}
      </p>
    </div>
  )
}
