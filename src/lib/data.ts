export type Account = {
  id: string;
  type: 'Savings' | 'Credit Card' | 'Supersaver';
  accountNumber: string;
  balance: number;
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Successful' | 'Failed' | 'Pending';
  type: 'debit' | 'credit';
};

export const accounts: Account[] = [
  {
    id: 'acc1',
    type: 'Supersaver',
    accountNumber: '**** **** **** 1234',
    balance: 5420.50,
  },
  {
    id: 'acc2',
    type: 'Credit Card',
    accountNumber: '**** **** **** 5678',
    balance: -1250.75,
  },
];

export const transactions: Transaction[] = [
  { id: 't9', date: '2024-07-27', description: 'Annual Subscription', amount: 999.00, status: 'Successful', type: 'debit' },
  { id: 't1', date: '2024-07-26', description: 'Netflix Subscription', amount: 15.99, status: 'Successful', type: 'debit' },
  { id: 't2', date: '2024-07-25', description: 'Salary Deposit', amount: 2500.00, status: 'Successful', type: 'credit' },
  { id: 't3', date: '2024-07-24', description: 'Grocery Shopping', amount: 75.45, status: 'Successful', type: 'debit' },
  { id: 't4', date: '2024-07-23', description: 'Online Transfer to John D.', amount: 200.00, status: 'Failed', type: 'debit' },
  { id: 't5', date: '2024-07-22', description: 'Electricity Bill', amount: 55.00, status: 'Successful', type: 'debit' },
  { id: 't6', date: '2024-07-21', description: 'Cashback Reward', amount: 10.00, status: 'Successful', type: 'credit' },
  { id: 't7', date: '2024-07-20', description: 'Restaurant "The Good Fork"', amount: 45.30, status: 'Successful', type: 'debit' },
  { id: 't8', date: '2024-07-19', description: 'Mobile Recharge', amount: 25.00, status: 'Pending', type: 'debit' },
];
