declare module '*.css';
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  readonly VITE_SUPABASE_BUCKET_NAME: string
  readonly VITE_SUPABASE_PUBLISHED_KEY: string
  readonly VITE_R2_ENDPOINT: string
  readonly VITE_R2_ACCESS_KEY_ID: string
  readonly VITE_R2_SECRET_ACCESS_KEY: string
  readonly VITE_R2_BUCKET_NAME: string
  readonly VITE_R2_PUBLIC_URL: string
  readonly VITE_SUPABASE_ACCESS_KEY_ID: string
  readonly VITE_SUPABASE_SECRET_ACCESS_KEY: string
  readonly VITE_SUPABASE_ENDPOINT: string
  readonly VITE_STORAGE_CLIENT: string
  readonly VITE_SUPABASE_PUBLIC_URL: string

  // add more env variables here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}