import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

export const PackageSchema = z.object({
  title: z.string().min(3).max(500),
  packageType: z.string().min(1, 'Select a type'),
  tags: z.array(z.string()).optional(),

  // Location & Duration
  country: z.string().min(1, 'Country required'),
  places: z.array(z.string()),
  duration: z.string().min(1, 'Duration required'),

  // Pricing
  startPrice: z.coerce.number().optional().nullable(),
  discountedPrice: z.coerce.number().optional().nullable(),
  proposalPrice: z.coerce.number().optional().nullable(),
  numberOfPersons: z.string().optional().nullable(),
  note: z.string().optional().nullable(),

  // Hotel & Policies
  hotelName: z.string().optional(),
  roomPerPerson: z.string().optional(),
  numberOfNights: z.string().optional(),
  hotelBenefits: z.string().optional(),
  numberOfStar: z.string().optional(),
  refundable: z.string().optional(),
  refundNote: z.string().optional(),
})

export type PackageFromType = z.infer<typeof PackageSchema>
export const packageResolver = zodResolver(PackageSchema)


export type PackageFormValues = PackageFromType & {
  itinerary: { days: number; details: string }[]
  inclusion: { days: number; details: string }[]
  exclusion: { days: number; details: string }[]
  bookingTerms: { days: number; details: string }[]
  requirements: { days: number; details: string }[]
}