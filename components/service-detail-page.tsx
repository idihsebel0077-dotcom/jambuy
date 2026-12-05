import Image from 'next/image'
import { ArrowDown, BadgeCheck, Check, CircleDollarSign, Clock3, ShieldCheck } from 'lucide-react'
import { CheckList, SectionHeading, WhatsAppButton } from '@/components/site-sections'
import { ServiceSteps } from '@/components/service-steps'
import { Faq } from '@/components/faq'

type ServiceContent = {
  judul: string
  lembaga: string
  headline: string
  headlineTebal: string
  gambarHero: string
  altHero: string
  manfaat: string[]
  alasan: { judul: string; deskripsi: string }[]
  ajakan: string
  profil: string[]
  judulJaminan: string
  jaminan: string[]
  dokumen: string[]
  faq?: { pertanyaan: string; jawaban: string }[]
}

export function ServiceDetailPage({ service }: { service: ServiceContent }) {
  const icons = [CircleDollarSign, Clock3, BadgeCheck]

  return (
    <main>
      <section className="bg-secondary py-12 sm:py-20"><div className="section-wrap grid items-center gap-10 md:grid-cols-2 lg:gap-16"><div><p className="section-label">{service.judul} · {service.lembaga}</p><h1 className="mt-5 max-w-2xl text-balance text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">{service.headline}{' '}<strong className="font-extrabold">{service.headlineTebal}</strong></h1><ul className="mt-7 flex flex-col gap-3">{service.manfaat.map(item => <li key={item} className="flex items-start gap-3 text-base leading-6"><Check size={19} className="mt-0.5 shrink-0 text-[#347457]" aria-hidden="true" />{item}</li>)}</ul><div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton>Konsultasi Sekarang</WhatsAppButton><a href="#syarat" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-primary px-6 py-3 text-sm font-bold">Lihat Syarat <ArrowDown size={16} aria-hidden="true" /></a></div><p className="mt-6 text-sm leading-6 text-muted-foreground">Palugada&apos;inn adalah perantara referral, bukan pemberi pinjaman.</p></div><Image src={service.gambarHero} alt={service.altHero} width={1200} height={800} priority className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[5/4]" /></div></section>
      <div className="border-b border-border bg-background py-5"><div className="section-wrap flex items-center justify-center gap-3 text-center text-sm leading-6"><ShieldCheck size={21} className="shrink-0 text-primary" aria-hidden="true" /><p>{service.lembaga} berizin dan diawasi oleh <strong>Otoritas Jasa Keuangan</strong>.</p></div></div>
      <section className="py-16 sm:py-24"><div className="section-wrap"><SectionHeading label="KENAPA PILIH" title={`Mengenal pilihan ${service.lembaga}`} /><div className="mt-10 grid gap-5 md:grid-cols-3">{service.alasan.map((item, index) => { const Icon = icons[index % icons.length]; return <article key={item.judul} className="rounded-xl border border-border p-7"><Icon size={28} className="text-[#347457]" aria-hidden="true" /><h3 className="mt-7 text-xl font-bold tracking-tight">{item.judul}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.deskripsi}</p></article> })}</div><p className="mt-6 text-sm leading-6 text-muted-foreground">Informasi produk dapat berubah. Nilai, tenor, biaya, ketersediaan, dan persetujuan mengikuti ketentuan serta penilaian lembaga.</p></div></section>
      <section className="bg-accent py-10 text-accent-foreground"><div className="section-wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><h2 className="max-w-3xl text-balance text-2xl font-bold sm:text-3xl">{service.ajakan}</h2><WhatsAppButton>Chat WhatsApp</WhatsAppButton></div></section>
      <ServiceSteps />
      <section id="syarat" className="scroll-mt-32 py-16 sm:py-24"><div className="section-wrap"><SectionHeading label="SYARAT PENGAJUAN" title="Yang perlu dipersiapkan" text="Persyaratan bersifat umum. Ketentuan dan penilaian akhir ditetapkan oleh lembaga." /><div className="mt-10 grid gap-5 md:grid-cols-2"><div className="rounded-xl border border-border p-7"><h3 className="mb-6 text-xl font-bold">Profil Pemohon</h3><CheckList items={service.profil} /></div><div className="rounded-xl border border-border p-7"><h3 className="mb-6 text-xl font-bold">{service.judulJaminan}</h3><CheckList items={service.jaminan} /></div></div></div></section>
      <section className="bg-secondary py-16 sm:py-24"><div className="section-wrap"><SectionHeading label="DOKUMEN" title="Siapkan dokumen Anda" text="Dokumen diserahkan melalui kanal resmi lembaga, bukan melalui situs ini." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{service.dokumen.map(item => <div key={item} className="flex items-start gap-3 rounded-xl bg-background p-5 text-sm font-bold leading-6"><Check size={20} className="shrink-0 text-[#347457]" aria-hidden="true" />{item}</div>)}</div><p className="mt-5 text-sm leading-6 text-muted-foreground">Dokumen dapat berbeda sesuai produk dan profil Anda. Jangan bagikan PIN, OTP, atau kata sandi kepada siapa pun.</p></div></section>
      {service.faq && <section className="py-16 sm:py-24"><div className="section-wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><SectionHeading label="PERTANYAAN UMUM" title={`Seputar ${service.judul}`} /><Faq items={service.faq.map(item => [item.pertanyaan, item.jawaban])} /></div></section>}
      <section className="bg-primary bg-cover bg-center py-20 text-primary-foreground sm:py-28" style={{ backgroundImage: "linear-gradient(rgba(37, 52, 70, 0.84), rgba(37, 52, 70, 0.84)), url('/layanan/penutup.png')" }}><div className="section-wrap flex flex-col items-start gap-5"><p className="text-sm font-bold uppercase tracking-widest text-accent">MULAI KONSULTASI</p><h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">Langkah yang tepat dimulai dari percakapan.</h2><p className="max-w-xl text-base leading-7 text-primary-foreground">Konsultasikan kebutuhan Anda bersama Palugada&apos;inn.</p><WhatsAppButton mint>Chat WhatsApp</WhatsAppButton></div></section>
    </main>
  )
}
