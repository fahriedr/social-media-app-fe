import { useBookmarkPost, useDeleteBookmarkPost, useDeleteLikePost, useLikePost } from '@/lib/react-query/queries';
import { IPost } from '@/types';
import * as Dialog from '@radix-ui/react-dialog'
import Modal from './Modal';

type PostStatsProps = {
    post: IPost
}

const PostStats = ({ post }: PostStatsProps) => {

    const {mutateAsync: likePost} = useLikePost()
    const {mutateAsync: deleteLikePost} = useDeleteLikePost()

    const {mutateAsync: bookmarkPost} = useBookmarkPost()
    const {mutateAsync: deleteBookmarkPost} = useDeleteBookmarkPost()

    const likePostHandler = async () => {

        const postId: number = +post.id as number

        if (post.isLiked) {
            await deleteLikePost(postId)
            return
        }

        await likePost(postId)
    }

    const bookmarkPostHandler = async () => {
        const postId: number = +post.id as number
        if (post.isBookmarked) {
            await deleteBookmarkPost(postId)
            return
        }
        await bookmarkPost(postId)
    }

    return (
        <>
            <div className='flex justify-between items-center z-20'>
                <div className='flex flex-row gap-2'>
                    <div className='flex flex-row gap-1 items-center'>
                        <img
                            onClick={likePostHandler}
                            src={`${post.isLiked ? '/assets/icons/liked.svg' : '/assets/icons/like.svg'}`}
                            alt='like'
                            width={20}
                            height={20}
                            className='cursor-pointer'
                        />
                        <p className='text-sm'>{post._count.likes || 0}</p>
                    </div>
                    <div className='flex flex-row gap-1 items-center'>
                        <Dialog.Root modal={true}>
                            <Dialog.Trigger asChild>
                                <img
                                    src='/assets/icons/chat.svg'
                                    alt='comments'
                                    width={20}
                                    height={20}
                                    className='cursor-pointer'
                                />
                            </Dialog.Trigger>
                            <Modal postId={post.id} commentsCount={post._count.comments} />
                        </Dialog.Root>
                        <p className='text-sm'>{post._count.comments || 0}</p>
                    </div>
                </div>
                <div className='flex flex-row gap-2'>
                    <img
                        onClick={bookmarkPostHandler}
                        src={`${post.isBookmarked ? '/assets/icons/saved.svg' : '/assets/icons/save.svg'}`}
                        alt='like'
                        width={20}
                        height={20}
                        className='cursor-pointer'
                    />
                </div>
            </div>
        </>
    )
}

export default PostStats