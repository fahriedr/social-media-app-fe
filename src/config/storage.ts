// Type definitions for storage config
interface SupabaseConfig {
    url: string;
    anonKey: string;
    bucketName: string;
    publishedKey: string;
    accessKeyId: string;
    secretAccessKey: string;
    publicUrl?: string;
}

interface R2Config {
    url: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName: string;
    publicUrl: string;
}

export const API_CONFIG: {
    url: string;
    storageClient: string;
    supabase: SupabaseConfig;
    r2: R2Config;
} = {
    url: import.meta.env.VITE_API_URL,
    storageClient: import.meta.env.VITE_STORAGE_CLIENT,
    supabase: {
        url: import.meta.env.VITE_SUPABASE_ENDPOINT,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        bucketName: import.meta.env.VITE_SUPABASE_BUCKET_NAME,
        publishedKey: import.meta.env.VITE_SUPABASE_PUBLISHED_KEY,
        accessKeyId: import.meta.env.VITE_SUPABASE_ACCESS_KEY_ID,
        secretAccessKey: import.meta.env.VITE_SUPABASE_SECRET_ACCESS_KEY,
        publicUrl: import.meta.env.VITE_SUPABASE_PUBLIC_URL,
    },
    r2: {
        url: import.meta.env.VITE_R2_ENDPOINT,
        accessKeyId: import.meta.env.VITE_R2_ACCESS_KEY_ID,
        secretAccessKey: import.meta.env.VITE_R2_SECRET_ACCESS_KEY,
        bucketName: import.meta.env.VITE_R2_BUCKET_NAME,
        publicUrl: import.meta.env.VITE_R2_PUBLIC_URL
    }
}

const storageClientConfig: { supabase: SupabaseConfig; r2: R2Config } = {
    supabase: API_CONFIG.supabase,
    r2: API_CONFIG.r2
}

export const STORAGE_CONFIG = storageClientConfig[API_CONFIG.storageClient as keyof typeof storageClientConfig];

// Helper to get public URL based on current storage client
export const getPublicUrl = () => {
    const config = storageClientConfig[API_CONFIG.storageClient as keyof typeof storageClientConfig];
    return config.publicUrl || config.url;
};