import './App.css';
import Expenses from './components/Expenses/Expenses.jsx';
import NewExpense from './components/NewExpense/NewExpense.jsx';
import { useState, useEffect } from 'react';
import Error from './components/UI/Error.jsx';

function App() {

  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false); 

  const [expenses, setExpenses] = useState(() => {
    const expensesFromLS = JSON.parse(localStorage.getItem('expenses'));
    return expensesFromLS ||[];
  });

  useEffect(() => {
    const getExpenses = async () => {
      setIsFetching(true);
      try {
        const response = await fetch('http://localhost:3005/expenses');
        const responseData = await response.json();
        if (!response.ok) {
          throw new Error('Failed to fetch expenses');
        }
        setExpenses(responseData.expenses);
      } catch (error) {
        setError({
          title: 'An error occured!',
          message: 'Failed fetching expenses data, please try again later.'
        })
        setShowError(true);
      }
      setIsFetching(false);
    }
    getExpenses();
    console.log(expenses);
  }, []); 

  const addExpenseHandler = (expense) => {
    const addExpense = async (expense) => {
      try {
        const response = await fetch('http://localhost:3005/add-expense', {
          method: 'POST',
          body: JSON.stringify(expense),
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const responseData = await response.json();
        if (!response.ok) {
          throw new Error('Failed to add expense');
        }
        setExpenses((prevExpenses) => [...prevExpenses, expense]);
      } catch (error) {
        setError({
          title: 'An error occured!',
          message: 'Failed adding expense, please try again later.'
        })
        setShowError(true);
      }
  }
    addExpense(expense);
  }

  return (
    <div className="App">
      <NewExpense onAddExpense={addExpenseHandler} />
      <Expenses expenses={expenses} isFetching={isFetching} />
    </div>
  );
}

export default App;