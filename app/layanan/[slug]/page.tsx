import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServicePage } from '@/components/service-page'
import { services } from '@/lib/site-data'

export function generateStaticParams() { return services.map(service => ({ slug: service.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const service = services.find(item => item.slug === slug); if (!service) return {}; const title = `${service.title} | Palugada'inn`; const description = `Konsultasi ${service.title.toLowerCase()} melalui ${service.lender} bersama Palugada'inn di Jabodetabek.`; return { title, description, openGraph: { title, description, locale: 'id_ID', type: 'website' } } }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const service = services.find(item => item.slug === slug); if (!service) notFound(); return <ServicePage service={service} /> }
