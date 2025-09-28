import React, { useState, useMemo } from 'react'
import { useGetBookmarkedPosts } from '@/lib/react-query/queries'
import PostCard from '@/components/shared/PostCard'
import Loader from '@/components/shared/Loader'
import { IPost } from '@/types'
import { Link } from 'react-router-dom'

const Saved = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest')
  
  const {
    data: bookmarkedPosts,
    isPending: isLoading,
    isError: isErrorPosts,
  } = useGetBookmarkedPosts();

  // Filter and sort posts
  const filteredAndSortedPosts = useMemo(() => {
    if (!bookmarkedPosts) return []
    
    let filtered = bookmarkedPosts.filter((post: IPost) =>
      post.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.user.username.toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    if (sortBy === 'newest') {
      filtered = filtered.sort((a: IPost, b: IPost) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    } else {
      filtered = filtered.sort((a: IPost, b: IPost) => 
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      )
    }
    
    return filtered
  }, [bookmarkedPosts, searchTerm, sortBy]);

  if (isErrorPosts) {
    return (
      <div className="flex flex-1">
        <div className="saved-container">
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-16 h-16 bg-dark-4 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-light-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5C3.312 17.333 4.274 19 5.814 19z" />
              </svg>
            </div>
            <div className="text-center">
              <h2 className="h3-bold text-light-1 mb-2">Something went wrong</h2>
              <p className="text-light-3 small-regular">Unable to load your saved posts. Please try again later.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1">
      <div className="saved-container">
        {/* Page Header */}
        <div className="w-full max-w-5xl mb-10">
          <div className="flex flex-col gap-6">
            {/* Title Section */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                </svg>
              </div>
              <div className="flex-1">
                <h1 className="h2-bold text-left mb-1">Saved Posts</h1>
                <p className="text-light-3 base-regular">
                  {filteredAndSortedPosts.length > 0 
                    ? `${filteredAndSortedPosts.length} of ${bookmarkedPosts?.length || 0} saved ${filteredAndSortedPosts.length === 1 ? 'post' : 'posts'}`
                    : bookmarkedPosts?.length > 0 
                      ? `${bookmarkedPosts.length} saved ${bookmarkedPosts.length === 1 ? 'post' : 'posts'}`
                      : 'Your personal collection of saved content'
                  }
                </p>
              </div>
            </div>

            {/* Search and Filter Section */}
            {bookmarkedPosts && bookmarkedPosts.length > 0 && (
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-dark-2 rounded-xl p-4 border border-dark-4">
                {/* Search Bar */}
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-light-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search saved posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-dark-4 border border-dark-4 rounded-lg pl-10 pr-4 py-2.5 text-light-1 placeholder-light-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Sort Options */}
                <div className="flex items-center gap-3">
                  <span className="text-light-3 text-sm font-medium">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest')}
                    className="bg-dark-4 border border-dark-4 rounded-lg px-3 py-2 text-light-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </div>
              </div>
            )}

            {/* Results Info */}
            {searchTerm && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-light-3">
                  {filteredAndSortedPosts.length > 0 
                    ? `Found ${filteredAndSortedPosts.length} ${filteredAndSortedPosts.length === 1 ? 'post' : 'posts'} for "${searchTerm}"`
                    : `No posts found for "${searchTerm}"`
                  }
                </span>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="text-primary-500 hover:text-primary-400 font-medium transition-colors"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <Loader />
            <p className="text-light-3 text-sm">Loading your saved posts...</p>
          </div>
        ) : bookmarkedPosts?.length > 0 ? (
          filteredAndSortedPosts.length > 0 ? (
            <div className="w-full max-w-5xl">
              {/* Posts Grid */}
              <div className="flex flex-1 flex-col items-center gap-9 w-full">
                {filteredAndSortedPosts.map((post: IPost) => (
                  <div key={post.id} className="w-full max-w-[468px] flex justify-center">
                    <PostCard post={post} />
                  </div>
                ))}
              </div>

              {/* Load More Indicator */}
              {filteredAndSortedPosts.length >= 10 && (
                <div className="mt-12 text-center">
                  <div className="inline-flex items-center gap-2 text-light-3 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>You've seen all your saved posts</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* No Search Results */
            <div className="flex flex-col items-center justify-center h-64 gap-6">
              <div className="w-16 h-16 bg-dark-4 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-light-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div className="text-center max-w-md">
                <h3 className="h3-bold text-light-1 mb-2">No posts found</h3>
                <p className="text-light-3 small-regular mb-4">
                  Try adjusting your search terms or browse all your saved posts.
                </p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="bg-primary-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
                >
                  Show all saved posts
                </button>
              </div>
            </div>
          )
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
            {/* Illustration */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center border border-primary-500/20">
                <svg className="w-12 h-12 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                </svg>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full opacity-60"></div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-primary-500 rounded-full opacity-40"></div>
            </div>

            <div className="text-center max-w-lg">
              <h2 className="h2-bold text-light-1 mb-3">Start Your Collection</h2>
              <p className="text-light-3 base-regular mb-6 leading-relaxed">
                Save posts you love by tapping the bookmark icon. Build your personal collection of inspiring content to revisit anytime.
              </p>
              
              {/* Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <Link 
                  to="/"
                  className="group bg-dark-2 border border-dark-4 rounded-xl p-6 hover:border-primary-500/50 hover:bg-dark-2/80 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-light-1 text-sm">Home Feed</h3>
                      <p className="text-light-3 text-xs">Browse latest posts</p>
                    </div>
                  </div>
                </Link>

                <Link 
                  to="/explore"
                  className="group bg-dark-2 border border-dark-4 rounded-xl p-6 hover:border-purple-500/50 hover:bg-dark-2/80 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-light-1 text-sm">Explore</h3>
                      <p className="text-light-3 text-xs">Discover new content</p>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Tip */}
              <div className="mt-8 p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
                <div className="flex items-center gap-2 justify-center text-primary-400 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Tip: Look for the bookmark icon on posts to save them</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Saved