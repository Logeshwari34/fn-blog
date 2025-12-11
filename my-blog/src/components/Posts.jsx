import React from 'react'
import { Search, Plus } from 'lucide-react'

export default function Posts({
  posts,
  getStatusColor,
  handleViewPost,
  handleEditPost,
  handleDeletePost,
  setActiveTab,
  darkMode,
  setSearchQuery,
  searchQuery
}) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-bold ${textClass}`}>All Posts</h2>
        <div className="flex items-center space-x-3">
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
          <button
            onClick={() => {
              setActiveTab('new');
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Post</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <div key={post.id} className={`${cardBgClass} rounded-xl border ${borderClass} overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105`}>
            {post.image && (
              <div className="relative h-48 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                  {post.status}
                </span>
              </div>
            )}
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">{post.category}</span>
                {post.scheduledDate && (
                  <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded flex items-center">
                    Scheduled
                  </span>
                )}
              </div>
              <h3 className={`text-lg font-bold ${textClass} mb-2 line-clamp-2`}>{post.title}</h3>
              <p className={`text-sm ${textSecondaryClass} mb-4 line-clamp-2`}>{post.content}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" />
                    {post.views}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" />
                    {post.comments}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleViewPost(post)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <span>View</span>
                </button>
                <button
                  onClick={() => handleEditPost(post)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className="flex items-center justify-center px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
