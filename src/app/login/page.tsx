import LoginButton from '@/components/auth/LoginButton'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-md w-full px-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Smart Bookmark
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Save and organize your favorite links
            </p>
          </div>
          
          <LoginButton />
          
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-6">
            By signing in, you agree to use Google OAuth for authentication
          </p>
        </div>
      </div>
    </div>
  )
}
