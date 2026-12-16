import Image from 'next/image'
import { BRAND, CITY } from '@/data/site'

// KG letters cut from the client's logo file (public/brand/kg-mark.png, green on transparent).
// Lockup follows their logo: green KG, then the word in white/ink with a green underline bar.
export function LogoMark({ className = '' }: { className?: string }) {
  return <Image src="/brand/kg-mark.png" alt="" width={1176} height={486} sizes="128px" priority className={`h-auto ${className}`} />
}

export function Logo({ dark = false, sub = true }: { dark?: boolean; sub?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3" aria-label={BRAND}>
      <LogoMark className="w-[74px] shrink-0 sm:w-[92px]" />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap font-display text-[1.15rem] font-black uppercase tracking-wide min-[400px]:text-[1.3rem] sm:text-[1.55rem] ${dark ? 'text-white' : 'text-ink'}`}>Truck &amp; Trailer</span>
        <span className="mt-1 block h-[3px] w-full bg-kg" aria-hidden />
        {sub && <span className={`mt-1 hidden whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.24em] sm:block ${dark ? 'text-kg' : 'text-kg-dark'}`}>Heavy Duty Repair · {CITY}</span>}
      </span>
    </span>
  )
}
