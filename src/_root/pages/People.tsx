import SuggestPeople from '@/components/shared/SuggestPeople'

const People = () => {
  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="user-container">
          {/* Page Header */}
          <div className="w-full max-w-5xl">
            <div className="flex flex-col gap-2 mb-8">
              <h1 className="h2-bold text-left w-full">Discover People</h1>
              <p className="text-light-3 small-medium md:base-regular">
                Find and connect with interesting people in your network
              </p>
            </div>
          </div>

          {/* Suggested Users Section */}
          <div className="w-full max-w-5xl">
            <div className="bg-dark-2 rounded-xl border border-dark-4 p-6 md:p-8">
              <SuggestPeople withHeader={true} />
            </div>
          </div>

          {/* Additional sections can be added here in the future */}
          <div className="w-full max-w-5xl mt-8">
            <div className="bg-dark-2 rounded-xl border border-dark-4 p-6 md:p-8">
              <h3 className="text-light-2 font-bold text-base mb-4">More ways to connect</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 md:p-4 bg-dark-3 rounded-lg hover:bg-dark-4 transition-colors cursor-pointer">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-primary-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-light-1 text-sm md:text-base font-semibold">Search People</p>
                    <p className="text-light-3 text-xs md:text-sm">Find users by username or name</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 md:p-4 bg-dark-3 rounded-lg hover:bg-dark-4 transition-colors cursor-pointer">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-light-1 text-sm md:text-base font-semibold">Popular Users</p>
                    <p className="text-light-3 text-xs md:text-sm">Discover trending creators</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 md:p-4 bg-dark-3 rounded-lg hover:bg-dark-4 transition-colors cursor-pointer">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-light-1 text-sm md:text-base font-semibold">Mutual Friends</p>
                    <p className="text-light-3 text-xs md:text-sm">People you might know</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics or Info Section */}
          <div className="w-full max-w-5xl mt-8">
            <div className="bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-xl border border-primary-500/20 p-6 md:p-8">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-light-1 font-bold text-base md:text-lg lg:text-xl">Connect & Grow</h3>
                  <p className="text-light-3 text-xs sm:text-sm md:text-base mt-1">
                    Following users helps you discover amazing content and stay connected with your interests.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default People