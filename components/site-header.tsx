'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, CircleHelp, LayoutGrid, Menu, MessageCircle, UserRound, X } from 'lucide-react'
import { serviceNavigation } from '@/lib/navigation'
import { waUrl } from '@/lib/site-data'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const close = () => { setMenuOpen(false); setServicesOpen(false) }

  return <>
    <header className="sticky top-0 z-40 shadow-sm">
      <div className="bg-background text-foreground">
        <nav aria-label="Navigasi informasi" className="section-wrap flex h-9 items-center justify-between gap-3 text-xs font-semibold">
          <Link href="/" onClick={close} className="hover:underline">Home</Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link href="/kontak" onClick={close} className="hover:underline">Pelayanan Konsumen</Link>
            <Link href="/tentang-kami" onClick={close} className="hover:underline">Tentang Kami</Link>
          </div>
        </nav>
      </div>
      <div className="bg-primary text-primary-foreground">
        <div className="section-wrap flex h-20 items-center justify-between gap-3">
          <Link href="/" aria-label="Palugada'inn - beranda" onClick={close} className="logo-crop rounded-md bg-background"><Image src="/palugada-logo.webp" alt="Palugada'inn" width={250} height={250} priority /></Link>
          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 text-sm font-bold md:flex lg:gap-9">
            <div className="relative" onKeyDown={(event) => { if (event.key === 'Escape') setServicesOpen(false) }}>
              <button type="button" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} aria-controls="desktop-services" className="flex min-h-12 items-center gap-2">Layanan <ChevronDown size={16} aria-hidden="true" /></button>
              {servicesOpen && <div id="desktop-services" className="absolute top-full left-0 flex w-64 flex-col rounded-xl border border-border bg-background p-2 text-foreground shadow-xl">{serviceNavigation.map(service => <Link key={service.slug} href={`/layanan/${service.slug}`} onClick={close} className="rounded-lg px-4 py-3 text-sm hover:bg-secondary">{service.title}</Link>)}</div>}
            </div>
            <Link href="/kemitraan" onClick={close}>Kemitraan</Link>
            <Link href="/faq" onClick={close}>FAQ</Link>
          </nav>
          <div className="flex items-center gap-2">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-3 py-2 text-sm font-extrabold text-accent-foreground sm:px-5"><MessageCircle size={18} /><span className="hidden sm:inline">Chat WhatsApp</span><span className="sm:hidden">Chat</span></a>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} className="flex size-11 items-center justify-center rounded-lg border border-primary-foreground/30 md:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-menu" aria-label="Menu seluler" className="section-wrap flex max-h-[calc(100dvh-11.25rem)] flex-col gap-1 overflow-y-auto pb-5 md:hidden">
          <span className="px-3 pt-3 text-xs font-bold uppercase tracking-wider text-primary-foreground/70">Layanan</span>
          {serviceNavigation.map(service => <Link key={service.slug} href={`/layanan/${service.slug}`} onClick={close} className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-primary-foreground/10">{service.title}</Link>)}
          <Link href="/kemitraan" onClick={close} className="px-3 py-3 text-sm font-bold">Kemitraan</Link>
          <Link href="/faq" onClick={close} className="px-3 py-3 text-sm font-bold">FAQ</Link>
        </nav>}
      </div>
    </header>
    <nav aria-label="Navigasi cepat" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-lg md:hidden"><a href={waUrl} target="_blank" rel="noopener noreferrer" className="bottom-tab"><MessageCircle size={20} />WhatsApp</a><button type="button" className="bottom-tab" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => { setMenuOpen(!menuOpen); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><LayoutGrid size={20} />Layanan</button><Link href="/faq" onClick={close} className="bottom-tab"><CircleHelp size={20} />FAQ</Link><Link href="/tentang-kami" onClick={close} className="bottom-tab"><UserRound size={20} />Tentang Kami</Link></nav>
  </>
}
