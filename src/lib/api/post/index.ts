import { getAccessToken } from "@/lib/tokenStore";
import { fetchApi } from "@/lib/utils";
import { INewPost, IUpdatePost } from "@/types";


export const createPost = async (post: INewPost) => {
  const response = await fetchApi("/post/create", "POST", post, getAccessToken())

  return response

}

export const getPostById = async (postId: number) => {
  const response = await fetchApi(`/post/${postId}`, "GET", null, getAccessToken())

  return response.response.post
}

export const updatePost = async (post: IUpdatePost, postId: number) => {

  const response = await fetchApi(`/post/update/${postId}`, "PUT", post, getAccessToken())

  return response
}

export const deletePost = async (postId: number) => {

  const response = await fetchApi(`/post/delete/${postId}`, 'DELETE', null, getAccessToken())

  return response
}

export const getRecentPosts = async () => {
  const response = await fetchApi("/post/home", "GET", null, getAccessToken());

  return response;
};

export const getInfinitePosts = async (page: number) => {
  console.log(page, "page")
  const response = await fetchApi(`/post/explorer?page=${page}`, "GET", null, getAccessToken())

  return response
}

export const likePost = async (id: number) => {
  const response = await fetchApi(`/like/${id}`, "POST", null, getAccessToken())

  return response
}

export const unlikePost = async (id: number) => {
  const response = await fetchApi(`/like/${id}`, "DELETE", null, getAccessToken())

  return response
}

export const bookmarkPost = async (id: number) => {
  const response = await fetchApi(`/post/bookmark/${id}`, "POST", null, getAccessToken())

  return response
}

export const deleteBookmarkPost = async (id: number) => {
  const response = await fetchApi(`/post/bookmark/${id}`, "DELETE", null, getAccessToken())

  return response
}

export const uploadImage = async (postId: number, path: string[]) => {

  const body = {
    post_id: postId,
    media_url: path
  }

  const response = await fetchApi(`/post/add-images`, "POST", body, getAccessToken())

  return response
}