import React from 'react'
import { useGetSuggestedUsers, useFollowUser, useUnfollowUser } from '@/lib/react-query/queries'
import { Link } from 'react-router-dom'
import Loader from './Loader'
import SuggestPeopleHeader from './SuggestPeopleHeader'
import SuggestPeopleBody from './SuggestPeopleBody'

interface SuggestedPeopleProps {
    withHeader?: boolean;
}

const SuggestPeople = ({ withHeader }: SuggestedPeopleProps) => {
    const { data: suggestedUsers, isPending: isLoading } = useGetSuggestedUsers()
    const { mutateAsync: followUser } = useFollowUser()
    const { mutateAsync: unfollowUser } = useUnfollowUser()

    const handleFollowUser = async (userId: number, isFollowed: boolean) => {
        if (isFollowed) {
            await unfollowUser(userId)
        } else {
            await followUser(userId)
        }
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-32">
                <Loader />
            </div>
        )
    }

    const users = suggestedUsers?.data || []

    if (users.length === 0) {
        return null
    }

    return (
        <div className="w-full">
            {/* Header */}
            {withHeader && <SuggestPeopleHeader />}

            {/* Suggested Users List */}
            <SuggestPeopleBody users={users} handleFollowUser={handleFollowUser} />
        </div>
    )
}

export default SuggestPeople