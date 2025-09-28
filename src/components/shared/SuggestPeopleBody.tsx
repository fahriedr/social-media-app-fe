import { SuggestedUser } from '@/types'
import React from 'react'
import { Link } from 'react-router-dom'

interface SuggestPeopleBodyProps {
    users: SuggestedUser[];
    handleFollowUser: (userId: number, isFollowed: boolean) => void;
}

const SuggestPeopleBody = ({ users, handleFollowUser }: SuggestPeopleBodyProps) => {
    return (
        <div className="space-y-4">
            {users.map((user: SuggestedUser) => (
                <div key={user.id} className="flex items-center justify-between group">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                        {/* Avatar */}
                        <Link to={`/profile/${user.id}`} className="flex-shrink-0">
                            <div className="relative">
                                <img
                                    src={user.avatar || "/assets/icons/profile-placeholder.svg"}
                                    alt={user.username}
                                    className="w-11 h-11 rounded-full object-cover border-2 border-transparent group-hover:border-light-4 transition-colors"
                                />
                                {/* Online indicator could go here if you have that data */}
                            </div>
                        </Link>

                        {/* User Info */}
                        <div className="flex flex-col min-w-0 flex-1">
                            <Link
                                to={`/profile/${user.id}`}
                                className="hover:opacity-70 transition-opacity"
                            >
                                <p className="text-light-1 text-sm font-semibold truncate">
                                    {user.username}
                                </p>
                            </Link>
                            <p className="text-light-3 text-xs truncate leading-tight">
                                {user.bio && user.bio.trim()
                                    ? user.bio.length > 35
                                        ? user.bio.slice(0, 35) + '...'
                                        : user.bio
                                    : 'Suggested for you'
                                }
                            </p>
                        </div>
                    </div>

                    {/* Follow Button */}
                    <div className="flex-shrink-0 ml-3">
                        <button
                            onClick={() => handleFollowUser(user.id, user.isFollowed || false)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 min-w-[70px] ${user.isFollowed
                                    ? 'bg-dark-4 text-light-2 border border-dark-4 hover:bg-dark-3 hover:border-light-4'
                                    : 'bg-primary-500 text-white hover:bg-primary-600 shadow-sm hover:shadow-md'
                                }`}
                        >
                            {user.isFollowed ? 'Following' : 'Follow'}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default SuggestPeopleBody