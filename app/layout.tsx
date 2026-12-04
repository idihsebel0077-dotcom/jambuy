import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
export const metadata: Metadata = { title: "Palugada'inn - Konsultasi Dana, Kredit & Gadai Jabodetabek", description: "Palugada'inn membantu Anda memahami pilihan dana, kredit, dan gadai di Jabodetabek.", openGraph: { title: "Palugada'inn - Konsultasi Dana, Kredit & Gadai Jabodetabek", description: 'Satu pintu untuk dana, kredit, dan gadai.', type: 'website', locale: 'id_ID' } }
export const viewport: Viewport = { themeColor: '#253446', colorScheme: 'light' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id" className="bg-background"><body className={`${jakarta.variable} font-sans antialiased`}><SiteHeader />{children}<SiteFooter /></body></html> }
