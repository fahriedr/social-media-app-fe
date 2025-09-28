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

  const id: number = Number(params.id)

  const { data: post, isPending, isError } = useGetPostById(id)
  const { mutateAsync: deletePost, isPending: isDeleting } = useDeletePost()
  const { user } = useUserContext()

  const handleDelete = async () => {
    try {
      await deletePost(post.id)
      navigate('/') // Navigate back to home after deletion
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

  console.log('Post ID:', id, 'Post data:', post, 'isPending:', isPending, 'isError:', isError)

  // Temporary simple version for debugging
  if (isPending) {
    return (
      <div className='common-container'>
        <div className="text-center text-light-1">
          <h2>Loading post...</h2>
          <Loader />
        </div>
      </div>
    )
  }

  if (isError || !post) {
    return (
      <div className='common-container'>
        <div className="text-center text-light-1">
          <h2>Error: Post not found</h2>
          <p>ID: {id}</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    )
  }

  return (
    <div className='common-container'>
      <div className="w-full max-w-4xl">
        {/* Header with back button */}
        <div className="flex items-center justify-between p-4 border-b border-dark-4 bg-dark-2 rounded-t-lg">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors"
          >
            <img 
              src="/assets/icons/back.svg" 
              alt="back" 
              width={24} 
              height={24}
            />
          </button>
          <h1 className="text-lg font-semibold text-light-1">Post Details</h1>
          <div className="w-10"></div>
        </div>

        {/* Main content */}
        <div className="bg-dark-2 rounded-lg border border-dark-4 overflow-hidden">
          {/* Post Header */}
          <div className="flex items-center justify-between p-4 border-b border-dark-4">
            <Link to={`/profile/${post.user.id}`} className='flex items-center gap-3'>
              <img
                src={post.user?.avatar || "/assets/icons/profile-placeholder.svg"}
                alt="creator"
                className='w-10 h-10 rounded-full object-cover'
              />
              <div className='flex flex-col'>
                <p className='text-sm font-semibold text-light-1'>{post.user?.username || 'Unknown User'}</p>
                <p className='text-xs text-light-3'>{post.timestamp ? multiFormatDateString(post.timestamp) : ''}</p>
              </div>
            </Link>

            {user.id === String(post.user?.id) && (
              <div className='flex items-center gap-2'>
                <Link to={`/update-post/${post.id}`} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors">
                  <img src="/assets/icons/edit.svg" width={20} height={20} alt='edit' />
                </Link>
                <button onClick={confirmDelete} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-dark-3 transition-colors">
                  <img src='/assets/icons/delete.svg' alt='delete' width={20} height={20} />
                </button>
              </div>
            )}
          </div>

          {/* Post Media */}
          {post.media && post.media.length > 0 ? (
            <div className="bg-black">
              <Carousel
                items={post.media.map((mediaItem: string, index: number) => (
                  <img
                    key={index}
                    src={mediaItem || "/assets/icons/profile-placeholder.svg"}
                    className="w-full h-auto max-h-[80vh] object-contain"
                    alt={`post image ${index + 1}`}
                  />
                ))}
              />
            </div>
          ) : (
            <div className="bg-dark-3 p-8 text-center">
              <p className="text-light-3">No media available</p>
            </div>
          )}

          {/* Post Stats */}
          <div className="p-4 border-b border-dark-4">
            <PostStats post={post} />
          </div>

          {/* Post Caption */}
          <div className="p-4 border-b border-dark-4">
            <div className="flex flex-wrap items-start gap-2">
              <Link 
                to={`/profile/${post.user?.id}`} 
                className="font-semibold text-light-1 hover:text-light-2 transition-colors"
              >
                {post.user?.username || 'Unknown User'}
              </Link>
              <span className="text-light-1 leading-relaxed">{post.caption || 'No caption provided'}</span>
            </div>
          </div>

          {/* Comments Section */}
          <div className="max-h-96 overflow-auto">
            <Comments postId={post.id} />
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowDeleteConfirm(false)}>
            <div className="bg-dark-2 rounded-2xl p-6 max-w-sm w-full border border-dark-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-light-1 mb-3">Delete Post?</h3>
              <p className="text-light-3 mb-6 leading-relaxed">
                Are you sure you want to delete this post? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-end">
                <Button
                  variant="ghost"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-red text-light-1 hover:bg-red/80"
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