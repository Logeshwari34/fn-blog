import React, { useState } from 'react'
import Header from './Header'
import NavTabs from './NavTabs'
import Login from './Login'
import Dashboard from './Dashboard'
import Posts from './Posts'
import NewPost from './NewPost'
import ViewPost from './ViewPost'
import Comments from './Comments'
import Analytics from './Analytics'
import Settings from './Settings'
import { initialPosts, initialComments } from '../data/seed'

export default function BlogManagementSystem(){
  // state copied from your original file, small adjustments
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [posts, setPosts] = useState(initialPosts);
  const [comments, setComments] = useState(initialComments);

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    image: '',
    status: 'draft',
    scheduledDate: ''
  });

  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    const username = loginForm.username.trim();
    const password = loginForm.password.trim();
    
    if (username === 'loki' && password === 'loki@123') {
      setIsLoggedIn(true);
      setCurrentUser({ name: 'Loki', role: 'admin' });
      setLoginError('');
    } else {
      setLoginError('Invalid username or password. Please use loki/loki@123');
    }
  };

  const quickLogin = () => {
    setLoginForm({ username: 'loki', password: 'loki@123' });
    setTimeout(() => handleLogin(), 100);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginForm({ username: '', password: '' });
    setActiveTab('dashboard');
  };

  const handleImageUpload = (e, forEditing = false) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        if (forEditing && editingPost) {
          setEditingPost({...editingPost, image: reader.result});
        } else {
          setNewPost({...newPost, image: reader.result});
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = (publish = false) => {
    const postData = editingPost || newPost;
    if (postData.title && postData.content) {
      const post = {
        id: editingPost ? editingPost.id : posts.length + 1,
        title: postData.title,
        content: postData.content,
        status: publish ? 'published' : (currentUser.role === 'author' ? 'review' : 'draft'),
        author: currentUser.name,
        date: new Date().toISOString().split('T')[0],
        views: editingPost ? editingPost.views : 0,
        comments: editingPost ? editingPost.comments : 0,
        category: postData.category || 'Uncategorized',
        tags: postData.tags,
        image: postData.image || '',
        scheduledDate: postData.scheduledDate || null
      };
      
      if (editingPost) {
        setPosts(posts.map(p => p.id === editingPost.id ? post : p));
        setEditingPost(null);
      } else {
        setPosts([...posts, post]);
      }
      
      setNewPost({ title: '', content: '', category: '', tags: '', image: '', status: 'draft', scheduledDate: '' });
      setImagePreview('');
      setActiveTab('posts');
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setImagePreview(post.image);
    setActiveTab('new');
  };

  const handleDeletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== id));
    }
  };

  const handleViewPost = (post) => {
    setViewingPost(post);
  };

  const handlePublishPost = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, status: 'published' } : post
    ));
  };

  const handleApproveComment = (id) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, status: 'approved' } : comment
    ));
  };

  const handleDeleteComment = (id) => {
    setComments(comments.filter(comment => comment.id !== id));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'published': return darkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800';
      case 'draft': return darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800';
      case 'review': return darkMode ? 'bg-yellow-900 text-yellow-200' : 'bg-yellow-100 text-yellow-800';
      default: return darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // login screen
  if (!isLoggedIn) {
    return (
      <Login
        loginForm={loginForm}
        setLoginForm={setLoginForm}
        handleLogin={handleLogin}
        loginError={loginError}
        quickLogin={quickLogin}
      />
    );
  }

  // viewing single post
  if (viewingPost) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header currentUser={currentUser} darkMode={darkMode} />
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <button
              onClick={() => setViewingPost(null)}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <span>Back to Posts</span>
            </button>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ViewPost viewingPost={viewingPost} getStatusColor={getStatusColor} darkMode={darkMode} />
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <Header currentUser={currentUser} darkMode={darkMode} />
      <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            posts={posts}
            comments={comments}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            getStatusColor={getStatusColor}
            darkMode={darkMode}
          />
        )}
        {activeTab === 'posts' && (
          <Posts
            posts={filteredPosts}
            getStatusColor={getStatusColor}
            handleViewPost={handleViewPost}
            handleEditPost={handleEditPost}
            handleDeletePost={handleDeletePost}
            setActiveTab={setActiveTab}
            darkMode={darkMode}
            setSearchQuery={setSearchQuery}
            searchQuery={searchQuery}
          />
        )}
        {activeTab === 'new' && (
          <NewPost
            editingPost={editingPost}
            newPost={newPost}
            setNewPost={setNewPost}
            setEditingPost={setEditingPost}
            imagePreview={imagePreview}
            setImagePreview={setImagePreview}
            handleImageUpload={handleImageUpload}
            handleCreatePost={handleCreatePost}
            darkMode={darkMode}
          />
        )}
        {activeTab === 'comments' && (
          <Comments
            comments={comments}
            posts={posts}
            handleApproveComment={handleApproveComment}
            handleDeleteComment={handleDeleteComment}
            darkMode={darkMode}
          />
        )}
        {activeTab === 'analytics' && (
          <Analytics posts={posts} comments={comments} darkMode={darkMode} />
        )}
        {activeTab === 'settings' && (
          <Settings
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            notifications={notifications}
            setNotifications={setNotifications}
            autoSave={autoSave}
            setAutoSave={setAutoSave}
            currentUser={currentUser}
            handleLogout={handleLogout}
          />
        )}
      </div>
    </div>
  )
}
