import React from 'react';
import { Expense } from '../App';

interface ExpenseCardProps {
  expense: Expense;
  currentUserId: string;
}

export default function ExpenseCard({ expense, currentUserId }: ExpenseCardProps) {
  const isPayer = expense.payer.id === currentUserId;
  const userSplit = expense.splits[currentUserId] || 0;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">
          {expense.payer.avatar}
        </div>
        <div>
          <div className="text-gray-900">{expense.title}</div>
          <div className="text-gray-500 text-sm">
            {expense.payer.name} paid ${expense.amount.toFixed(2)}
          </div>
          <div className="text-gray-400 text-xs">{formatDate(expense.date)}</div>
        </div>
      </div>
      <div className="text-right">
        {isPayer ? (
          <div className="text-green-600">+${(expense.amount - userSplit).toFixed(2)}</div>
        ) : (
          <div className="text-red-600">-${userSplit.toFixed(2)}</div>
        )}
        <div className="text-gray-400 text-xs">
          {isPayer ? 'you lent' : 'you owe'}
        </div>
      </div>
    </div>
  );
}
