import React from 'react'
import { Link } from 'react-router-dom'

const SuggestPeopleHeader = () => {
  return (
    <div className="flex justify-between items-center mb-6">
        <h3 className="text-light-2 font-bold text-base">Suggested for you</h3>
        <Link
            to="/explore/users" 
            className="text-light-3 text-sm font-semibold hover:text-white transition-colors"
        >
            See All
        </Link>
    </div>
  )
}

export default SuggestPeopleHeader