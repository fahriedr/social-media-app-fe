import { useUserContext } from '@/context/AuthContext';
import { multiFormatDateString } from '@/lib/utils';
import { IPost } from '@/types';
import { Link } from 'react-router-dom';
import Carousel from './Carousel';
import { useLikePost, useDeleteLikePost, useBookmarkPost, useDeleteBookmarkPost } from '@/lib/react-query/queries';
import PostStats from './PostStats';

type PostCardProps = {
    post: IPost;
}
const PostCard = ({ post }: PostCardProps) => {

    const { user } = useUserContext()

    const userId: number = +user.id as number

    return (
        <div className='flex w-full max-w-[468px] max-h h-auto border border-gray-800 rounded-md'>
            <div className='w-full flex flex-shrink flex-col gap-4 py-4'>
                <div className='flex flex-row gap-3 px-4'>
                    <Link to={`/profile/${post.user.id}`}>
                        <img
                            src={post.user.avatar}
                            alt={"creator"}
                            className='rounded-full w-[32px] lg:h-[32px]'
                        />
                    </Link>
                    <div className='flex flex-col'>
                        <p className='text-sm font-bold'>{post.user.username}</p>
                        <p className='text-[10px] text-gray-400'>{multiFormatDateString(post.timestamp)}</p>
                    </div>
                </div>

                <Carousel
                    items={post.media.map((mediaItem) => (
                        <img
                            key={mediaItem.id}
                            src={mediaItem.link_url || "assets/icons/profile-placeholder.svg"}
                            alt="post image"
                            className="h-auto w-full object-contain bg-black"
                        />
                    ))}
                />

                <div className='px-4'>
                    <PostStats post={post}/>

                    <div className='my-2'>
                        <span className='text-sm'><span className='font-bold'>{post.user.username}</span> {post.caption}</span>
                    </div>

                </div>
            </div>
            
        </div>
    )
}

export default PostCard