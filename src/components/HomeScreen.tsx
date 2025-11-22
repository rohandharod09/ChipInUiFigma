import React from 'react';
import { Plus, ArrowUpRight, ArrowDownLeft, ChevronRight } from 'lucide-react';
import { Screen } from '../App';
import ExpenseCard from './ExpenseCard';
import { mockExpenses, mockUsers } from './mockData';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  // Calculate balances from mock data
  const currentUserId = 'user1';
  let youOwe = 0;
  let owedToYou = 0;

  mockExpenses.forEach(expense => {
    const split = expense.splits[currentUserId];
    if (split) {
      if (expense.payer.id === currentUserId) {
        // You paid, others owe you
        const totalOwed = Object.entries(expense.splits)
          .filter(([id]) => id !== currentUserId)
          .reduce((sum, [, amount]) => sum + amount, 0);
        owedToYou += totalOwed;
      } else {
        // Someone else paid, you owe them
        youOwe += split;
      }
    }
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 bg-gradient-to-br from-blue-500 to-blue-600">
        <h1 className="text-white mb-6">ChipIn</h1>
        
        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <ArrowUpRight className="w-4 h-4 text-red-200" />
              <span className="text-white/80 text-sm">You owe</span>
            </div>
            <div className="text-white">${youOwe.toFixed(2)}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <ArrowDownLeft className="w-4 h-4 text-green-200" />
              <span className="text-white/80 text-sm">Owed to you</span>
            </div>
            <div className="text-white">${owedToYou.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 pt-6 px-6">
        <div className="flex items-center justify-between mb-4">
          <h2>Recent Expenses</h2>
          <button className="text-blue-600 text-sm">View All</button>
        </div>

        <div className="space-y-3">
          {mockExpenses.slice(0, 5).map(expense => (
            <ExpenseCard key={expense.id} expense={expense} currentUserId={currentUserId} />
          ))}
        </div>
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
