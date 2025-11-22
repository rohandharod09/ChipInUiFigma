import React from 'react';
import { ArrowLeft, Plus, UserPlus } from 'lucide-react';
import { Screen, Group } from '../App';
import { mockExpenses } from './mockData';
import ExpenseCard from './ExpenseCard';

interface GroupDetailsProps {
  onNavigate: (screen: Screen) => void;
  group: Group | null;
}

export default function GroupDetails({ onNavigate, group }: GroupDetailsProps) {
  if (!group) {
    return null;
  }

  const groupExpenses = mockExpenses.filter(exp => exp.groupId === group.id);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 bg-gradient-to-br from-blue-500 to-blue-600">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => onNavigate('groups')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white">{group.name}</h2>
        </div>

        {/* Members */}
        <div className="flex items-center gap-2 mb-4">
          {group.members.map(member => (
            <div
              key={member.id}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              {member.avatar}
            </div>
          ))}
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
            <UserPlus className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Balance Summary */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <div className="text-white/80 text-sm mb-1">Your balance</div>
          <div className={`text-2xl ${group.balance >= 0 ? 'text-green-100' : 'text-red-100'}`}>
            {group.balance >= 0 ? '+' : ''}${Math.abs(group.balance).toFixed(2)}
          </div>
          <div className="text-white/80 text-sm mt-1">
            {group.balance >= 0 ? 'Owed to you' : 'You owe'}
          </div>
        </div>
      </div>

      {/* Expenses List */}
      <div className="flex-1 overflow-y-auto bg-white rounded-t-3xl -mt-4 pt-6 px-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Expenses</h3>
          <div className="text-gray-500 text-sm">{groupExpenses.length} total</div>
        </div>

        <div className="space-y-3 pb-6">
          {groupExpenses.map(expense => (
            <ExpenseCard key={expense.id} expense={expense} currentUserId="user1" />
          ))}
        </div>

        {groupExpenses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">No expenses yet</div>
            <div className="text-gray-500 text-sm">Add an expense to get started</div>
          </div>
        )}
      </div>

      {/* FAB Button */}
      <button
        onClick={() => onNavigate('addExpenseStep1')}
        className="absolute bottom-24 right-8 w-14 h-14 bg-blue-600 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
