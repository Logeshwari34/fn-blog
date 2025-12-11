export const initialPosts = [
  { 
    id: 1, 
    title: 'Getting Started with React', 
    content: 'React is a powerful JavaScript library for building user interfaces...',
    status: 'published', 
    author: 'John Doe', 
    date: '2024-11-20',
    views: 1245,
    comments: 23,
    category: 'Technology',
    tags: 'react, javascript, tutorial',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    scheduledDate: null
  },
  { 
    id: 2, 
    title: 'Understanding Node.js', 
    content: 'Node.js is a JavaScript runtime built on Chrome V8 engine...',
    status: 'draft', 
    author: 'Jane Smith', 
    date: '2024-11-25',
    views: 0,
    comments: 0,
    category: 'Development',
    tags: 'nodejs, backend, javascript',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
    scheduledDate: null
  },
  { 
    id: 3, 
    title: 'Design Patterns in JavaScript', 
    content: 'Design patterns are reusable solutions to common problems...',
    status: 'review', 
    author: 'Bob Johnson', 
    date: '2024-11-27',
    views: 0,
    comments: 0,
    category: 'Programming',
    tags: 'patterns, javascript, architecture',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    scheduledDate: null
  }
];

export const initialComments = [
  { id: 1, postId: 1, author: 'Reader1', text: 'Great article!', status: 'pending' },
  { id: 2, postId: 1, author: 'Reader2', text: 'Very helpful, thanks!', status: 'approved' },
  { id: 3, postId: 1, author: 'Reader3', text: 'Could you explain more about hooks?', status: 'pending' }
];
