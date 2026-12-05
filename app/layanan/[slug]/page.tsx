import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServicePage } from '@/components/service-page'
import { ServiceDetailPage } from '@/components/service-detail-page'
import { cms } from '@/lib/cms'
import { services } from '@/lib/site-data'
import { serviceNavigation } from '@/lib/navigation'

export function generateStaticParams() {
  return [...services, ...serviceNavigation].map(service => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const content = await cms.getEntry('layanan', slug)
  if (content) {
    const title = `${content.data.judul} | Palugada'inn`
    const description = `Konsultasi ${content.data.judul.toLowerCase()} melalui ${content.data.lembaga} bersama Palugada'inn di Jabodetabek.`
    return { title, description, openGraph: { title, description, locale: 'id_ID', type: 'website' } }
  }
  const navigationItem = serviceNavigation.find(item => item.slug === slug)
  if (navigationItem) return { title: `${navigationItem.title} | Palugada'inn` }
  const service = services.find(item => item.slug === slug)
  if (!service) return {}
  const title = `${service.title} | Palugada'inn`
  const description = `Konsultasi ${service.title.toLowerCase()} melalui ${service.lender} bersama Palugada'inn di Jabodetabek.`
  return { title, description, openGraph: { title, description, locale: 'id_ID', type: 'website' } }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const content = await cms.getEntry('layanan', slug)
  if (content) return <ServiceDetailPage service={content.data} />
  const navigationItem = serviceNavigation.find(item => item.slug === slug)
  if (navigationItem) return <main className="section-wrap min-h-[40vh] py-16"><h1 className="text-3xl font-extrabold tracking-tight">{navigationItem.title}</h1></main>
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  return <ServicePage service={service} />
}
