import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Screen } from '../App';
import { mockExpenses, mockUsers } from './mockData';

interface BalancesProps {
  onNavigate: (screen: Screen) => void;
}

interface Balance {
  user: typeof mockUsers[0];
  amount: number;
  type: 'owe' | 'owed';
}

export default function Balances({ onNavigate }: BalancesProps) {
  // Calculate balances
  const currentUserId = 'user1';
  const balanceMap = new Map<string, number>();

  mockExpenses.forEach(expense => {
    expense.participants.forEach(participant => {
      if (participant.id !== currentUserId) {
        const split = expense.splits[participant.id] || 0;
        const currentUserSplit = expense.splits[currentUserId] || 0;

        if (expense.payer.id === currentUserId) {
          // Current user paid, others owe them
          balanceMap.set(
            participant.id,
            (balanceMap.get(participant.id) || 0) + split
          );
        } else if (expense.payer.id === participant.id) {
          // Other user paid, current user owes them
          balanceMap.set(
            participant.id,
            (balanceMap.get(participant.id) || 0) - currentUserSplit
          );
        }
      }
    });
  });

  const balances: Balance[] = Array.from(balanceMap.entries())
    .map(([userId, amount]) => ({
      user: mockUsers.find(u => u.id === userId)!,
      amount: Math.abs(amount),
      type: amount >= 0 ? 'owed' : 'owe'
    }))
    .filter(b => b.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const youOweBalances = balances.filter(b => b.type === 'owe');
  const owedToYouBalances = balances.filter(b => b.type === 'owed');

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-6 bg-gradient-to-br from-blue-500 to-blue-600">
        <h1 className="text-white">Balances</h1>
      </div>

      {/* Balances List */}
      <div className="flex-1 overflow-y-auto bg-white rounded-t-3xl -mt-4 pt-6 px-6">
        {/* You Owe Section */}
        {youOweBalances.length > 0 && (
          <div className="mb-6">
            <h3 className="text-red-600 mb-3">You owe</h3>
            <div className="space-y-3">
              {youOweBalances.map(balance => (
                <button
                  key={balance.user.id}
                  onClick={() => alert('View detailed breakdown')}
                  className="w-full bg-red-50 rounded-2xl p-4 flex items-center justify-between hover:bg-red-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-xl">
                      {balance.user.avatar}
                    </div>
                    <div className="text-left">
                      <div className="text-gray-900">{balance.user.name}</div>
                      <div className="text-gray-500 text-sm">
                        Settle up
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-red-600">
                      ${balance.amount.toFixed(2)}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Owed to You Section */}
        {owedToYouBalances.length > 0 && (
          <div className="mb-6">
            <h3 className="text-green-600 mb-3">Owed to you</h3>
            <div className="space-y-3">
              {owedToYouBalances.map(balance => (
                <button
                  key={balance.user.id}
                  onClick={() => alert('View detailed breakdown')}
                  className="w-full bg-green-50 rounded-2xl p-4 flex items-center justify-between hover:bg-green-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">
                      {balance.user.avatar}
                    </div>
                    <div className="text-left">
                      <div className="text-gray-900">{balance.user.name}</div>
                      <div className="text-gray-500 text-sm">
                        Request payment
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-green-600">
                      ${balance.amount.toFixed(2)}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {balances.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">All settled up!</div>
            <div className="text-gray-500 text-sm">You have no outstanding balances</div>
          </div>
        )}
      </div>
    </div>
  );
}
