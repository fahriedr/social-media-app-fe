import { API_CONFIG } from "../../config/storage";
import { S3Client } from "@aws-sdk/client-s3";

// Type for storage client config
interface StorageClientConfig {
    url: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName?: string;
    publicUrl?: string;
}

// Get the active storage config based on storageClient env variable
const getStorageConfig = (): StorageClientConfig => {
    const storageClient = API_CONFIG.storageClient as keyof typeof API_CONFIG;
    return API_CONFIG[storageClient] as StorageClientConfig;
};

const storageConfig = getStorageConfig();

// Create R2 S3 Client
const createR2Client = () => {
    return new S3Client({
        region: "auto",
        endpoint: storageConfig.url,
        credentials: {
            accessKeyId: storageConfig.accessKeyId,
            secretAccessKey: storageConfig.secretAccessKey,
        },
    });
};

// Create Supabase S3 Client
const createSupabaseClient = () => {
    return new S3Client({
        region: "auto",
        endpoint: storageConfig.url,
        credentials: {
            accessKeyId: storageConfig.accessKeyId,
            secretAccessKey: storageConfig.secretAccessKey,
        },
        forcePathStyle: true, // Required for Supabase S3 compatibility
    });
};

// Export the appropriate S3 client based on storageClient
const S3 = API_CONFIG.storageClient === "supabase"
    ? createSupabaseClient()
    : createR2Client();

export default S3;
export { storageConfig };