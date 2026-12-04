'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'

export type Promotion = { nama: string; gambar: string; judul?: string; deskripsi?: string }

export function PromotionCarousel({ promotions }: { promotions: Promotion[] }) {
  const [viewportRef, embla] = useEmblaCarousel({ align: 'start', loop: promotions.length > 1 })
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const updateSelected = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap())
  }, [embla])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!embla) return
    updateSelected()
    embla.on('select', updateSelected).on('reInit', updateSelected)
    return () => { embla.off('select', updateSelected).off('reInit', updateSelected) }
  }, [embla, updateSelected])

  useEffect(() => {
    if (!embla || promotions.length < 2 || paused || interacting || reducedMotion) return
    const timer = window.setInterval(() => {
      if (embla.canScrollNext()) embla.scrollNext()
      else embla.scrollTo(0)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [embla, promotions.length, paused, interacting, reducedMotion])

  if (!promotions.length) return null

  return <section className="overflow-hidden py-16" aria-label="Banner promosi untuk Anda" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false) }}>
    <div className="section-wrap">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="section-label">UNTUK ANDA</p><h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Pilihan untuk langkah Anda</h2></div>
        {promotions.length > 1 && <div className="flex items-center gap-2" aria-label="Kontrol banner">
          <button type="button" onClick={() => { if (!embla) return; if (embla.canScrollPrev()) embla.scrollPrev(); else embla.scrollTo(promotions.length - 1) }} aria-label="Banner sebelumnya" className="flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"><ArrowLeft size={19} /></button>
          <button type="button" onClick={() => { if (!embla) return; if (embla.canScrollNext()) embla.scrollNext(); else embla.scrollTo(0) }} aria-label="Banner berikutnya" className="flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"><ArrowRight size={19} /></button>
        </div>}
      </div>
      <div className="mt-8 overflow-hidden" ref={viewportRef}>
        <div className="flex touch-pan-y gap-5">
          {promotions.map((promotion, index) => <article key={`${promotion.nama}-${index}`} className={`relative min-w-0 shrink-0 overflow-hidden rounded-2xl bg-primary text-primary-foreground ${promotions.length > 1 ? 'basis-[90%] sm:basis-[80%]' : 'basis-full'}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} dari ${promotions.length}`}>
            <div className="relative aspect-[1.45] sm:aspect-[2.25]">
              <Image src={promotion.gambar} alt={promotion.judul ? '' : promotion.nama} fill sizes="(max-width: 640px) 90vw, 960px" className="object-cover" unoptimized />
              {(promotion.judul || promotion.deskripsi) && <div className="absolute inset-0 flex items-end bg-gradient-to-r from-primary via-primary/80 to-transparent p-6 sm:items-center sm:p-10"><div className="max-w-[75%] sm:max-w-[52%]"><p className="text-xs font-extrabold uppercase tracking-[.15em] text-accent">Palugada&apos;inn</p>{promotion.judul && <h3 className="mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-4xl">{promotion.judul}</h3>}{promotion.deskripsi && <p className="mt-3 text-sm leading-6 sm:text-base">{promotion.deskripsi}</p>}</div></div>}
            </div>
          </article>)}
        </div>
      </div>
      {promotions.length > 1 && <div className="mt-5 flex items-center justify-between gap-4"><div className="flex items-center gap-2" aria-label="Pilih banner">{promotions.map((promotion, index) => <button key={`${promotion.nama}-${index}`} type="button" onClick={() => embla?.scrollTo(index)} aria-label={`Tampilkan banner ${index + 1}`} aria-current={selected === index ? 'true' : undefined} className={`h-2 rounded-full transition-all ${selected === index ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground'}`} />)}</div><button type="button" onClick={() => setPaused(!paused)} className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground" aria-label={paused ? 'Putar otomatis banner' : 'Jeda putar otomatis banner'}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? 'Putar' : 'Jeda'}</button></div>}
    </div>
  </section>
}
