import Image from 'next/image'
import { ArrowDown, ClipboardCheck, FileSearch, MessageCircle } from 'lucide-react'
import { WhatsAppButton } from '@/components/site-sections'

type Partner = { nama: string; logo: string; deskripsi: string }

export function PartnershipPage({ partners }: { partners: Partner[] }) {
  const steps = [
    { icon: MessageCircle, title: 'Ceritakan kebutuhan', text: 'Mulai dengan konsultasi agar kami memahami tujuan dan kondisi Anda.' },
    { icon: FileSearch, title: 'Kenali pilihan', text: 'Kami bantu menjelaskan opsi dan persyaratan dari mitra yang sesuai.' },
    { icon: ClipboardCheck, title: 'Lanjutkan pengajuan', text: 'Siapkan dokumen dan ajukan melalui proses lembaga terkait dengan pendampingan kami.' },
  ]

  return (
    <main>
      <section className="bg-secondary py-16 sm:py-24 lg:py-28">
        <div className="section-wrap grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
          <div>
            <p className="section-label">KEMITRAAN PALUGADA&apos;INN</p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-primary sm:text-6xl">Bersama mitra, mencari solusi yang tepat.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">Setiap kebutuhan keuangan berbeda. Palugada&apos;inn hadir sebagai penghubung antara Anda dan mitra kami, untuk membantu Anda memahami pilihan sebelum melangkah.</p>
            <a href="#mitra-kami" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">Kenali mitra kami <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <div className="border-l-4 border-accent bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Satu langkah lebih jelas</p>
            <p className="mt-5 text-balance text-2xl font-bold leading-snug sm:text-3xl">Anda bercerita, kami bantu arahkan.</p>
            <p className="mt-5 text-sm leading-7 text-primary-foreground/80">Dari konsultasi awal hingga memahami proses pengajuan, kami siap mendampingi Anda dengan informasi yang transparan.</p>
          </div>
        </div>
      </section>

      <section id="mitra-kami" className="scroll-mt-32 py-16 sm:py-24">
        <div className="section-wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><p className="section-label">MITRA KAMI</p><h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Terhubung dengan pilihan yang lebih luas.</h2></div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">Kami bekerja sama dengan mitra berikut untuk membantu Anda mengenal pilihan solusi keuangan.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {partners.map((partner) => (
              <article key={partner.nama} className="flex flex-col border border-border bg-card text-card-foreground">
                <div className="flex h-48 items-center justify-center bg-secondary p-6">
                  <Image src={partner.logo} alt={`Logo ${partner.nama}`} width={220} height={140} className="max-h-32 w-auto max-w-48 object-contain" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <h3 className="text-xl font-extrabold">{partner.nama}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">{partner.deskripsi}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-24">
        <div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><p className="section-label">CARA KERJA</p><h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Pendampingan yang dimulai dari Anda.</h2><p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">Kami membantu Anda memahami perjalanan pengajuan, selangkah demi selangkah.</p></div>
          <div className="flex flex-col">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-5 border-b border-border py-6 first:pt-0 last:border-0">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><Icon size={22} aria-hidden="true" /></span>
                <div><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="section-wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div><h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Mulai dari percakapan.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/80">Bingung memilih? Ceritakan kebutuhan Anda dan mari cari tahu pilihan yang tersedia bersama kami.</p><p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/80">Palugada&apos;inn adalah perantara, bukan lembaga keuangan. Persetujuan dan pencairan sepenuhnya menjadi keputusan lembaga terkait.</p></div>
          <WhatsAppButton mint>Mulai konsultasi</WhatsAppButton>
        </div>
      </section>
    </main>
  )
}
