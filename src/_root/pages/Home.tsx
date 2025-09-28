// import { useToast } from "@/components/ui/use-toast";
import Loader from "@/components/shared/Loader";
import PostCard from "@/components/shared/PostCard";
import SuggestPeople from "@/components/shared/SuggestPeople";
import { useGetRecentPosts } from "@/lib/react-query/queries";
import { IPost } from "@/types";
// import { useGetRecentPosts, useGetUsers } from "@/lib/react-query/queries";

const Home = () => {

  const {
    data: posts,
    isPending: isPostLoading,
    isError: isErrorPosts,
  } = useGetRecentPosts();

  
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
          <h2 className="h3-bold md:h2-bold text-left w-full max-w-[468px] mb-4">Home Feed</h2>
          {isPostLoading && !posts ? (
            <Loader />
          ) : (
            <ul className="flex flex-col items-center flex-1 gap-9 w-full">
              {posts.data.posts.map((post: IPost) => (
                <li key={post.id} className="w-full max-w-[468px] flex justify-center">
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="hidden xl:flex flex-col w-72 2xl:w-465 px-2 mx-16 py-10 gap-10 ">
        <SuggestPeople withHeader={true} />
      </div>
    </div>
  );
};

export default Home;
