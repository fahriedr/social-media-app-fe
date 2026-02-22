import { useState } from 'react'
import Carousel from '@/components/shared/Carousel'
import Loader from '@/components/shared/Loader'
import PostStats from '@/components/shared/PostStats'
import Comments from '@/components/shared/Comments'
import { Button } from '@/components/ui'
import { useUserContext } from '@/context/AuthContext'
import { useDeletePost, useGetPostById } from '@/lib/react-query/queries'
import { multiFormatDateString } from '@/lib/utils'
import { PostMedia } from '@/types'
import { Link, useParams, useNavigate } from 'react-router-dom'

const PostDetails = () => {
  const params = useParams()
  const navigate = useNavigate()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const postId = Number(params.id)

  const { data: post, isPending, isError, error } = useGetPostById(postId)
  const { mutateAsync: deletePost, isPending: isDeleting } = useDeletePost()
  const { user } = useUserContext()

  // Handle invalid postId
  if (!postId || isNaN(postId)) {
    return (
      <div className='flex flex-col flex-1 overflow-hidden bg-dark-1'>
        <div className="flex items-center justify-center w-full h-full p-8">
          <div className="flex flex-col items-center gap-4 text-center max-w-md">
            <img
              src="/assets/icons/posts.svg"
              alt="not found"
              className="w-16 h-16 opacity-50"
            />
            <h2 className="text-2xl font-semibold text-light-1">Invalid Post ID</h2>
            <Button
              className="shad-button_primary"
              onClick={() => navigate('/')}
            >
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const handleDelete = async () => {
    try {
      await deletePost(postData.id)
      navigate('/')
    } catch (error) {
      console.error('Failed to delete post:', error)
    }
  }

  const confirmDelete = () => {
    setShowDeleteConfirm(true)
  }

  if (isPending) {
    return (
      <div className='flex flex-col flex-1 overflow-hidden bg-dark-1'>
        <div className="flex items-center justify-center w-full h-full">
          <Loader />
        </div>
      </div>
    )
  }

  if (isError || !post) {
    console.error('Error loading post:', error)
    return (
      <div className='flex flex-col flex-1 overflow-hidden bg-dark-1'>
        <div className="flex items-center justify-center w-full h-full p-8">
          <div className="flex flex-col items-center gap-4 text-center max-w-md">
            <img
              src="/assets/icons/posts.svg"
              alt="not found"
              className="w-16 h-16 opacity-50"
            />
            <h2 className="text-2xl font-semibold text-light-1">Post Not Found</h2>
            <p className="text-light-3 leading-relaxed">
              Sorry, this post may have been deleted or doesn't exist.
            </p>
            <Button
              className="shad-button_primary"
              onClick={() => navigate('/')}
            >
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Handle API response that wraps data in "post" object
  const postData = post?.post || post

  // Safely check if current user is the post owner
  const isOwner = user && postData?.user && String(user.id) === String(postData.user.id)

  return (
    <div className='common-container'>
      <div className="w-full max-w-4xl mx-auto">
        {/* Header with back button */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-dark-4 bg-dark-2 rounded-t-lg">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors"
          >
            <img
              src="/assets/icons/back.svg"
              alt="back"
              width={20}
              height={20}
              className="sm:w-6 sm:h-6"
            />
          </button>
          <h1 className="text-base sm:text-lg font-semibold text-light-1">Post Details</h1>
          <div className="w-9 sm:w-10"></div>
        </div>

        {/* Main content */}
        <div className="bg-dark-2 rounded-b-lg border-x border-b border-dark-4 overflow-hidden">
          {/* Post Header */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-dark-4">
            <Link to={`/profile/${postData.user?.id}`} className='flex items-center gap-2 sm:gap-3'>
              <img
                src={postData.user?.avatar || "/assets/icons/profile-placeholder.svg"}
                alt="creator"
                className='w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover'
              />
              <div className='flex flex-col'>
                <p className='text-sm font-semibold text-light-1 line-clamp-1'>{postData.user?.username || 'Unknown User'}</p>
                <p className='text-xs text-light-3 hidden sm:block'>{postData.created_at ? multiFormatDateString(postData.created_at) : ''}</p>
              </div>
            </Link>

            {isOwner && (
              <div className='flex items-center gap-1 sm:gap-2'>
                <Link to={`/update-post/${postData.id}`} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors">
                  <img src="/assets/icons/edit.svg" width={16} height={16} alt='edit' className="sm:w-5 sm:h-5" />
                </Link>
                <button onClick={confirmDelete} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors">
                  <img src='/assets/icons/delete.svg' alt='delete' width={16} height={16} className="sm:w-5 sm:h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Post Media */}
          {postData.media && postData.media.length > 0 ? (
            <div className="bg-black">
              <Carousel
                items={postData.media.map((mediaItem: string, index: number) => (
                  <img
                    key={index}
                    src={mediaItem || "/assets/icons/profile-placeholder.svg"}
                    className="w-full h-auto max-h-[50vh] sm:max-h-[80vh] object-contain"
                    alt={`post image ${index + 1}`}
                  />
                ))}
              />
            </div>
          ) : (
            <div className="bg-dark-3 p-6 sm:p-8 text-center">
              <p className="text-light-3">No media available</p>
            </div>
          )}

          {/* Post Stats */}
          <div className="p-3 sm:p-4 border-b border-dark-4">
            <PostStats post={postData} />
          </div>

          {/* Post Caption */}
          <div className="p-3 sm:p-4 border-b border-dark-4">
            <div className="flex flex-wrap items-start gap-2">
              <Link
                to={`/profile/${postData.user?.id}`}
                className="font-semibold text-light-1 hover:text-light-2 transition-colors"
              >
                {postData.user?.username || 'Unknown User'}
              </Link>
              <span className="text-light-1 leading-relaxed text-sm sm:text-base">{postData.caption || 'No caption provided'}</span>
            </div>
          </div>

          {/* Comments Section */}
          <div className="max-h-[60vh] sm:max-h-96 overflow-auto">
            <Comments postId={postData.id} />
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowDeleteConfirm(false)}>
            <div className="bg-dark-2 rounded-2xl p-4 sm:p-6 max-w-sm w-full border border-dark-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-base sm:text-lg font-semibold text-light-1 mb-2 sm:mb-3">Delete Post?</h3>
              <p className="text-light-3 mb-4 sm:mb-6 leading-relaxed text-sm">
                Are you sure you want to delete this post? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-end">
                <Button
                  variant="ghost"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                  className="text-sm"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-red text-light-1 hover:bg-red/80 text-sm"
                >
                  {isDeleting ? <Loader /> : 'Delete'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PostDetails