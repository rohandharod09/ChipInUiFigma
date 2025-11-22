import React, { useState } from 'react';
import { Plus, ChevronRight } from 'lucide-react';
import { Screen, Group } from '../App';
import { mockGroups } from './mockData';
import CreateGroupModal from './CreateGroupModal';

interface GroupsProps {
  onNavigate: (screen: Screen) => void;
  onGroupSelect: (group: Group) => void;
}

export default function Groups({ onNavigate, onGroupSelect }: GroupsProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [groups, setGroups] = useState(mockGroups);

  const handleCreateGroup = (newGroup: Omit<Group, 'id' | 'balance'>) => {
    const group: Group = {
      ...newGroup,
      id: `group${Date.now()}`,
      balance: 0,
    };
    setGroups([...groups, group]);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 bg-gradient-to-br from-blue-500 to-blue-600">
        <h1 className="text-white">Groups</h1>
      </div>

      {/* Groups List */}
      <div className="flex-1 overflow-y-auto bg-white rounded-t-3xl -mt-4 pt-6 px-6">
        <div className="space-y-3">
          {groups.map(group => (
            <button
              key={group.id}
              onClick={() => onGroupSelect(group)}
              className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="flex -space-x-1">
                    {group.members.slice(0, 2).map((member, idx) => (
                      <div
                        key={member.id}
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs border border-white"
                        style={{ zIndex: 10 - idx }}
                      >
                        {member.avatar}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-gray-900">{group.name}</div>
                  <div className="text-gray-500 text-sm">
                    {group.members.length} members
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right mr-2">
                  <div className={group.balance >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {group.balance >= 0 ? '+' : ''}${Math.abs(group.balance).toFixed(2)}
                  </div>
                  <div className="text-gray-400 text-xs">
                    {group.balance >= 0 ? 'owed to you' : 'you owe'}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          ))}
        </div>

        {groups.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">No groups yet</div>
            <div className="text-gray-500 text-sm">Create a group to start splitting expenses</div>
          </div>
        )}
      </div>

      {/* FAB Button */}
      <button
        onClick={() => setIsCreateModalOpen(true)}
        className="absolute bottom-24 right-8 w-14 h-14 bg-blue-600 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>

      {/* Create Group Modal */}
      <CreateGroupModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateGroup={handleCreateGroup}
      />
    </div>
  );
}