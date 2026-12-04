import { Home } from '@/components/home'

export default function Page() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: "Palugada'inn", description: 'Perantara referral dan konsultasi dana, kredit, dan gadai.', telephone: '+6285691442135', areaServed: 'Jabodetabek' }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><Home /></>
}
