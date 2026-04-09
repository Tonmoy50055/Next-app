export type PackageType = 'INTERNATIONAL' | 'DOMESTIC' | 'UMRAH' | 'HAJJ'

export interface TravelPackage {
  id: string
  title: string
  country: string
  places: string[]
  duration: string
  startPrice: number
  discountedPrice?: number
  attachments: string[]
  packageType: PackageType
  overview: string
  itinerary: string[]
  hotelDetails: string[]
  inclusions: string[]
  exclusions: string[]
  bookingTerms: string[]
  commercialProposal: string[]
  note: string
  tags?: string[]
  refundNote?: string
  requirements?: string[]
  createdDate: string | null
  lastUpdatedDate: string | null
}

export interface AirTicket {
  id: string;
  ticketType: 'ONE_WAY' | 'ROUND_TRIP';
  email: string;
  name: string;
  phone: string;
  message?: string;
  flyingFrom: string;
  flyingTo: string;
  departingDate: string;
  adult: number;
  child: number;
  infant: number;
  ticketClass: 'ECONOMY' | 'BUSINESS';
}