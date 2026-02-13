import LoginButton from '@/components/auth/LoginButton'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="relative">
        {/* Book */}
        <div className="relative">
          {/* Book cover */}
          <div className="relative w-96 h-[500px] bg-gradient-to-br from-amber-700 to-amber-900 rounded-r-xl shadow-2xl">
            {/* Book spine shadow */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/20 to-transparent"></div>
            
            {/* Book pages effect */}
            <div className="absolute right-0 top-2 bottom-2 w-2 bg-white/90 rounded-r-sm"></div>
            <div className="absolute right-1 top-3 bottom-3 w-2 bg-white/70 rounded-r-sm"></div>
            <div className="absolute right-2 top-4 bottom-4 w-2 bg-white/50 rounded-r-sm"></div>
            
            {/* Book content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-12 py-16">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">📚</div>
                <h2 className="text-3xl font-bold text-amber-100 mb-2">Smart Bookmarks</h2>
                <div className="w-32 h-0.5 bg-amber-400 mx-auto mb-3"></div>
                <p className="text-sm text-amber-200">Your Personal Collection</p>
              </div>

              {/* Login section */}
              <div className="mt-8 w-full">
                <div className="mb-6">
                  <h1 className="text-xl font-semibold text-amber-100 mb-2 text-center">
                    Welcome Back
                  </h1>
                  <p className="text-amber-200 text-sm text-center">
                    Sign in to access your bookmarks
                  </p>
                </div>
                
                <LoginButton />
                
                <p className="text-xs text-amber-200 text-center mt-4">
                  Secured with Google OAuth
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
