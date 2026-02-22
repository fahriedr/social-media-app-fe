
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import S3, { storageConfig } from "./client";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";

const BUCKET_NAME = storageConfig.bucketName;

const getPresignedUrl = async (contentType: string, userId: string, type = 'posts') => {
    try {
        if (!contentType)
            return { error: "contentType is required" };

        const extention = getExtentionFromContentType(contentType);

        const key = generateImagePath(userId, type) + '.' + extention;
        const url = await putUrl(`${key}`, contentType);

        return { url, key };
    } catch (err) {
        return { error: "Failed to generate upload URL", detail: String(err) };
    }
}

// Generate presigned URL for writing (PUT)
// Specify ContentType to restrict uploads to a specific file type
const putUrl = async (key: string, contentType: string) => {
    const data = await getSignedUrl(
        S3,
        new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: key,
            ContentType: contentType,
        }),
        { expiresIn: 3600 },
    )

    return data;
};

const putFile = async (key: string, file: Buffer, contentType: string) => {
    const command = new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
        Body: file,
        ContentType: contentType,
    });
    return S3.send(command);
}

const uploadFile = async (url: string, file: File) => {
    const response = await fetch(url, {
        method: "PUT",
        body: file,
        headers: {
            "Content-Type": file.type,
        },
    });
    return response;
}

const generateImagePath = (userId: string, type = 'posts') => {
    const now = new Date();
    //make date to string like 20260222
    const dateString = now.toISOString().slice(0, 10).replace(/-/g, '');
    const fileName = `${uuidv4()}`;
    const key = `${type}/${userId}/${dateString}/${fileName}`

    return key;
}

const getExtentionFromContentType = (contentType: string) => {
    return contentType.split('/')[1];
}

export {
    generateImagePath,
    uploadFile,
    putFile,
    putUrl,
    getPresignedUrl
}