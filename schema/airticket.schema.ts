import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const airTicketSchema = z.object({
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

    ticketType: z.enum(['ONE_WAY', 'ROUND_TRIP'], {
        error: 'Ticket type is required',
    }),

    flyingFrom: z.string({
        error: 'Flying from is required',
    }),

    flyingTo: z.string({
        error: 'Flying to is required',
    }),

    departingDate: z.string({
        error: 'Departure date is required',
    }),

    adult: z.preprocess(
        (val) => {
            if (val === '' || val === undefined) return undefined
            return Number(val)
        },
        z.number({
            error: 'Adult count is required',
        }).min(1, 'At least 1 adult is required')
    ),

    child: z.coerce.number().default(0),

    infant: z.coerce.number().default(0),



    ticketClass: z.enum(['ECONOMY', 'BUSINESS'], {
        error: 'Ticket class is required',
    }),

    message: z.string().optional(),
})

export type AirTicketFormType = z.infer<typeof airTicketSchema>
export const airTicketResolver = zodResolver(airTicketSchema)