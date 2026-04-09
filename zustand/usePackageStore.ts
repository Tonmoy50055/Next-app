import { OfferPackageTypes } from '@/types'
import { create } from 'zustand'

interface PackageState {
  packages: OfferPackageTypes[]
  setPackages: (data: OfferPackageTypes[]) => void
}

export const usePackageStore = create<PackageState>((set) => ({
  packages: [],
  setPackages: (data) => set({ packages: data }),
}))
