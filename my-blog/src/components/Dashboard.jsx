import React from 'react'
import { FileText, Check, Clock, TrendingUp, Search, MessageSquare } from 'lucide-react'

export default function Dashboard({ posts, comments, searchQuery, setSearchQuery, getStatusColor, darkMode }) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${textClass}`}>Dashboard Overview</h2>
        <div className="flex items-center space-x-2">
          <Search className={`w-5 h-5 ${textSecondaryClass}`} />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${borderClass} ${cardBgClass} ${textClass} focus:ring-2 focus:ring-blue-500`}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Posts</p>
              <p className="text-3xl font-bold text-blue-900 mt-2">{posts.length}</p>
              <p className="text-xs text-gray-500 mt-1">+3 this month</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Published</p>
              <p className="text-3xl font-bold text-green-900 mt-2">
                {posts.filter(p => p.status === 'published').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Live content</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Check className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 font-medium">Pending Review</p>
              <p className="text-3xl font-bold text-yellow-900 mt-2">
                {posts.filter(p => p.status === 'review').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Awaiting approval</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Total Views</p>
              <p className="text-3xl font-bold text-purple-900 mt-2">
                {posts.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">+12% from last week</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
          <h3 className={`text-lg font-semibold ${textClass} mb-4 flex items-center`}>
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            Recent Posts
          </h3>
          <div className="space-y-3">
            {posts.slice(0, 5).map(post => (
              <div key={post.id} className={`flex items-center justify-between py-3 border-b ${borderClass} hover:bg-opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700 px-2 rounded transition`}>
                <div className="flex items-center space-x-3">
                  {post.image && (
                    <img src={post.image} alt={post.title} className="w-12 h-12 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className={`font-medium ${textClass}`}>{post.title}</p>
                    <p className={`text-sm ${textSecondaryClass}`}>by {post.author} • {post.date}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                  {post.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg`}>
          <h3 className={`text-lg font-semibold ${textClass} mb-4 flex items-center`}>
            <MessageSquare className="w-5 h-5 mr-2 text-green-600" />
            Recent Comments
          </h3>
          <div className="space-y-3">
            {comments.slice(0, 5).map(comment => (
              <div key={comment.id} className={`py-3 border-b ${borderClass} hover:bg-opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700 px-2 rounded transition`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`font-medium ${textClass}`}>{comment.author}</p>
                    <p className={`text-sm ${textSecondaryClass} mt-1`}>{comment.text}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    comment.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {comment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
