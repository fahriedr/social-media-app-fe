import { multiFormatDateString } from '@/lib/utils';
import { IPost } from '@/types';
import { Link } from 'react-router-dom';
import Carousel from './Carousel';
import PostStats from './PostStats';
import { useUserContext } from '@/context/AuthContext';
import { useFollowUser, useUnfollowUser } from '@/lib/react-query/queries';
import { Skeleton } from '@/components/ui/skeleton'

type PostCardProps = {
    post: IPost;
} 

const PostCard = ({ post }: PostCardProps) => {

    const { user } = useUserContext()

    const userId: number = +user.id as number

    const { mutateAsync: followUser } = useFollowUser()
    const { mutateAsync: unfollowUser } = useUnfollowUser()

    const followHandler = async () => {

        if (post.user.isFollowed) {
            await unfollowUser(post.user_id)
            return
        }

        await followUser(post.user_id)
    }

    return (
        <div className='flex w-full max-w-[468px] max-h h-auto border border-gray-800 rounded-md'>
            <div className='w-full flex flex-col gap-4 py-4'>
                <div className='flex justify-between'>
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
                    <div className='flex px-4'>
                        {
                            userId === post.user_id ?
                            <>
                            <Link to={`/update-post/${post.id}`}>
                                <img
                                    src='/assets/icons/edit.svg'
                                    alt='edit'
                                    width={20}
                                    height={20}
                                    className='cursor-pointer'
                                />
                            </Link>
                            </>
                            :
                            <>
                                {
                                    post.user.isFollowed ?
                                    <>
                                        <button className='bg-black px-4 py-0 rounded-md border border-white' onClick={followHandler}>
                                            <span className='text-[12px] font-semibold tracking-wide'>Following</span>
                                        </button>
                                    </>
                                    :
                                    <button className='bg-primary-500 px-4 py-0 rounded-md' onClick={followHandler}>
                                        <span className='text-[12px] font-semibold tracking-wide'>Follow</span>
                                    </button>
                                }
                            </>

                        }
                    </div>
                </div>

                <Carousel
                    items={post.media.map((mediaItem, index) => (
                        <>
                            { mediaItem ?
                                <img
                                    key={index}
                                    src={mediaItem || "assets/icons/profile-placeholder.svg"}
                                    alt="post image"
                                    className="w-full h-auto max-h-[480px] min-h-[300px] object-cover bg-black"
                                />
                                : 
                                <Skeleton className="w-full h-[300px] object-contain" />
                            }
                        </>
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