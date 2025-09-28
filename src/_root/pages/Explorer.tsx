import Loader from '@/components/shared/Loader';
import PostCard from '@/components/shared/PostCard';
import SuggestPeople from '@/components/shared/SuggestPeople';
import { useGetInfinitePost } from '@/lib/react-query/queries';
import { IPost } from '@/types';
import { useEffect, useRef } from 'react';

const Explorer = () => {

  const {
    data: posts,
    isPending: isPostLoading,
    isError: isErrorPosts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetInfinitePost();

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // 👇 IntersectionObserver to trigger fetchNextPage
  useEffect(() => {
    if (!loadMoreRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 1 }
    );

    observer.observe(loadMoreRef.current);

    return () => {
      if (loadMoreRef.current) observer.unobserve(loadMoreRef.current);
    };
  }, [fetchNextPage, hasNextPage]);
  
  if (isErrorPosts) {
    return (
      <div className="flex flex-1">
        <div className="home-container">
          <p className="body-medium text-light-1">Something bad happened</p>
        </div>
        <div className="home-creators">
          <p className="body-medium text-light-1">Something bad happened</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 w-full">
      <div className="home-container">
        <div className="home-posts">
          <h2 className="h3-bold md:h2-bold text-left w-full max-w-[468px]">Explore</h2>
          {isPostLoading && !posts ? (
            <Loader />
          ) : (
            <ul className="flex flex-col flex-1 items-center gap-9 w-full">
              {posts?.pages.map((page) =>
                page.data.posts.map((post: IPost) => (
                  <li key={post.id} className="w-full max-w-[468px] flex justify-center">
                    <PostCard post={post} />
                  </li>
                ))
              )}

               <div ref={loadMoreRef} className="h-12 flex items-center justify-center">
                {isFetchingNextPage && <Loader />}
                {!hasNextPage && <p className="text-light-3">No more posts</p>}
              </div>
            </ul>
          )}
        </div>
      </div>
      <div className="hidden xl:flex flex-col w-72 2xl:w-465 px-2 mx-16 py-10 gap-10 ">
        <SuggestPeople withHeader={true} />
      </div>
    </div>
  );
}

export default Explorer