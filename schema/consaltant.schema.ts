import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const consaltantSchema = z.object({
    name: z
        .string({
            error: 'Name is required',
        })
        .min(2, 'Name must be at least 2 characters'),
    email: z
        .string({
            error: 'Email is required',
        })
        .email('Please enter a valid email address'),
    phone: z
        .string({
            error: 'Phone number is required',
        })
        .min(10, 'Please enter a valid phone number'),
})

export type consaltantFromType = z.infer<typeof consaltantSchema>
export const consaltantResolver = zodResolver(consaltantSchema)