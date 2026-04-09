import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactUsSchema = z.object({
  firstName: z
    .string({
      error: 'First name is required',
    })
    .min(2, 'First name must be at least 2 characters'),
  lastName: z
    .string({
      error: 'Last name is required',
    })
    .min(2, 'Last name must be at least 2 characters'),
  workEmail: z
    .string({
      error: 'Email is required',
    })
    .email('Please enter a valid email address'),
  phone: z
    .string({
      error: 'Phone number is required',
    })
    .min(10, 'Please enter a valid phone number'),
  msgBody: z
    .string({
      error: 'Message is required',
    })
    .min(10, 'Message must be at least 10 characters'),
  // Optional fields
  company: z.string().optional(),
  title: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  recipient: z.array(z.any()).optional(),
  // subject: z.string().optional(),
  // domain: z.string().optional()
})

export type ContactUsFromType = z.infer<typeof contactUsSchema>
export const contactUsResolver = zodResolver(contactUsSchema)
