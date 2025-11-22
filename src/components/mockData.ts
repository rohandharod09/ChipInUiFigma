import { User, Expense, Group } from '../App';

export const mockUsers: User[] = [
  { id: 'user1', name: 'You', avatar: '👤' },
  { id: 'user2', name: 'Alex', avatar: '🧑' },
  { id: 'user3', name: 'Sarah', avatar: '👩' },
  { id: 'user4', name: 'Mike', avatar: '👨' },
  { id: 'user5', name: 'Emma', avatar: '👧' },
];

export const mockGroups: Group[] = [
  {
    id: 'group1',
    name: 'Roommates',
    members: [mockUsers[0], mockUsers[1], mockUsers[2]],
    balance: 45.50
  },
  {
    id: 'group2',
    name: 'Trip to Austin',
    members: [mockUsers[0], mockUsers[1], mockUsers[3], mockUsers[4]],
    balance: -23.75
  },
  {
    id: 'group3',
    name: 'Lunch Squad',
    members: [mockUsers[0], mockUsers[2], mockUsers[4]],
    balance: 12.30
  }
];

export const mockExpenses: Expense[] = [
  {
    id: 'exp1',
    title: 'Dinner at Olive Garden',
    amount: 85.50,
    payer: mockUsers[1],
    participants: [mockUsers[0], mockUsers[1], mockUsers[2]],
    date: '2024-11-20',
    groupId: 'group1',
    splits: {
      'user1': 28.50,
      'user2': 28.50,
      'user3': 28.50
    }
  },
  {
    id: 'exp2',
    title: 'Groceries',
    amount: 124.80,
    payer: mockUsers[0],
    participants: [mockUsers[0], mockUsers[1], mockUsers[2]],
    date: '2024-11-19',
    groupId: 'group1',
    splits: {
      'user1': 41.60,
      'user2': 41.60,
      'user3': 41.60
    }
  },
  {
    id: 'exp3',
    title: 'Hotel Booking',
    amount: 450.00,
    payer: mockUsers[3],
    participants: [mockUsers[0], mockUsers[1], mockUsers[3], mockUsers[4]],
    date: '2024-11-18',
    groupId: 'group2',
    splits: {
      'user1': 112.50,
      'user2': 112.50,
      'user4': 112.50,
      'user5': 112.50
    }
  },
  {
    id: 'exp4',
    title: 'Coffee',
    amount: 18.75,
    payer: mockUsers[2],
    participants: [mockUsers[0], mockUsers[2], mockUsers[4]],
    date: '2024-11-17',
    groupId: 'group3',
    splits: {
      'user1': 6.25,
      'user3': 6.25,
      'user5': 6.25
    }
  },
  {
    id: 'exp5',
    title: 'Uber ride',
    amount: 32.00,
    payer: mockUsers[0],
    participants: [mockUsers[0], mockUsers[1]],
    date: '2024-11-16',
    splits: {
      'user1': 16.00,
      'user2': 16.00
    }
  }
];
