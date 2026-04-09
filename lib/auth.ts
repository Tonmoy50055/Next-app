'use server'
import { cookies } from 'next/headers'

export async function getAuthToken() {
  return (await cookies()).get('access_token')?.value
}
