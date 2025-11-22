import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Screen, Expense } from '../App';

interface AddExpenseStep2Props {
  onNavigate: (screen: Screen) => void;
  expenseData: Partial<Expense>;
}

export default function AddExpenseStep2({ onNavigate, expenseData }: AddExpenseStep2Props) {
  const [splits, setSplits] = useState<{ [userId: string]: number }>({});

  useEffect(() => {
    // Initialize equal splits
    if (expenseData.participants && expenseData.amount) {
      const equalAmount = expenseData.amount / expenseData.participants.length;
      const initialSplits: { [userId: string]: number } = {};
      expenseData.participants.forEach(participant => {
        initialSplits[participant.id] = parseFloat(equalAmount.toFixed(2));
      });
      setSplits(initialSplits);
    }
  }, [expenseData]);

  const handleSplitChange = (userId: string, value: string) => {
    setSplits({
      ...splits,
      [userId]: parseFloat(value) || 0
    });
  };

  const totalSplit = Object.values(splits).reduce((sum, val) => sum + val, 0);
  const isValid = Math.abs(totalSplit - (expenseData.amount || 0)) < 0.01;

  const handleSave = () => {
    if (isValid) {
      // In a real app, this would save to backend
      alert('Expense saved successfully!');
      onNavigate('home');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => onNavigate('addExpenseStep1')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h2>Split Details</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Expense Summary */}
        <div className="bg-blue-50 rounded-2xl p-4 mb-6">
          <div className="text-gray-600 text-sm mb-1">{expenseData.title}</div>
          <div className="text-2xl text-gray-900">${expenseData.amount?.toFixed(2)}</div>
          <div className="text-gray-600 text-sm mt-1">
            Paid by {expenseData.payer?.name}
          </div>
        </div>

        {/* Split Inputs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">Split amounts</span>
            <span className={`text-sm ${isValid ? 'text-green-600' : 'text-red-600'}`}>
              ${totalSplit.toFixed(2)} / ${expenseData.amount?.toFixed(2)}
            </span>
          </div>

          {expenseData.participants?.map(participant => (
            <div key={participant.id} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg flex-shrink-0">
                {participant.avatar}
              </div>
              <div className="flex-1">
                <div className="text-gray-900">{participant.name}</div>
              </div>
              <div className="relative w-28">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  step="0.01"
                  value={splits[participant.id] || ''}
                  onChange={(e) => handleSplitChange(participant.id, e.target.value)}
                  className="w-full pl-7 pr-3 py-2 bg-gray-50 rounded-xl border-2 border-transparent focus:border-blue-500 focus:outline-none text-right"
                />
              </div>
            </div>
          ))}
        </div>

        {!isValid && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
            Split amounts must equal the total expense amount
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="p-6 border-t border-gray-200">
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          <Check className="w-5 h-5" />
          Save Expense
        </button>
      </div>
    </div>
  );
}
