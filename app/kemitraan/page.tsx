import type { Metadata } from 'next'
import { PartnershipPage } from '@/components/partnership-page'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: "Kemitraan | Palugada'inn",
  description: "Kenali mitra Palugada'inn: BFI Finance, Adira Finance, dan Pegadaian, serta bagaimana kami mendampingi proses pengajuan Anda.",
  openGraph: {
    title: "Kemitraan | Palugada'inn",
    description: 'Kenali mitra kami dan proses pendampingan solusi keuangan Anda.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default async function KemitraanPage() {
  const entries = await cms.getEntries('mitra')
  const partners = entries.sort((a, b) => a.data.urutan - b.data.urutan).map(({ data }) => data)
  return <PartnershipPage partners={partners} />
}
