import './ExpensesList.css';
import ExpenseItem from './ExpenseItem.jsx';

const ExpensesList = (props) => {

    if(props.isFetching) {
        return <p className="expenses-list__fallback"><b> Fetching expenses... </b></p>
    }

    if(props.expenses.length === 0) {
        return <p className="expenses-list__fallback">No expenses found for selected year.</p>
    }
    return (
        <>
            {
                props.expenses.length === 0 && <p className="expenses-list__fallback">No expenses found.</p>
            }
            <ul className="expenses-list">
                {
                    props.expenses.length > 0 && props.expenses.map((expense) => {
                        return <ExpenseItem data={expense} key={expense.id} />
                    })
                }
            </ul>
        </>
    );
}

export default ExpensesList;