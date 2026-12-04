'use client'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const faqs = [
  ['Apa beda gadai, kredit, dan pinjaman dana?', 'Gadai adalah menitipkan barang seperti emas, elektronik, atau kendaraan sebagai jaminan untuk mendapatkan dana; barang kembali saat ditebus. Kredit adalah mencicil pembelian barang atau kendaraan. Pinjaman dana adalah dana tunai dengan atau tanpa jaminan yang dibayar sesuai ketentuan lembaga.'],
  ['Apa beda bunga flat dan efektif?', 'Bunga flat dihitung dari pokok awal setiap bulan, sedangkan bunga efektif dihitung dari sisa pokok. Bunga flat dapat terlihat lebih kecil, tetapi total biayanya sering lebih besar. Selalu tanyakan total yang dibayar sampai lunas.'],
  ['Dokumen apa yang biasa dibutuhkan?', 'Umumnya KTP. Untuk kredit atau dana dengan jaminan BPKB, lembaga mungkin meminta KK, BPKB, STNK, dan bukti penghasilan. Untuk gadai biasanya KTP dan barang jaminan. Persyaratan pasti ditentukan lembaga; kirim dokumen hanya melalui kanal resmi lembaga.'],
  ['Berapa lama prosesnya?', 'Tergantung lembaga dan kelengkapan dokumen. Gadai umumnya lebih cepat, sedangkan kredit dan pinjaman dapat membutuhkan survei serta verifikasi. Kami tidak dapat menjanjikan waktu pencairan.'],
  ['Apakah pengajuan pasti disetujui?', 'Tidak. Keputusan sepenuhnya ada pada lembaga. Kami membantu menyiapkan pengajuan, bukan menjamin persetujuan.'],
  ['Bagaimana jika riwayat kredit (SLIK) kurang baik?', 'Riwayat kredit dapat memengaruhi persetujuan, dan kebijakan setiap lembaga berbeda. Gadai berbasis barang umumnya lebih sedikit bergantung pada riwayat kredit.'],
  ['Apa risiko jika telat bayar?', 'Keterlambatan dapat menimbulkan denda dan berdampak pada catatan SLIK sesuai jenis fasilitas dan ketentuan lembaga. Barang gadai dapat dilelang jika tidak ditebus, dan kendaraan yang dijaminkan dapat ditarik sesuai ketentuan jika terus menunggak.'],
  ['Kalau BPKB dijaminkan, kendaraan masih bisa dipakai?', 'Umumnya ya. BPKB ditahan lembaga dan kendaraan tetap dipakai, tetapi tidak boleh dijual atau dialihkan dan biasanya wajib diasuransikan. Ketentuan lembaga berlaku.'],
  ['Bisa lunas lebih cepat?', 'Bisa, tetapi mungkin ada biaya atau penalti sesuai ketentuan lembaga. Tanyakan sebelum menandatangani perjanjian.'],
  ["Apakah saya membayar ke Palugada'inn?", 'Kami tidak pernah meminta transfer uang muka atau biaya admin. Tanyakan kepada kami mengenai ketentuan biaya konsultasi sebelum melanjutkan. Kami dapat menerima komisi referral dari lembaga keuangan yang tidak menambah biaya yang Anda bayar.'],
  ['Bagaimana cek legalitas lembaga?', 'Hubungi Kontak OJK 157 atau kunjungi ojk.go.id. Pastikan lembaga memiliki izin atau terdaftar sesuai ketentuan sebelum mengajukan.'],
  ['Apakah data saya aman?', 'Kami hanya meminta data minimal: nama, nomor WhatsApp, kebutuhan, dan perkiraan nominal sesuai Kebijakan Privasi. Dokumen resmi diajukan melalui kanal resmi lembaga. Jangan pernah membagikan OTP, PIN, atau kata sandi kepada siapa pun.'],
]
export function Faq() { return <Accordion className="w-full">{faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question} className="border-b border-border"><AccordionTrigger className="min-h-16 items-center gap-5 py-5 text-base font-bold hover:no-underline">{question}</AccordionTrigger><AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion> }
