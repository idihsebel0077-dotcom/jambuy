'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function VisionMission({ vision, missions }: { vision: string; missions: string[] }) {
  const [activeMission, setActiveMission] = useState(0)

  return (
    <section aria-label="Visi dan misi" className="bg-primary py-16 text-primary-foreground sm:py-20 lg:py-24">
      <div className="section-wrap flex flex-col gap-14 sm:gap-20">
        <div className="grid gap-5 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Visi</h2>
          <p className="max-w-3xl text-xl font-bold leading-relaxed sm:text-2xl">{vision}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Misi</h2>
          <div className="flex min-w-0 flex-col items-start gap-8">
            <p aria-live="polite" aria-atomic="true" className="min-h-24 max-w-3xl text-xl font-bold leading-relaxed sm:min-h-20 sm:text-2xl">{missions[activeMission]}</p>
            <div className="flex items-center gap-4 self-end" aria-label="Navigasi misi">
              <button type="button" aria-label="Misi sebelumnya" disabled={activeMission === 0} onClick={() => setActiveMission(index => index - 1)} className="flex size-11 items-center justify-center rounded-md bg-background text-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
              <span aria-label={`Misi ${activeMission + 1} dari ${missions.length}`} className="min-w-10 text-center text-sm font-bold">{activeMission + 1}/{missions.length}</span>
              <button type="button" aria-label="Misi berikutnya" disabled={activeMission === missions.length - 1} onClick={() => setActiveMission(index => index + 1)} className="flex size-11 items-center justify-center rounded-md bg-background text-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
