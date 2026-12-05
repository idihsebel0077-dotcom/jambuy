import Image from 'next/image'

const steps = [
  { title: 'Konsultasi', description: 'Ceritakan kebutuhan via WhatsApp.', image: '/layanan/langkah-konsultasi.png', alt: 'Mengetik pesan melalui ponsel' },
  { title: 'Pilih Opsi', description: 'Bandingkan pilihan yang sesuai.', image: '/layanan/langkah-pilih.png', alt: 'Dua orang mendiskusikan dokumen' },
  { title: 'Ajukan ke Lembaga', description: 'Proses resmi langsung ke lembaga.', image: '/layanan/langkah-ajukan.png', alt: 'Petugas memeriksa dokumen kendaraan' },
  { title: 'Pantau Prosesnya', description: 'Kami dampingi sampai selesai.', image: '/layanan/langkah-pantau.png', alt: 'Tangan menerima kunci kendaraan' },
]

export function ServiceSteps() {
  return <section className="bg-secondary py-16 sm:py-24"><div className="section-wrap"><p className="section-label">CARA MENGAJUKAN</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">Empat langkah untuk memulai</h2><div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">{steps.map((step, index) => <article key={step.title}><Image src={step.image} alt={step.alt} width={480} height={480} className="aspect-square w-full rounded-xl object-cover" /><div className="mt-5 flex items-start gap-3"><span className="text-sm font-bold text-muted-foreground">0{index + 1}</span><div><h3 className="text-base font-bold sm:text-lg">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p></div></div></article>)}</div><p className="mt-8 text-sm leading-6 text-muted-foreground">Ajukan satu per satu setelah konsultasi; pengajuan berulang ke banyak lembaga sekaligus dapat memengaruhi penilaian.</p></div></section>
}
