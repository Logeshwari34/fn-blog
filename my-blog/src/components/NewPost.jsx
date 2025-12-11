import React from 'react'
import { Save, Send, Calendar as CalendarIcon, X, Upload, XCircle } from 'lucide-react'

export default function NewPost({
  editingPost,
  newPost,
  setNewPost,
  setEditingPost,
  imagePreview,
  setImagePreview,
  handleImageUpload,
  handleCreatePost,
  darkMode
}) {
  const currentPost = editingPost || newPost;
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${textClass}`}>
        {editingPost ? 'Edit Post' : 'Create New Post'}
      </h2>
      
      <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg space-y-6`}>
        <div>
          <label className={`block text-sm font-medium ${textClass} mb-2`}>Title</label>
          <input
            type="text"
            value={currentPost.title}
            onChange={(e) => editingPost 
              ? setEditingPost({...editingPost, title: e.target.value})
              : setNewPost({...newPost, title: e.target.value})}
            className={`w-full px-4 py-3 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            placeholder="Enter post title..."
          />
        </div>

        <div>
          <label className={`block text-sm font-medium ${textClass} mb-2`}>Featured Image</label>
          <div className="space-y-3">
            {(imagePreview || currentPost.image) && (
              <div className="relative">
                <img 
                  src={imagePreview || currentPost.image} 
                  alt="Preview" 
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  onClick={() => {
                    setImagePreview('');
                    editingPost 
                      ? setEditingPost({...editingPost, image: ''})
                      : setNewPost({...newPost, image: ''});
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            )}
            <label className="flex items-center justify-center space-x-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition">
              <Upload className="w-5 h-5 text-gray-400" />
              <span className={textSecondaryClass}>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, !!editingPost)}
                className="hidden"
              />
            </label>
            <input
              type="text"
              value={currentPost.image}
              onChange={(e) => {
                setImagePreview(e.target.value);
                editingPost 
                  ? setEditingPost({...editingPost, image: e.target.value})
                  : setNewPost({...newPost, image: e.target.value});
              }}
              className={`w-full px-4 py-2 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500`}
              placeholder="Or paste image URL..."
            />
          </div>
        </div>

        <div>
          <label className={`block text-sm font-medium ${textClass} mb-2`}>Content</label>
          <textarea
            value={currentPost.content}
            onChange={(e) => editingPost 
              ? setEditingPost({...editingPost, content: e.target.value})
              : setNewPost({...newPost, content: e.target.value})}
            rows={12}
            className={`w-full px-4 py-3 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            placeholder="Write your content here..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>Category</label>
            <input
              type="text"
              value={currentPost.category}
              onChange={(e) => editingPost 
                ? setEditingPost({...editingPost, category: e.target.value})
                : setNewPost({...newPost, category: e.target.value})}
              className={`w-full px-4 py-2 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500`}
              placeholder="e.g., Technology"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>Tags</label>
            <input
              type="text"
              value={currentPost.tags}
              onChange={(e) => editingPost 
                ? setEditingPost({...editingPost, tags: e.target.value})
                : setNewPost({...newPost, tags: e.target.value})}
              className={`w-full px-4 py-2 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500`}
              placeholder="react, javascript, tutorial"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>Schedule Date</label>
            <input
              type="datetime-local"
              value={currentPost.scheduledDate}
              onChange={(e) => editingPost 
                ? setEditingPost({...editingPost, scheduledDate: e.target.value})
                : setNewPost({...newPost, scheduledDate: e.target.value})}
              className={`w-full px-4 py-2 border ${borderClass} ${cardBgClass} ${textClass} rounded-lg focus:ring-2 focus:ring-blue-500`}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4">
          <button
            onClick={() => handleCreatePost(false)}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition shadow-md hover:shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save as Draft</span>
          </button>
          
          <button
            onClick={() => handleCreatePost(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-lg"
          >
            <Send className="w-4 h-4" />
            <span>Publish Now</span>
          </button>

          {currentPost.scheduledDate && (
            <button
              onClick={() => handleCreatePost(false)}
              className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md hover:shadow-lg"
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Schedule Post</span>
            </button>
          )}

          {editingPost && (
            <button
              onClick={() => {
                setEditingPost(null);
                setImagePreview('');
              }}
              className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-md hover:shadow-lg"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
