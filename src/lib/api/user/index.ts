import { INewUser } from "@/types";
import { fetchApi } from "@/lib/utils";


export const createUserAccount = async (user: INewUser) => {
    const response = await fetchApi('/auth/register', 'POST', user)

    return response
}

export const signInAccount = async (user: { username: string; password: string }) => {
    const response = await fetchApi('/auth/login', 'POST', user)

    return response
}

export const refreshToken = async () => {
    // Use skipRefresh=true to prevent infinite loop if refresh fails
    const response = await fetchApi('/auth/refresh', 'POST', undefined, null, true)

    // Extract the token from response (response structure: { data: { accessToken: "..." } })
    return response.data?.accessToken || response.accessToken
}


export const signOutAccount = async () => {
    const response = await fetchApi("/auth/logout", 'POST')

    return response
}

export const getCurrentUser = async (token?: string | null) => {
    const response = await fetchApi('/user/profile', 'GET', undefined, token)

    return response.data
}

export const followUser = async (id: number) => {
    const response = await fetchApi(`/user/follow/${id}`, 'POST')

    return response
}

export const unfollowUser = async (id: number) => {
    const response = await fetchApi(`/user/unfollow/${id}`, 'POST')

    return response
}

export const getSuggestedUsers = async (limit: number = 5) => {
    const response = await fetchApi(`/user/suggestions?limit=${limit}`, 'GET')

    return response
}

export const getUserById = async (userId: number) => {
    const response = await fetchApi(`/user/detail/${userId}`, 'GET')

    return response.data
}

export const getUserStats = async (userId: number) => {
    const response = await fetchApi(`/user/${userId}/stats`, 'GET')

    return response.data
}