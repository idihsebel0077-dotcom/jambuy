import { ArrowDown, Check, FileCheck2, FileSearch, HeartHandshake, Scale } from 'lucide-react'
import { CheckList, CtaBand, SectionHeading, Steps, TrustLine, WhatsAppButton } from '@/components/site-sections'

type ServiceContent = {
  judul: string
  lembaga: string
  headline: string
  manfaat: string[]
  alasan: { judul: string; deskripsi: string }[]
  ajakan: string
  profil: string[]
  judulJaminan: string
  jaminan: string[]
  dokumen: string[]
}

export function ServiceDetailPage({ service }: { service: ServiceContent }) {
  const icons = [Scale, FileSearch, HeartHandshake]

  return (
    <main>
      <section className="bg-secondary py-16 sm:py-20">
        <div className="section-wrap grid items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="section-label">{service.judul} · MELALUI {service.lembaga.toUpperCase()}</p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{service.headline}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">Palugada&apos;inn membantu Anda mengenali pilihan melalui <strong className="text-foreground">{service.lembaga}</strong>. Kami adalah perantara referral, bukan pemberi pinjaman.</p>
            <ul className="mt-6 flex flex-col gap-3">{service.manfaat.map(item => <li key={item} className="flex items-start gap-3 text-sm font-bold leading-6"><Check size={19} className="mt-0.5 shrink-0 text-[#347457]" aria-hidden="true" />{item}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton>Konsultasi Sekarang</WhatsAppButton><a href="#syarat" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-primary px-6 py-3 text-sm font-extrabold">Lihat Syarat <ArrowDown size={16} aria-hidden="true" /></a></div>
          </div>
          <div className="flex min-h-64 flex-col justify-between rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10"><span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><FileCheck2 size={30} aria-hidden="true" /></span><div><p className="mt-10 text-sm font-bold text-primary-foreground/70">LANGKAH PERTAMA YANG LEBIH JELAS</p><p className="mt-3 max-w-sm text-2xl font-extrabold leading-tight">Pilihan dipahami. Keputusan di tangan Anda.</p></div></div>
        </div>
      </section>
      <TrustLine />
      <section className="py-20"><div className="section-wrap"><SectionHeading label="KENAPA LEWAT PALUGADA'INN" title="Lebih yakin menentukan langkah" text="Informasi yang jelas membantu Anda menentukan langkah dengan nyaman." /><div className="mt-10 grid gap-5 md:grid-cols-3">{service.alasan.map((item, index) => { const Icon = icons[index % icons.length]; return <div key={item.judul} className="rounded-2xl border border-border bg-background p-7 shadow-sm"><span className="flex size-14 items-center justify-center rounded-xl bg-accent/20"><Icon size={25} aria-hidden="true" /></span><h3 className="mt-6 text-lg font-extrabold">{item.judul}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.deskripsi}</p></div> })}</div></div></section>
      <section className="bg-accent py-12 text-accent-foreground"><div className="section-wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><h2 className="max-w-3xl text-balance text-2xl font-extrabold sm:text-3xl">{service.ajakan}</h2><WhatsAppButton>Chat WhatsApp</WhatsAppButton></div></section>
      <Steps />
      <section id="syarat" className="scroll-mt-32 py-20"><div className="section-wrap"><SectionHeading label="SYARAT PENGAJUAN" title="Persiapkan langkah Anda" text="Persyaratan berikut bersifat umum. Ketentuan dan penilaian akhir ditetapkan oleh lembaga." /><div className="mt-10 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-border p-7"><h3 className="mb-6 text-xl font-extrabold">Profil Pemohon</h3><CheckList items={service.profil} /></div><div className="rounded-2xl border border-border p-7"><h3 className="mb-6 text-xl font-extrabold">{service.judulJaminan}</h3><CheckList items={service.jaminan} /></div></div></div></section>
      <section className="bg-secondary py-20"><div className="section-wrap"><SectionHeading label="DOKUMEN" title="Dokumen yang mungkin dibutuhkan" text="Siapkan sesuai kebutuhan. Dokumen diserahkan hanya melalui kanal resmi lembaga, bukan melalui situs ini." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{service.dokumen.map(item => <div key={item} className="flex items-start gap-3 rounded-xl bg-background p-5 text-sm font-bold leading-6"><Check size={20} className="shrink-0 text-[#347457]" aria-hidden="true" />{item}</div>)}</div><p className="mt-5 text-sm leading-6 text-muted-foreground">Daftar ini bersifat umum dan dapat berbeda sesuai produk dan profil Anda. Persetujuan dan pencairan sepenuhnya ditentukan oleh lembaga.</p></div></section>
      <CtaBand />
    </main>
  )
}
