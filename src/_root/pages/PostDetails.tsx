import Carousel from '@/components/shared/Carousel'
import Loader from '@/components/shared/Loader'
import PostStats from '@/components/shared/PostStats'
import { Button } from '@/components/ui'
import { useUserContext } from '@/context/AuthContext'
import { bookmarkPost, deleteBookmarkPost, likePost } from '@/lib/api/post'
import { useDeleteLikePost, useDeletePost, useGetPostById } from '@/lib/react-query/queries'
import { multiFormatDateString } from '@/lib/utils'
import { PostMedia } from '@/types'
import { Link, useParams } from 'react-router-dom'

const PostDetails = () => {
  const params = useParams()

  const id: number = Number(params.id)


  const { data: post, isPending } = useGetPostById(id)
  const { mutateAsync: deletePost, isPending: isLoading } = useDeletePost()
  const { user } = useUserContext()

  const handleDelete = async () => {
    const res = await deletePost(post.id)
  }

  console.log(post, "post")

  return (
    <div className='post_details-container'>
      {isPending ? <Loader /> : (
        <div className='post_details-card'>
          <Carousel
            items={post.media.map((mediaItem: PostMedia) => (
              <img
                key={mediaItem.id}
                src={mediaItem.link_url || "assets/icons/profile-placeholder.svg"}
                className="post_details-img"
                alt="post image"
              />
            ))}
          />
          <div className='post_details-info'>
            <div className='flex-between w-full'>
              <Link to={`/profile/${post.user.id}`} className='flex items-center gap-3'>
                <img
                  src={post.user.avatar}
                  alt={"creator"}
                  className='rounded-full w-8 lg:h-8'
                />
                <div className='flex flex-col'>
                  <p className='base-medium lg:body-bold text-light-1'>{post.user.username}</p>
                  <div className='flex-center gap2 text-light-3'>
                    <p className='subtle-semibold lg:small-regular'>{multiFormatDateString(post.timestamp)}</p>
                  </div>
                </div>
              </Link>

              <div className='flex-center gap-4'>
                <Link to={`/update-post/${post?.id}`} className={`${user.id !== post?.user.id && 'hidden'}`}>
                  <img src="/assets/icons/edit.svg" width={18} height={18} alt='edit' />
                </Link>

                <div onClick={handleDelete} className={`${user.id !== post?.user.id && 'hidden'} cursor-pointer`}>
                  <img
                    src='/assets/icons/delete.svg'
                    alt='delete'
                    width={18}
                    height={18}
                  />
                </div>
              </div>

            </div>
            <hr className='border w-full border-dark-4/80' />

            <div className="small-medium lg:base-medium py-1">
              <p>{post.caption}</p>
            </div>

            <div className='w-full'>
              <PostStats post={post} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostDetails