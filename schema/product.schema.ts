import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
const MultipleFilesSchema = z
  .array(
    z
      .any()
      .refine(
        (file) => file instanceof File || typeof file === 'string',
        { message: 'Invalid file format' }
      )
      .refine(
        (file) =>
          typeof file === 'string' ||
          ACCEPTED_FILE_TYPES.includes(file.type),
        { message: 'Unsupported file type' }
      )
  )
  .nullable()
  .optional();

export const ProductSchema = z.object({
  name: z.string().min(3).max(500),
  code: z.string().min(3),
  details: z.string().min(3),
  category: z.string().min(2),
  specialCategory: z.string().min(2),
  price: z.string().optional(),
  discountedPrice: z.string().nullable().optional(),
  saveUpTo: z.string().nullable().optional(),
  images: MultipleFilesSchema,
})

export type PackageFromType = z.infer<typeof ProductSchema>
export const packageResolver = zodResolver(ProductSchema)