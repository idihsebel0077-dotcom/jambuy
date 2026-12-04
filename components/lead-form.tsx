'use client'

import { useState } from 'react'
import { ArrowUpRight, LockKeyhole } from 'lucide-react'

export function LeadForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [need, setNeed] = useState('')
  const [amount, setAmount] = useState('')
  const [consent, setConsent] = useState(false)
  const message = `Halo Palugada'inn, saya ingin konsultasi.\nNama: ${name.trim()}\nNomor WhatsApp: ${phone.trim()}\nKebutuhan: ${need}\nPerkiraan nominal: ${amount.trim()}`
  const inputClass = 'mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/10'
  return <form className="rounded-2xl bg-background p-6 shadow-sm sm:p-8" onSubmit={(event) => { event.preventDefault(); window.open(`https://wa.me/6285691442135?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer') }}>
    <div className="mb-6"><h3 className="text-xl font-extrabold">Ceritakan kebutuhan Anda</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Isi singkat, lalu lanjutkan percakapan melalui WhatsApp.</p></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-bold">Nama <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} autoComplete="name" placeholder="Nama Anda" /></label>
      <label className="text-sm font-bold">Nomor WhatsApp <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" autoComplete="tel" pattern="[0-9+() .-]{8,20}" title="Masukkan nomor WhatsApp yang valid" placeholder="08xx xxxx xxxx" /></label>
      <label className="text-sm font-bold">Kebutuhan <select className={inputClass} value={need} onChange={(e) => setNeed(e.target.value)} required><option value="">Pilih kebutuhan</option><option>Kredit/Pinjaman</option><option>Gadai</option><option>Belum yakin</option></select></label>
      <label className="text-sm font-bold">Perkiraan nominal <input className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} required maxLength={40} inputMode="numeric" placeholder="Contoh: Rp10.000.000" /></label>
    </div>
    <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-muted-foreground"><input className="mt-1 size-4 shrink-0 accent-primary" type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>Saya setuju data di atas digunakan untuk menghubungi saya terkait pertanyaan ini sesuai <a className="font-bold text-primary underline" href="/kebijakan-privasi">Kebijakan Privasi</a>.</span></label>
    <button type="submit" className="mt-6 flex min-h-13 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-4 text-sm font-bold text-primary-foreground transition hover:opacity-90">Lanjut ke WhatsApp <ArrowUpRight size={17} /></button>
    <p className="mt-4 flex items-start justify-center gap-2 text-xs leading-5 text-muted-foreground"><LockKeyhole size={15} className="mt-0.5 shrink-0" /> Jangan kirim foto KTP, dokumen, PIN, atau OTP melalui formulir ini.</p>
  </form>
}
