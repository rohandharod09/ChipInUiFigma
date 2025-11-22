import React, { useState } from 'react';
import { Home, Users, DollarSign, User } from 'lucide-react';
import HomeScreen from './components/HomeScreen';
import AddExpenseStep1 from './components/AddExpenseStep1';
import AddExpenseStep2 from './components/AddExpenseStep2';
import Groups from './components/Groups';
import GroupDetails from './components/GroupDetails';
import Balances from './components/Balances';
import Profile from './components/Profile';

export type Screen = 
  | 'home' 
  | 'groups' 
  | 'balances' 
  | 'profile' 
  | 'addExpenseStep1' 
  | 'addExpenseStep2' 
  | 'groupDetails';

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  payer: User;
  participants: User[];
  date: string;
  groupId?: string;
  splits: { [userId: string]: number };
}

export interface Group {
  id: string;
  name: string;
  members: User[];
  balance: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [expenseData, setExpenseData] = useState<Partial<Expense>>({});

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleGroupSelect = (group: Group) => {
    setSelectedGroup(group);
    setCurrentScreen('groupDetails');
  };

  const handleAddExpense = (data: Partial<Expense>) => {
    setExpenseData(data);
    setCurrentScreen('addExpenseStep2');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'groups':
        return <Groups onNavigate={handleNavigate} onGroupSelect={handleGroupSelect} />;
      case 'balances':
        return <Balances onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile onNavigate={handleNavigate} />;
      case 'addExpenseStep1':
        return <AddExpenseStep1 onNavigate={handleNavigate} onNext={handleAddExpense} />;
      case 'addExpenseStep2':
        return <AddExpenseStep2 onNavigate={handleNavigate} expenseData={expenseData} />;
      case 'groupDetails':
        return <GroupDetails onNavigate={handleNavigate} group={selectedGroup} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  const isMainScreen = ['home', 'groups', 'balances', 'profile'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">
        {/* Screen Content */}
        <div className="flex-1 overflow-y-auto">
          {renderScreen()}
        </div>

        {/* Bottom Navigation */}
        {isMainScreen && (
          <div className="border-t border-gray-200 bg-white">
            <div className="flex items-center justify-around px-4 py-2">
              <button
                onClick={() => handleNavigate('home')}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  currentScreen === 'home' ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <Home className="w-6 h-6" />
                <span className="text-xs">Home</span>
              </button>
              <button
                onClick={() => handleNavigate('groups')}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  currentScreen === 'groups' ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <Users className="w-6 h-6" />
                <span className="text-xs">Groups</span>
              </button>
              <button
                onClick={() => handleNavigate('balances')}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  currentScreen === 'balances' ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <DollarSign className="w-6 h-6" />
                <span className="text-xs">Balances</span>
              </button>
              <button
                onClick={() => handleNavigate('profile')}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  currentScreen === 'profile' ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <User className="w-6 h-6" />
                <span className="text-xs">Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
