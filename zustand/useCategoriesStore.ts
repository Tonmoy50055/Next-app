import { create } from 'zustand'

interface TCategory {
    id: string;
    name: string;
}

interface CategoriesState {
    categories: TCategory[]
    setCategories: (data: TCategory[]) => void
    specialCategories: TCategory[]
    setSpecialCategories: (data: TCategory[]) => void
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
    categories: [],
    setCategories: (data) => set({ categories: data }),
    specialCategories: [],
    setSpecialCategories: (data) => set({ specialCategories: data }),
}))