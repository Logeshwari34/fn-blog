import React from 'react'
import { FileText } from 'lucide-react'

export default function Header({ currentUser, darkMode }) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';

  return (
    <div className={`${cardBgClass} border-b ${borderClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className={`text-xl font-bold ${textClass}`}>Blog Management System</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`text-sm ${textClass}`}>
              {currentUser.name} ({currentUser.role})
            </span>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold">
              {currentUser.name.charAt(0)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
