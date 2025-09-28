import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useUserContext } from '@/context/AuthContext';
import { useGetUserById, useGetUserPosts, useGetUserStats, useFollowUser, useUnfollowUser } from '@/lib/react-query/queries';
import Loader from '@/components/shared/Loader';
import { Button } from '@/components/ui';
import { IPost } from '@/types';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useUserContext();
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');

  const userId = parseInt(id || '0');
  const isOwnProfile = parseInt(currentUser.id) === parseInt(id!);

  console.log(id, currentUser.id, isOwnProfile, "param id")

  // Queries
  const { data: user, isLoading: isUserLoading } = useGetUserById(userId);
  const { data: userPosts, isLoading: isPostsLoading } = useGetUserPosts(userId);
  const { data: userStats, isLoading: isStatsLoading } = useGetUserStats(userId);

  // Mutations
  const followUserMutation = useFollowUser();
  const unfollowUserMutation = useUnfollowUser();

  const handleFollowToggle = () => {
    if (user?.isFollowed) {
      unfollowUserMutation.mutate(userId);
    } else {
      followUserMutation.mutate(userId);
    }
  };

  if (isUserLoading || isStatsLoading) {
    return (
      <div className="flex-center w-full h-full">
        <Loader />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex-center w-full h-full">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-light-1">User not found</h2>
          <p className="text-light-3 mt-2">The profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  console.log(user, "user data");
  console.log(userPosts, "user posts data");
  console.log(currentUser, "current user data");

  return (
    <div className="profile-container">
      <div className="profile-inner_container">
        {/* Profile Header */}
        <div className="profile-header">
          {/* Mobile Layout */}
          <div className="md:hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar || "/assets/icons/profile-placeholder.svg"}
                  alt="profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h1 className="text-xl font-semibold text-light-1">{user.username}</h1>
                  <p className="text-light-3 text-sm">{user.name}</p>
                </div>
              </div>
              {isOwnProfile ? (
                <Link to={`/update-profile/${user.id}`}>
                  <Button variant="ghost" className="shad-button_ghost">
                    <img
                      src="/assets/icons/edit.svg"
                      alt="edit"
                      width={20}
                      height={20}
                    />
                  </Button>
                </Link>
              ) : (
                <Button
                  type="button"
                  className={`shad-button_primary px-8 ${
                    user.isFollowed ? 'bg-dark-4 hover:bg-dark-3' : ''
                  }`}
                  onClick={handleFollowToggle}
                  disabled={followUserMutation.isPending || unfollowUserMutation.isPending}
                >
                  {followUserMutation.isPending || unfollowUserMutation.isPending ? (
                    <Loader />
                  ) : user.isFollowed ? (
                    'Following'
                  ) : (
                    'Follow'
                  )}
                </Button>
              )}
            </div>
            
            {/* Stats for Mobile */}
            <div className="flex justify-around py-4 border-t border-b border-dark-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-light-1">
                  {userPosts?.length || 0}
                </div>
                <div className="text-light-3 text-sm">posts</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-light-1">
                  {userStats?.followers || 0}
                </div>
                <div className="text-light-3 text-sm">followers</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-light-1">
                  {userStats?.following || 0}
                </div>
                <div className="text-light-3 text-sm">following</div>
              </div>
            </div>

            {/* Bio for Mobile */}
            {user.bio && (
              <div className="mt-4">
                <p className="text-light-1 text-sm leading-relaxed">{user.bio}</p>
              </div>
            )}
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex md:items-start md:gap-8">
            <img
              src={user.avatar || "/assets/icons/profile-placeholder.svg"}
              alt="profile"
              className="w-32 h-32 lg:w-36 lg:h-36 rounded-full object-cover"
            />
            
            <div className="flex-1">
              <div className="flex items-center gap-6 mb-6">
                <h1 className="text-2xl font-light text-light-1">{user.username}</h1>
                
                {isOwnProfile ? (
                  <Link to={`/update-profile/${user.id}`}>
                    <Button variant="ghost" className="shad-button_ghost">
                      Edit Profile
                    </Button>
                  </Link>
                ) : (
                  <Button
                    type="button"
                    className={`shad-button_primary px-8 ${
                      user.isFollowed ? 'bg-dark-4 hover:bg-dark-3' : ''
                    }`}
                    onClick={handleFollowToggle}
                    disabled={followUserMutation.isPending || unfollowUserMutation.isPending}
                  >
                    {followUserMutation.isPending || unfollowUserMutation.isPending ? (
                      <Loader />
                    ) : user.isFollowed ? (
                      'Following'
                    ) : (
                      'Follow'
                    )}
                  </Button>
                )}
              </div>

              {/* Stats for Desktop */}
              <div className="flex gap-8 mb-6">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-light-1">
                    {userPosts?.length || 0}
                  </span>
                  <span className="text-light-3">posts</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-light-1">
                    {userStats?.followers || 0}
                  </span>
                  <span className="text-light-3">followers</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-light-1">
                    {userStats?.following || 0}
                  </span>
                  <span className="text-light-3">following</span>
                </div>
              </div>

              {/* Name and Bio for Desktop */}
              <div>
                <div className="font-semibold text-light-1 mb-1">{user.name}</div>
                {user.bio && (
                  <p className="text-light-1 leading-relaxed max-w-lg">{user.bio}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-dark-4 mt-8">
          <div className="flex justify-center">
            <button
              className={`px-4 py-3 text-xs font-semibold uppercase tracking-widest flex items-center gap-2 ${
                activeTab === 'posts'
                  ? 'border-t border-light-1 text-light-1'
                  : 'text-light-3'
              }`}
              onClick={() => setActiveTab('posts')}
            >
              <img
                src="/assets/icons/posts.svg"
                alt="posts"
                width={12}
                height={12}
                className={activeTab === 'posts' ? '' : 'opacity-50'}
              />
              Posts
            </button>
            {isOwnProfile && (
              <button
                className={`px-4 py-3 text-xs font-semibold uppercase tracking-widest flex items-center gap-2 ${
                  activeTab === 'saved'
                    ? 'border-t border-light-1 text-light-1'
                    : 'text-light-3'
                }`}
                onClick={() => setActiveTab('saved')}
              >
                <img
                  src="/assets/icons/bookmark.svg"
                  alt="saved"
                  width={12}
                  height={12}
                  className={activeTab === 'saved' ? '' : 'opacity-50'}
                />
                Saved
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="w-full">
          {activeTab === 'posts' && (
            <ProfilePosts posts={userPosts} isLoading={isPostsLoading} />
          )}
          {activeTab === 'saved' && isOwnProfile && (
            <ProfileSaved />
          )}
        </div>
      </div>
    </div>
  );
};

// Profile Posts Component
const ProfilePosts = ({ posts, isLoading }: { posts: IPost[], isLoading: boolean }) => {
  if (isLoading) {
    return (
      <div className="flex-center w-full h-64">
        <Loader />
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="flex-center w-full h-64 flex-col">
        <div className="w-16 h-16 border-2 border-light-1 rounded-full flex-center mb-4">
          <img
            src="/assets/icons/posts.svg"
            alt="no posts"
            width={24}
            height={24}
          />
        </div>
        <h2 className="text-2xl font-semibold text-light-1 mb-2">No Posts Yet</h2>
        <p className="text-light-3 text-center">When you share photos, they'll appear here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 md:gap-2 mt-8">
      {posts.map((post) => (
        <Link
          to={`/post/${post.id}`}
          key={post.id}
          className="relative group aspect-square bg-dark-2 rounded-lg overflow-hidden"
        >
          <img
            src={post.media[0] || "/assets/icons/profile-placeholder.svg"}
            alt="post"
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
          
          {post.media.length > 1 && (
            <div className="absolute top-2 right-2">
              <img
                src="/assets/icons/gallery-add.svg"
                alt="multiple images"
                width={20}
                height={20}
                className="text-white"
              />
            </div>
          )}
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex-center gap-6">
            <div className="flex items-center gap-2">
              <img
                src="/assets/icons/like.svg"
                alt="likes"
                width={20}
                height={20}
                className="filter invert"
              />
              <span className="text-white font-semibold">{post._count.likes}</span>
            </div>
            <div className="flex items-center gap-2">
              <img
                src="/assets/icons/chat.svg"
                alt="comments"
                width={20}
                height={20}
                className="filter invert"
              />
              <span className="text-white font-semibold">{post._count.comments}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

// Profile Saved Component
const ProfileSaved = () => {
  return (
    <div className="flex-center w-full h-64 flex-col">
      <div className="w-16 h-16 border-2 border-light-1 rounded-full flex-center mb-4">
        <img
          src="/assets/icons/bookmark.svg"
          alt="no saved"
          width={24}
          height={24}
        />
      </div>
      <h2 className="text-2xl font-semibold text-light-1 mb-2">No Saved Posts</h2>
      <p className="text-light-3 text-center">
        Save posts you want to see again. No one is notified, and only you can see what you've saved.
      </p>
    </div>
  );
};

export default Profile;