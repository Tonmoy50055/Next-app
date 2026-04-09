import React from 'react'

export type tourPlanType = {
  _id: number
  day: string
  description: string
  inclusions: string[]
}[]

export type OfferPackageTypes = {
  authorId: string
  _id: number
  title: string
  tourDescription: string
  price: number
  duration: string
  destination: string
  isHotDeal: boolean
  region: string
  image: string
  inclusions: string[]
  rating: number
  tourPlan: tourPlanType
}

export type TQueryParam = {
  name: string
  value: boolean | React.Key
}

export type Country = {
  _id?: string
  countryName?: string
  __v?: number
  bankTime?: string
  capital?: string
  countryCode?: string
  exchangeRate?: string
  localTime?: string
  telephoneCode?: string
}

export type GetAllCountryResponse = {
  replyMessage: Country[]
}

export type CountryDetails = {
  _id?: string
  countryName?: string
  __v?: number
  bankTime?: string
  capital?: string
  countryCode?: string
  exchangeRate?: string
  localTime?: string
  telephoneCode?: string
  visaRequirmentDescription?: string
  countryImage?: string
}
