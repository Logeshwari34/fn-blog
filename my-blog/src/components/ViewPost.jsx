import React from 'react'
import { User, Calendar, Eye, MessageSquare, Heart, Share2, Bookmark } from 'lucide-react'

export default function ViewPost({ viewingPost, getStatusColor, darkMode }) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';

  return (
    <article className={`${cardBgClass} rounded-xl border ${borderClass} overflow-hidden shadow-lg`}>
      {viewingPost.image && (
        <img src={viewingPost.image} alt={viewingPost.title} className="w-full h-96 object-cover" />
      )}
      <div className="p-8">
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            {viewingPost.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(viewingPost.status)}`}>
            {viewingPost.status}
          </span>
        </div>
        
        <h1 className={`text-4xl font-bold ${textClass} mb-4`}>{viewingPost.title}</h1>
        
        <div className={`flex items-center space-x-6 text-sm ${textClass} mb-6`}>
          <span className="flex items-center">
            <User className="w-4 h-4 mr-2" />
            {viewingPost.author}
          </span>
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            {viewingPost.date}
          </span>
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-2" />
            {viewingPost.views} views
          </span>
          <span className="flex items-center">
            <MessageSquare className="w-4 h-4 mr-2" />
            {viewingPost.comments} comments
          </span>
        </div>

        <div className={`prose max-w-none ${textClass}`}>
          <p className="text-lg leading-relaxed whitespace-pre-wrap">{viewingPost.content}</p>
        </div>

        {viewingPost.tags && (
          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200">
            {viewingPost.tags.split(',').map((tag, index) => (
              <span key={index} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                #{tag.trim()}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center space-x-3 mt-6 pt-6 border-t border-gray-200">
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <Heart className="w-4 h-4" />
            <span>Like</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
            <Bookmark className="w-4 h-4" />
            <span>Bookmark</span>
          </button>
        </div>
      </div>
    </article>
  )
}
