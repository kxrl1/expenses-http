import express from 'express';
import fs from 'fs/promises';
import cors from 'cors';

const app = express();
const PORT = 3005;

// Middleware
app.use(cors());          // lubab React frontendil ligi pääseda
app.use(express.json());  // JSON parsing POST requestide jaoks

// GET /expenses
app.get('/expenses', async (req, res) => {
  try {
    const fileContent = await fs.readFile('./data/expenses.json', 'utf-8');
    const expensesData = JSON.parse(fileContent);
    res.status(200).json({ expenses: expensesData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to read expenses' });
  }
});

// POST /add-expense
app.post('/add-expense', async (req, res) => {
  try {
    const expenseData = req.body; // React saadab JSON
    const newExpense = {
      ...expenseData,
      id: (Math.random() * 1000000).toString()
    };

    const fileContent = await fs.readFile('./data/expenses.json', 'utf-8');
    const expensesData = JSON.parse(fileContent);

    expensesData.push(newExpense);

    await fs.writeFile('./data/expenses.json', JSON.stringify(expensesData, null, 2));

    res.status(201).json({ message: 'Expense added successfully!', expense: newExpense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add expense' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});