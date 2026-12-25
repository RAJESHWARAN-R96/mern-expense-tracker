import { useEffect } from "react";
import {
    getExpenses,
    addExpense as saveExpense,
    updateExpense,
    deleteExpense
} from "./services/expenseService";
import { useState } from "react";
import "./App.css";

function App() {

  // Store expense form details
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);

  // Store expense records
  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    const fetchExpenses = async () => {
        try {
            const data = await getExpenses();
            setExpenses(data);
        } catch (error) {
            console.error("Error fetching expenses:", error);
        }
    };

    fetchExpenses();
}, []);

  
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description || !amount || !category || !date) {
        alert("Please fill all fields");
        return;
    }

    const expenseData = {
        description,
        amount: Number(amount),
        category,
        date
    };

    try {
        if (editId) {
            // Update existing expense
            const response = await updateExpense(editId, expenseData);

            const updatedExpense = response.expense || response;

            setExpenses((prevExpenses) =>
                prevExpenses.map((expense) =>
                    expense._id === editId ? updatedExpense : expense
                )
            );

            alert("Expense updated successfully!");

        } else {
            // Add new expense
            const response = await saveExpense(expenseData);

            setExpenses((prevExpenses) => [
                ...prevExpenses,
                response.expense
            ]);

            alert("Expense added successfully!");
        }

        // Clear form
        setDescription("");
        setAmount("");
        setCategory("");
        setDate("");
        setEditId(null);

    } catch (error) {
        console.error("Error saving expense:", error);
        alert("Failed to save expense!");
    }
};
const handleEdit = (expense) => {
    setEditId(expense._id);

    setDescription(expense.description);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date.slice(0, 10));
};
const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
        await deleteExpense(id);

        setExpenses((prevExpenses) =>
            prevExpenses.filter((expense) => expense._id !== id)
        );

        alert("Expense deleted successfully!");

    } catch (error) {
        console.error("Error deleting expense:", error);
        alert("Failed to delete expense!");
    }
};

  // Calculate total
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount, 0
  );

  return (
    <div className="dashboard">

      <header>
        <h1>Expense Tracker</h1>
        <p>Manage your daily expenses easily</p>
      </header>

      <div className="summary-container">

        <div className="card">
          <h3>Total Expenses</h3>
          <h2>₹ {total}</h2>
        </div>

        <div className="card">
          <h3>This Month</h3>
          <h2>₹ {total}</h2>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <h2>{expenses.length}</h2>
        </div>

      </div>

      <section className="expense-form">
        <h2>Add New Expense</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Others</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button type="submit">
    {editId ? "Update Expense" : "Add Expense"}
</button>
{editId && (
    <button
        type="button"
        onClick={() => {
            setEditId(null);
            setDescription("");
            setAmount("");
            setCategory("");
            setDate("");
        }}
    >
        Cancel
    </button>
)}

        </form>
      </section>

      <section className="expense-list">
        <h2>Recent Expenses</h2>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.description}</td>
                <td>₹ {expense.amount}</td>
                <td>{expense.category}</td>
                <td>{expense.date}</td>
                <td>
    <button
        type="button"
        onClick={() => handleEdit(expense)}
    >
        Edit
    </button>

    <button
        type="button"
        onClick={() => handleDelete(expense._id)}
    >
        Delete
    </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>

      </section>

    </div>
  );
}

export default App;
