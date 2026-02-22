import { useState } from 'react'
import { useCreateComment, useDeleteComment, useGetComments } from '@/lib/react-query/queries'
import { useUserContext } from '@/context/AuthContext'
import { IComment } from '@/types'
import { multiFormatDateString } from '@/lib/utils'
import Loader from './Loader'
import { Link } from 'react-router-dom'

interface CommentsProps {
  postId: number
}

const Comments = ({ postId }: CommentsProps) => {
  const [newComment, setNewComment] = useState('')
  const { user } = useUserContext()
  
  const { data: comments, isPending: isLoading } = useGetComments(postId)
  const { mutateAsync: createComment, isPending: isCreating } = useCreateComment()
  const { mutateAsync: deleteComment } = useDeleteComment()

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    try {
      await createComment({ postId, content: { post_id: postId, content: newComment.trim() } })
      setNewComment('')
    } catch (error) {
      console.error('Failed to create comment:', error)
    }
  }

  const handleDeleteComment = async (commentId: number) => {
    try {
      await deleteComment(commentId)
    } catch (error) {
      console.error('Failed to delete comment:', error)
    }
  }

  return (
    <div className="flex flex-col h-full max-h-[70vh] sm:max-h-[80vh]">
      {/* Comment Input Form - Moved to Top */}
      <div className="border-b border-dark-4 pb-3 sm:pb-4 mb-2 px-4 justify-center">
        <form onSubmit={handleSubmitComment} className="flex gap-2.5 sm:gap-3 items-end">
          {/* User Avatar */}
          
          
          {/* Input Container */}
          <div className="flex-1 flex gap-2 items-center mt-4">
            <div className="flex-shrink-0 mb-0.5 sm:mb-1">
              <img
                src={user?.avatar || "/assets/icons/profile-placeholder.svg"}
                alt="Your avatar"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
              />
            </div>
            <div className="flex-1 relative">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="w-full bg-dark-3 border-0 rounded-3xl px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 text-light-1 placeholder-light-4 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none transition-all duration-200 text-sm"
                rows={1}
                maxLength={500}
                style={{
                  minHeight: '40px',
                  maxHeight: '80px',
                  lineHeight: '1.4'
                }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement
                  target.style.height = 'auto'
                  target.style.height = Math.min(target.scrollHeight, 80) + 'px'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmitComment(e as any)
                  }
                }}
              />
              
              {/* Character Count - Only show when approaching limit */}
              {newComment.length > 400 && (
                <div className="absolute bottom-1.5 sm:bottom-2 right-1.5 sm:right-2 text-xs text-light-4 bg-dark-1 px-1 rounded">
                  {newComment.length}/500
                </div>
              )}
            </div>
            
            {/* Send Button */}
            <button
              type="submit"
              disabled={!newComment.trim() || isCreating}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                newComment.trim() && !isCreating
                  ? 'bg-primary-500 hover:bg-primary-600 text-white hover:scale-105 shadow-md active:scale-95'
                  : 'bg-dark-4 text-light-4 cursor-not-allowed'
              }`}
            >
              {isCreating ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Comments List - Now Below the Form */}
      <div className="flex-1 overflow-y-scroll scrollbar-thin scrollbar-track-dark-3 scrollbar-thumb-dark-4 px-1">
        {isLoading ? (
          <div className="flex justify-center items-center py-8 sm:py-12">
            <Loader />
          </div>
        ) : comments && comments.length > 0 ? (
          <div className="space-y-2 sm:space-y-3">
            {comments.map((comment: IComment) => (
              <div key={comment.id} className="group flex gap-2 sm:gap-3 hover:bg-dark-4/30 rounded-xl p-2 sm:p-2 transition-all duration-200">
                {/* Avatar */}
                <Link to={`/profile/${comment.user.id}`} className="flex-shrink-0">
                  <img
                    src={comment.user.avatar || "/assets/icons/profile-placeholder.svg"}
                    alt={comment.user.username}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-transparent hover:border-primary-500/50 transition-colors"
                  />
                </Link>

                {/* Comment Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col">
                    {/* Username and Content */}
                    <div className="flex flex-col gap-0.5 sm:gap-1">
                      <Link to={`/profile/${comment.user.id}`}>
                        <span className="font-bold text-light-1 text-sm hover:text-primary-500 transition-colors cursor-pointer">
                          {comment.user.username}
                        </span>
                      </Link>
                      <p className="text-light-1 text-sm leading-relaxed break-words">
                        {comment.content}
                      </p>
                    </div>
                    
                    {/* Time and Actions */}
                    <div className="flex items-center justify-between mt-1.5 sm:mt-2">
                      <span className="text-light-4 text-xs font-medium">
                        {multiFormatDateString(comment.timestamp)}
                      </span>
                      
                      {/* Delete button for own comments */}
                      {user?.id === String(comment.user.id) && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="opacity-0 group-hover:opacity-100 sm:opacity-100 text-light-4 hover:text-red-500 text-xs font-medium px-2 py-1 rounded-md hover:bg-red-500/10 transition-all duration-200"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 sm:py-16 text-center px-4">
            <div className="relative mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-primary-500/20">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-primary-500 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-500 rounded-full opacity-40 animate-pulse delay-75"></div>
            </div>
            <h3 className="font-bold text-light-1 text-base sm:text-lg mb-1 sm:mb-2">Start the conversation</h3>
            <p className="text-light-3 text-sm max-w-xs leading-relaxed">
              Be the first to share your thoughts and spark a meaningful discussion!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Comments