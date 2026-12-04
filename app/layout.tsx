import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: "Palugada'inn - Konsultasi Dana, Kredit & Gadai Jabodetabek",
  description: "Palugada'inn membantu Anda membandingkan pilihan dana, kredit, dan gadai dari lembaga keuangan di Jabodetabek.",
  openGraph: { title: "Palugada'inn - Konsultasi Dana, Kredit & Gadai Jabodetabek", description: 'Satu pintu untuk dana, kredit, dan gadai. Konsultasi pilihan yang sesuai kebutuhan Anda.', type: 'website', locale: 'id_ID', images: ['/konsultasi.png'] },
}
export const viewport: Viewport = { themeColor: '#253446', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className="bg-background"><body className={`${jakarta.variable} font-sans antialiased`}>{children}</body></html>
}
