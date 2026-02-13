import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // If user is already logged in, redirect to bookmarks
  if (user) {
    redirect('/bookmarks');
  }

  return (
    <main className="min-h-screen bg-[url('/HistoryOfBookmarks_featuredimageNoText.webp')] from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4">
      <div className='text-4xl font-semibold mb-8 '>SmartBOOKMARK</div>
      <div className="max-w-screen w-full flex items-center justify-between gap-40">
        <div className="flex-1 text-left bg-gray-600 rounded-lg p-4">
          <p className="text-xl font-bold text-black mb-4">
            Bookmarks have been around since the days of handwritten codices  little ribbons tucked between pages to mark something worth returning to.
          </p>
          <p className="text-xl font-bold text-black mb-4">
          Fast forward to today: our books are browsers, our pages are URLs, and our ribbons have gone digital.
          </p>
          <p className="text-xl font-bold text-black mb-4">
          No more scribbling long links on scraps of paper.
          No more “I’ll remember this site” (you won’t).
          </p>
          
        </div>

        <div className="flex-1 bg-gray-800 rounded-lg p-8 shadow-xl border border-gray-700">
          <div className='flex items-center justify-between flex-col'>
            <div className='text-xl font-bold text-white'>let’s be honest — no one wants to write
<div className='text-blue-600'>https://very-long-and-confusing-url.com/article?id=48393</div>
on a sticky note.</div>
          </div>

          <div className="mt-8">
            <Link
              href="/login"
              className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Get Started
            </Link>
            <p className="text-gray-500 text-sm mt-4">
              Sign in with Google to start managing your bookmarks
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
