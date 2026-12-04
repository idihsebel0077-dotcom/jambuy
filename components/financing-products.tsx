import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export type FinancingProduct = {
  judul: string
  kategori: string
  urutan: number
  gambar: string
  deskripsi: string
  tautan: string
}

export function FinancingProducts({ products }: { products: FinancingProduct[] }) {
  return (
    <section id="layanan" className="scroll-mt-32 bg-secondary py-16 sm:py-20">
      <div className="section-wrap">
        <h2 className="text-balance text-center text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">Produk Pembiayaan</h2>
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {products.map((product) => {
            const applicationUrl = `https://wa.me/6285691442135?text=${encodeURIComponent(`Halo Palugada'inn, saya ingin berkonsultasi tentang ${product.judul}.`)}`
            const detailsAreExternal = product.tautan.startsWith('https://')
            return (
              <article key={product.judul} className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 text-card-foreground">
                <div className="flex items-center gap-4">
                  <Image src={product.gambar} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="text-sm leading-5">{product.kategori}</p>
                    <h3 className="text-xl font-extrabold leading-7 text-primary">{product.judul}</h3>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-sm leading-6 sm:text-base">{product.deskripsi}</p>
                <div className="mt-7 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                  <Link href={product.tautan} {...(detailsAreExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex min-h-12 items-center justify-center gap-1 whitespace-nowrap rounded border border-primary px-1 py-3 text-center text-sm font-bold text-primary transition-colors hover:bg-secondary">
                    Pelajari Produk <ChevronRight size={14} className="shrink-0" aria-hidden="true" />
                  </Link>
                  <a href={applicationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded bg-primary px-2 py-3 text-center text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90">Ajukan Sekarang</a>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mx-auto mt-5 max-w-4xl text-sm leading-6 text-muted-foreground">Ketersediaan, persyaratan, dan biaya tergantung profil Anda. Ketentuan lembaga berlaku. Kami dapat menerima komisi referral dari lembaga keuangan. Komisi tersebut tidak menambah biaya yang Anda bayar.</p>
      </div>
    </section>
  )
}
