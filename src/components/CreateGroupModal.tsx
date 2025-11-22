import React, { useState } from 'react';
import { X, Users, Check } from 'lucide-react';
import { User, Group } from '../App';
import { mockUsers } from './mockData';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (group: Omit<Group, 'id' | 'balance'>) => void;
}

export default function CreateGroupModal({ isOpen, onClose, onCreateGroup }: CreateGroupModalProps) {
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<User[]>([mockUsers[0]]);

  if (!isOpen) return null;

  const handleMemberToggle = (user: User) => {
    if (selectedMembers.find(m => m.id === user.id)) {
      if (selectedMembers.length > 1) {
        setSelectedMembers(selectedMembers.filter(m => m.id !== user.id));
      }
    } else {
      setSelectedMembers([...selectedMembers, user]);
    }
  };

  const handleCreate = () => {
    if (groupName.trim() && selectedMembers.length > 0) {
      onCreateGroup({
        name: groupName,
        members: selectedMembers,
      });
      // Reset form
      setGroupName('');
      setSelectedMembers([mockUsers[0]]);
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end"
      onClick={handleBackdropClick}
    >
      {/* Modal Content - Slides up from bottom */}
      <div className="w-full bg-white rounded-t-3xl max-h-[85%] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <h2>Create Group</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Group Name Input */}
          <div>
            <label className="block text-gray-700 mb-2">Group Name</label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g., Weekend Trip, Roommates, etc."
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:outline-none"
              autoFocus
            />
          </div>

          {/* Members Selection */}
          <div>
            <label className="block text-gray-700 mb-2">
              Add Members ({selectedMembers.length})
            </label>
            <div className="space-y-2">
              {mockUsers.map(user => {
                const isSelected = selectedMembers.find(m => m.id === user.id);
                const isCurrentUser = user.id === 'user1';
                return (
                  <button
                    key={user.id}
                    onClick={() => !isCurrentUser && handleMemberToggle(user)}
                    disabled={isCurrentUser}
                    className={`w-full px-4 py-3 rounded-2xl flex items-center justify-between transition-colors ${
                      isSelected
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    } ${isCurrentUser ? 'opacity-60 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">
                        {user.avatar}
                      </div>
                      <div className="text-left">
                        <div className="text-gray-900">
                          {user.name}
                          {isCurrentUser && ' (You)'}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Members Preview */}
          {selectedMembers.length > 1 && (
            <div className="bg-blue-50 rounded-2xl p-4">
              <div className="text-gray-600 text-sm mb-2">Group Members</div>
              <div className="flex flex-wrap gap-2">
                {selectedMembers.map(member => (
                  <div
                    key={member.id}
                    className="bg-white px-3 py-1 rounded-full flex items-center gap-2"
                  >
                    <span>{member.avatar}</span>
                    <span className="text-sm">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="p-6 border-t border-gray-200">
          <button
            onClick={handleCreate}
            disabled={!groupName.trim() || selectedMembers.length === 0}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            Create Group
          </button>
        </div>
      </div>
    </div>
  );
}
