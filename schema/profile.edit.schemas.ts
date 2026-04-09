import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const profileEditSchemas = z.object({
  first_name: z
    .string({
      message: 'Please enter your Name',
    })
    .min(4, 'Please enter your Name'),
  last_name: z.string().optional(),
  birth_of_date: z.string().date().optional().nullable(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  passport_number: z.string().optional(),
  passport_expiry_date: z.string().date().optional().nullable(),
  passport_issue_date: z.string().date().optional().nullable(),
});

export type ProfileEditSchemas = z.infer<typeof profileEditSchemas>;
export const profileEditResolver = zodResolver(profileEditSchemas);
