import React from 'react'
import { BarChart3, MessageSquare, TrendingUp } from 'lucide-react'

export default function Analytics({ posts, comments, darkMode }) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${textClass}`}>Analytics & Reporting</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className={`text-lg font-semibold ${textClass}`}>Page Views</h3>
          </div>
          <p className={`text-3xl font-bold ${textClass}`}>
            {posts.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
          </p>
          <p className={`text-sm ${textSecondaryClass} mt-2`}>Total across all posts</p>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
            <h3 className={`text-lg font-semibold ${textClass}`}>Comments</h3>
          </div>
          <p className={`text-3xl font-bold ${textClass}`}>{comments.length}</p>
          <p className={`text-sm ${textSecondaryClass} mt-2`}>
            {comments.filter(c => c.status === 'pending').length} pending approval
          </p>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className={`text-lg font-semibold ${textClass}`}>Avg. Time</h3>
          </div>
          <p className={`text-3xl font-bold ${textClass}`}>4:32</p>
          <p className={`text-sm ${textSecondaryClass} mt-2`}>Minutes per page</p>
        </div>
      </div>

      <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
        <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Popular Posts</h3>
        <div className="space-y-3">
          {posts
            .slice()
            .sort((a, b) => b.views - a.views)
            .slice(0, 5)
            .map((post, index) => (
              <div key={post.id} className={`flex items-center justify-between py-3 border-b ${borderClass} last:border-b-0`}>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                  {post.image && (
                    <img src={post.image} alt={post.title} className="w-16 h-16 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className={`font-medium ${textClass}`}>{post.title}</p>
                    <p className={`text-sm ${textSecondaryClass}`}>{post.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${textClass}`}>{post.views.toLocaleString()}</p>
                  <p className={`text-sm ${textSecondaryClass}`}>views</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
