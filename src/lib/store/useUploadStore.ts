import { create } from 'zustand'

interface UploadState {
  presignedUrls: { url: string; key: string }[]
  addPresignedUrl: (url: string, key: string) => void
  removePresignedUrl: (index: number) => void
  clearPresignedUrls: () => void
}

export const useUploadStore = create<UploadState>((set) => ({
  presignedUrls: [],
  addPresignedUrl: (url, key) =>
    set((state) => ({
      presignedUrls: [...state.presignedUrls, { url, key }]
    })),
  removePresignedUrl: (index) =>
    set((state) => ({
      presignedUrls: state.presignedUrls.filter((_, i) => i !== index)
    })),
  clearPresignedUrls: () => set({ presignedUrls: [] })
}))
