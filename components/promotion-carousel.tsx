'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

export type Promotion = { nama: string; gambar: string; judul?: string; deskripsi?: string }

export function PromotionCarousel({ promotions }: { promotions: Promotion[] }) {
  const [viewportRef, embla] = useEmblaCarousel({ align: 'start', loop: promotions.length > 1 })
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const updateSelected = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap() % promotions.length)
  }, [embla, promotions.length])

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

  const slides = promotions.length === 2 ? [...promotions, ...promotions] : promotions

  return <section className="overflow-hidden py-10 sm:py-14" aria-label="Banner promosi untuk Anda" aria-roledescription="carousel" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false) }}>
    <div className="mx-auto w-[calc(100%-3rem)] max-w-[1050px] sm:w-[84%]">
      <h2 className="mb-6 text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">Pilihan untuk langkah Anda</h2>
      <div className="relative">
        <div className="overflow-hidden rounded-xl" ref={viewportRef}>
          <div className="-ml-4 flex touch-pan-y sm:-ml-8">
            {slides.map((promotion, index) => <article key={`${promotion.nama}-${index}`} className={`min-w-0 shrink-0 pl-4 sm:pl-8 ${promotions.length > 1 ? 'basis-[88%] sm:basis-[82%]' : 'basis-full'}`} role="group" aria-roledescription="slide" aria-label={`${index % promotions.length + 1} dari ${promotions.length}`}>
              <div className="relative aspect-[1.8] overflow-hidden rounded-xl bg-primary text-primary-foreground sm:aspect-[2.65]">
                <Image src={promotion.gambar} alt={promotion.judul ? '' : promotion.nama} fill sizes="(max-width: 640px) 88vw, 82vw" className="object-cover" unoptimized />
                {(promotion.judul || promotion.deskripsi) && <div className="absolute inset-0 flex items-center bg-gradient-to-r from-primary via-primary/80 to-transparent py-4 pl-16 pr-4 sm:py-5 sm:pl-20 sm:pr-8"><div className="max-w-[90%] sm:max-w-[75%] lg:max-w-[60%]"><p className="text-xs font-extrabold uppercase tracking-[.15em] text-accent">Palugada&apos;inn</p>{promotion.judul && <h3 className="mt-2 text-balance text-lg font-extrabold leading-tight sm:text-2xl lg:mt-3 lg:text-4xl">{promotion.judul}</h3>}{promotion.deskripsi && <p className="mt-2 text-sm leading-5 lg:mt-3 lg:text-base lg:leading-6">{promotion.deskripsi}</p>}</div></div>}
              </div>
            </article>)}
          </div>
        </div>
        {promotions.length > 1 && <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-2 sm:px-4" aria-label="Kontrol banner">
          <button type="button" onClick={() => embla?.scrollPrev()} aria-label="Banner sebelumnya" className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-background/50 bg-background/80 text-primary shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-12"><ChevronLeft size={24} strokeWidth={1.75} /></button>
          <button type="button" onClick={() => embla?.scrollNext()} aria-label="Banner berikutnya" className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-background/50 bg-background/80 text-primary shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-12"><ChevronRight size={24} strokeWidth={1.75} /></button>
        </div>}
      </div>
      {promotions.length > 1 && <div className="relative mt-5 flex items-center justify-center gap-3" aria-label="Pilih banner">
        {promotions.map((promotion, index) => <button key={`${promotion.nama}-${index}`} type="button" onClick={() => embla?.scrollTo(index)} aria-label={`Tampilkan banner ${index + 1}`} aria-current={selected === index ? 'true' : undefined} className={`size-3 rounded-full ${selected === index ? 'bg-primary' : 'bg-border'}`} />)}
        <span className="sr-only" aria-live="polite">Banner {selected + 1} dari {promotions.length}</span>
        <button type="button" onClick={() => setPaused(!paused)} className="sr-only focus:not-sr-only focus:absolute focus:right-0 focus:inline-flex focus:items-center focus:gap-2 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground" aria-label={paused ? 'Putar otomatis banner' : 'Jeda putar otomatis banner'}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? 'Putar' : 'Jeda'}</button>
      </div>}
    </div>
  </section>
}
