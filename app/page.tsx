import { Home } from '@/components/home'
import { cms } from '@/lib/cms'

export default async function Page() {
  const [entries, productEntries] = await Promise.all([
    cms.getEntries('promosi'),
    cms.getEntries('produk'),
  ])
  const products = productEntries.sort((a, b) => a.data.urutan - b.data.urutan).map(({ data }) => data)
  const promotions = entries
    .sort((a, b) => a.data.urutan - b.data.urutan)
    .slice(0, 5)
    .filter((entry) => entry.data.gambar?.trim())
    .map(({ data }) => ({ ...data, gambar: data.gambar!.trim() }))
  const structuredData = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: "Palugada'inn", description: 'Perantara referral dan konsultasi dana, kredit, dan gadai.', telephone: '+6285691442135', areaServed: 'Jabodetabek' }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><Home promotions={promotions} products={products} /></>
}
