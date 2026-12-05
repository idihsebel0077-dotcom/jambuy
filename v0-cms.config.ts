import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    tentangKami: defineCollection({
      label: 'Tentang Kami',
      body: false,
      titleField: 'judul',
      schema: z.object({
        judul: z.string().min(1),
        paragrafPertama: fields.textarea(),
        paragrafKedua: fields.textarea(),
        visi: fields.textarea(),
        misi: z.array(z.string().min(1)).min(1),
      }),
    }),
    layanan: defineCollection({
      label: 'Halaman Layanan',
      body: false,
      titleField: 'judul',
      schema: z.object({
        judul: z.string().min(1),
        lembaga: z.string().min(1),
        headline: z.string().min(1),
        headlineTebal: z.string().min(1),
        gambarHero: fields.image(),
        altHero: z.string().min(1),
        faq: z.array(z.object({ pertanyaan: z.string().min(1), jawaban: fields.textarea() })).optional(),
        manfaat: z.array(z.string().min(1)).min(1),
        alasan: z.array(z.object({ judul: z.string().min(1), deskripsi: fields.textarea() })).min(1),
        ajakan: fields.textarea(),
        profil: z.array(z.string().min(1)).min(1),
        judulJaminan: z.string().min(1),
        jaminan: z.array(z.string().min(1)).min(1),
        dokumen: z.array(z.string().min(1)).min(1),
      }),
    }),
    mitra: defineCollection({
      label: 'Mitra Kemitraan',
      body: false,
      titleField: 'nama',
      schema: z.object({
        nama: z.string().min(1),
        urutan: z.number().int().min(1),
        logo: fields.image(),
        deskripsi: fields.textarea(),
      }),
    }),
    produk: defineCollection({
      label: 'Produk Pembiayaan',
      body: false,
      titleField: 'judul',
      schema: z.object({
        judul: z.string().min(1),
        kategori: z.string().min(1),
        urutan: z.number().int().min(1),
        gambar: fields.image(),
        deskripsi: fields.textarea(),
        tautan: z.string().min(1),
      }),
    }),
    promosi: defineCollection({
      label: 'Banner Untuk Anda',
      body: false,
      titleField: 'nama',
      schema: z.object({
        nama: z.string().min(1),
        urutan: z.number().int().min(1).max(5),
        gambar: fields.image().optional(),
        judul: z.string().optional(),
        deskripsi: fields.textarea().optional(),
      }),
    }),
  },
})
