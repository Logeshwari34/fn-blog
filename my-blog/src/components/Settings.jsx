import React from 'react'
import { Moon, Sun, Bell, Save, LogOut } from 'lucide-react'

export default function Settings({
  darkMode,
  setDarkMode,
  notifications,
  setNotifications,
  autoSave,
  setAutoSave,
  currentUser,
  handleLogout
}) {
  const cardBgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${textClass}`}>Settings</h2>

      <div className={`${cardBgClass} p-6 rounded-xl border ${borderClass} shadow-lg space-y-6`}>
        <div>
          <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Appearance</h3>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-3">
              {darkMode ? <Moon className="w-5 h-5 text-gray-400" /> : <Sun className="w-5 h-5 text-yellow-500" />}
              <div>
                <p className={`font-medium ${textClass}`}>Dark Mode</p>
                <p className={`text-sm ${textSecondaryClass}`}>Switch between light and dark theme</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className={`border-t ${borderClass} pt-6`}>
          <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Notifications</h3>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-gray-400" />
              <div>
                <p className={`font-medium ${textClass}`}>Push Notifications</p>
                <p className={`text-sm ${textSecondaryClass}`}>Receive notifications for comments and updates</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${notifications ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${notifications ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className={`border-t ${borderClass} pt-6`}>
          <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Editor Settings</h3>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-3">
              <Save className="w-5 h-5 text-gray-400" />
              <div>
                <p className={`font-medium ${textClass}`}>Auto-Save</p>
                <p className={`text-sm ${textSecondaryClass}`}>Automatically save drafts while writing</p>
              </div>
            </div>
            <button
              onClick={() => setAutoSave(!autoSave)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${autoSave ? 'bg-blue-600' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${autoSave ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className={`border-t ${borderClass} pt-6`}>
          <h3 className={`text-lg font-semibold ${textClass} mb-4`}>Account</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className={`font-medium ${textClass}`}>Username</p>
                <p className={`text-sm ${textSecondaryClass}`}>{currentUser.name}</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className={`font-medium ${textClass}`}>Role</p>
                <p className={`text-sm ${textSecondaryClass} capitalize`}>{currentUser.role}</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`border-t ${borderClass} pt-6`}>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-md"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}
