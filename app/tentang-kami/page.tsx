import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { VisionMission } from '@/components/vision-mission'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: "Tentang Kami | Palugada'inn",
  description: "Kenali Palugada'inn, jasa konsultasi dan perantara di bidang keuangan retail di Jabodetabek.",
  openGraph: {
    title: "Tentang Kami | Palugada'inn",
    description: "Mengenal Palugada'inn, visi, dan misi kami.",
    type: 'website',
    locale: 'id_ID',
  },
}

export default async function AboutPage() {
  const entry = await cms.getEntry('tentangKami', 'profil')
  if (!entry) notFound()
  const { paragrafPertama, paragrafKedua, visi, misi } = entry.data

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-secondary text-foreground">
        <Image src="/tentang-kami-latar.png" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/75" />
        <div className="section-wrap grid min-h-[34rem] items-center gap-10 py-20 md:grid-cols-[.9fr_1.4fr] md:gap-16 lg:py-28">
          <div>
            <h1 className="text-balance text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-primary sm:text-6xl lg:text-7xl"><span className="block italic">Tentang</span><span className="block">Palugada&apos;inn</span></h1>
            <div aria-hidden="true" className="mt-5 h-2 w-32 bg-accent sm:w-48" />
          </div>
          <div className="flex max-w-3xl flex-col gap-5 text-base leading-8 text-foreground sm:text-lg">
            <p>{paragrafPertama}</p>
            <p>{paragrafKedua}</p>
          </div>
        </div>
      </section>
      <VisionMission vision={visi} missions={misi} />
    </main>
  )
}
