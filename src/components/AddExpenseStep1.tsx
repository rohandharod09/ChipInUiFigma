import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Screen, User, Expense } from '../App';
import { mockUsers } from './mockData';

interface AddExpenseStep1Props {
  onNavigate: (screen: Screen) => void;
  onNext: (data: Partial<Expense>) => void;
}

export default function AddExpenseStep1({ onNavigate, onNext }: AddExpenseStep1Props) {
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [payer, setPayer] = useState<User>(mockUsers[0]);
  const [participants, setParticipants] = useState<User[]>([mockUsers[0], mockUsers[1]]);
  const [splitType, setSplitType] = useState<'equal' | 'exact' | 'percentage'>('equal');

  const handleParticipantToggle = (user: User) => {
    if (participants.find(p => p.id === user.id)) {
      if (participants.length > 1) {
        setParticipants(participants.filter(p => p.id !== user.id));
      }
    } else {
      setParticipants([...participants, user]);
    }
  };

  const handleNext = () => {
    if (amount && title && payer && participants.length > 0) {
      onNext({
        amount: parseFloat(amount),
        title,
        payer,
        participants,
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-16 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => onNavigate('home')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h2>Add Expense</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* Amount Input */}
        <div>
          <label className="block text-gray-700 mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-10 pr-4 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:outline-none text-2xl"
            />
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label className="block text-gray-700 mb-2">Description</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's this expense for?"
            className="w-full px-4 py-3 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Payer Selection */}
        <div>
          <label className="block text-gray-700 mb-2">Paid by</label>
          <div className="relative">
            <select
              value={payer.id}
              onChange={(e) => setPayer(mockUsers.find(u => u.id === e.target.value) || mockUsers[0])}
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:outline-none appearance-none"
            >
              {mockUsers.map(user => (
                <option key={user.id} value={user.id}>
                  {user.avatar} {user.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Participants Selection */}
        <div>
          <label className="block text-gray-700 mb-2">Split with</label>
          <div className="flex flex-wrap gap-2">
            {mockUsers.map(user => {
              const isSelected = participants.find(p => p.id === user.id);
              return (
                <button
                  key={user.id}
                  onClick={() => handleParticipantToggle(user)}
                  className={`px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <span>{user.avatar}</span>
                  <span>{user.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Type */}
        <div>
          <label className="block text-gray-700 mb-2">Split type</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setSplitType('equal')}
              className={`py-3 rounded-2xl transition-colors ${
                splitType === 'equal'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Equal
            </button>
            <button
              onClick={() => setSplitType('exact')}
              className={`py-3 rounded-2xl transition-colors ${
                splitType === 'exact'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Exact
            </button>
            <button
              onClick={() => setSplitType('percentage')}
              className={`py-3 rounded-2xl transition-colors ${
                splitType === 'percentage'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Percent
            </button>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="p-6 border-t border-gray-200">
        <button
          onClick={handleNext}
          disabled={!amount || !title}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}
