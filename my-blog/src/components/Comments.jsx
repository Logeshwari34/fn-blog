import React from 'react'
import { MessageSquare, Check, X } from 'lucide-react'

export default function Comments({ comments, posts, handleApproveComment, handleDeleteComment, darkMode }) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${textClass}`}>Comment Moderation</h2>

      <div className={`${cardBgClass} rounded-xl border ${borderClass} shadow-lg`}>
        {comments.map(comment => (
          <div key={comment.id} className={`p-6 border-b ${borderClass} last:border-b-0 hover:bg-opacity-50 hover:bg-gray-100 dark:hover:bg-gray-700 transition`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                  <span className={`font-medium ${textClass}`}>{comment.author}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    comment.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {comment.status}
                  </span>
                </div>
                <p className={`${textClass} ml-8`}>{comment.text}</p>
                <p className={`text-sm ${textSecondaryClass} ml-8 mt-2`}>
                  On: {posts.find(p => p.id === comment.postId)?.title}
                </p>
              </div>
              <div className="flex space-x-2 ml-4">
                {comment.status === 'pending' && (
                  <button
                    onClick={() => handleApproveComment(comment.id)}
                    className="p-2 text-green-600 bg-green-100 hover:bg-green-200 rounded-lg transition"
                  >
                    <Check className="w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={() => handleDeleteComment(comment.id)}
                  className="p-2 text-red-600 bg-red-100 hover:bg-red-200 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
