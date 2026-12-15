const catalog = [
  { id: 'coffee', name: 'Coffee', price: 1250 },
  { id: 'cake', name: 'Cake', price: 710 },
  { id: 'tea', name: 'Tea', price: 820 },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const format = (cents) => money.format(cents / 100);
