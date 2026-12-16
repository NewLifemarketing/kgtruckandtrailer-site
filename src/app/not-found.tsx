import Link from 'next/link'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { PHONE, PHONE_HREF } from '@/data/site'

export const metadata = { title: { absolute: 'Page not found | KG Truck & Trailer' } }

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="on-dark band-ink grid-lines py-28 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-7xl font-black">Wrong exit</h1>
        <p className="mx-auto mt-4 max-w-md text-white/75">That page does not exist. Head back home, or if you are broken down, call us now.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-kg">Home</Link><a href={PHONE_HREF} className="btn btn-kg-dark">{PHONE}</a></div>
      </main>
      <Footer />
    </>
  )
}
