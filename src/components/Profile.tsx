import React from 'react';
import { ChevronRight, Moon, Bell, Download, LogOut, User as UserIcon } from 'lucide-react';
import { Screen } from '../App';
import { mockUsers } from './mockData';

interface ProfileProps {
  onNavigate: (screen: Screen) => void;
}

export default function Profile({ onNavigate }: ProfileProps) {
  const currentUser = mockUsers[0];

  const handleSettingClick = (setting: string) => {
    alert(`${setting} feature coming soon!`);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 bg-gradient-to-br from-blue-500 to-blue-600">
        <h1 className="text-white mb-6">Profile</h1>
        
        {/* User Info */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center text-3xl">
            {currentUser.avatar}
          </div>
          <div>
            <div className="text-white">{currentUser.name}</div>
            <div className="text-white/80 text-sm">user@chipin.app</div>
          </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="flex-1 overflow-y-auto bg-white rounded-t-3xl -mt-4 pt-6 px-6">
        <div className="space-y-2">
          {/* Account Section */}
          <div className="mb-4">
            <div className="text-gray-500 text-sm mb-2 px-2">Account</div>
            <button
              onClick={() => handleSettingClick('Edit Profile')}
              className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-900">Edit Profile</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Preferences Section */}
          <div className="mb-4">
            <div className="text-gray-500 text-sm mb-2 px-2">Preferences</div>
            <div className="space-y-2">
              <button
                onClick={() => handleSettingClick('Notifications')}
                className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-gray-900">Notifications</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button
                onClick={() => handleSettingClick('Theme')}
                className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <Moon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-gray-900">Theme</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">Light</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </button>
            </div>
          </div>

          {/* Data Section */}
          <div className="mb-4">
            <div className="text-gray-500 text-sm mb-2 px-2">Data</div>
            <button
              onClick={() => handleSettingClick('Export Data')}
              className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Download className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="text-gray-900">Export Data</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Logout */}
          <button
            onClick={() => handleSettingClick('Logout')}
            className="w-full bg-red-50 rounded-2xl p-4 flex items-center justify-between hover:bg-red-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-left">
                <div className="text-red-600">Logout</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* App Version */}
        <div className="text-center text-gray-400 text-sm mt-8 pb-6">
          ChipIn v1.0.0
        </div>
      </div>
    </div>
  );
}
