import React from 'react'
import { BarChart3, FileText, Plus, MessageSquare, TrendingUp, Settings } from 'lucide-react'

export default function NavTabs({ activeTab, setActiveTab, darkMode }) {
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'posts', label: 'Posts', icon: FileText },
    { id: 'new', label: 'New Post', icon: Plus },
    { id: 'comments', label: 'Comments', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b`}>
      <nav className="flex space-x-8">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : `border-transparent ${textSecondaryClass} hover:text-gray-700`
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
