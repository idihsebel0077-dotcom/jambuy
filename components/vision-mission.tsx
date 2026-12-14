'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function VisionMission({ vision, missions }: { vision: string; missions: string[] }) {
  const [activeMission, setActiveMission] = useState(0)

  return (
    <section aria-label="Visi dan misi" className="bg-secondary py-16 text-foreground sm:py-20 lg:py-24">
      <div className="section-wrap grid gap-5 min-[480px]:grid-cols-2 sm:gap-8">
        <div className="flex min-h-72 flex-col items-center justify-center gap-5 border-l-4 border-accent bg-card px-6 py-10 text-center text-card-foreground shadow-lg sm:min-h-96 sm:px-10">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Visi</h2>
          <p className="max-w-lg text-base font-medium leading-relaxed sm:text-xl">{vision}</p>
        </div>
        <div className="flex min-h-72 flex-col items-center justify-center gap-5 border-l-4 border-accent bg-card px-6 py-10 text-center text-card-foreground shadow-lg sm:min-h-96 sm:px-10">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Misi</h2>
          <p aria-live="polite" aria-atomic="true" className="max-w-lg text-base font-medium leading-relaxed sm:text-xl">{missions[activeMission]}</p>
          <div className="flex items-center gap-4" aria-label="Navigasi misi">
            <button type="button" aria-label="Misi sebelumnya" disabled={activeMission === 0} onClick={() => setActiveMission(index => index - 1)} className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={20} aria-hidden="true" /></button>
            <span aria-label={`Misi ${activeMission + 1} dari ${missions.length}`} className="min-w-10 text-center text-sm font-bold">{activeMission + 1}/{missions.length}</span>
            <button type="button" aria-label="Misi berikutnya" disabled={activeMission === missions.length - 1} onClick={() => setActiveMission(index => index + 1)} className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
