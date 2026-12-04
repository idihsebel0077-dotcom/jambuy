import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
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
