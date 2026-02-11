import { useState } from 'react';
import './Expenses.css';
import Card from '../UI/Card.jsx';
import ExpenseItem from './ExpenseItem.jsx';
import ExpensesFilter from './ExpensesFilter';
import ExpensesList from './ExpensesList.jsx';

const Expenses = (props) => {
  const [selectedYear, setSelectedYear] = useState('2026');

  const filterChangeHandler = (year) => {
    setSelectedYear(year);
  };

  // Props.expenses, mitte props.items
  // Kasutame Number(selectedYear), et võrrelda numberiga
  const filteredExpenses = props.expenses.filter(expense => {
    return new Date(expense.date).getFullYear() === Number(selectedYear);
  });

  let expensesContent = (
    <p className="expenses__fallback">
      No expenses found for selected year.
    </p>
  );

  if (filteredExpenses.length > 0) {
    expensesContent = filteredExpenses.map((expense) => (
      <ExpenseItem data={expense} key={expense.id} />
    ));
  }

  return (
    <Card className="expenses">
      <ExpensesFilter
        selected={selectedYear}
        onChangeFilter={filterChangeHandler}
      />
      {expensesContent}
      <ExpensesList expenses={filteredExpenses} isLoading={props.isFetching} />
    </Card>
  );
};

export default Expenses;
