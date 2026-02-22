import { fetchApi } from "@/lib/utils"


export const getPresignedUrl = async (filename: string, contentType: string) => {

    const data = {
        filename,
        contentType
    }

    const response = await fetchApi('/aws/presigned-url', 'POST', data);

    return response;
}