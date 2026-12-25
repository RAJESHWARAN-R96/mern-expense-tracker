
const express = require("express");
const router = express.Router();

const {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

// POST - Add expense
router.post("/", addExpense);

// GET - Get all expenses
router.get("/", getExpenses);

// PUT - Update expense
router.put("/:id", updateExpense);

// DELETE - Delete expense
router.delete("/:id", deleteExpense);

module.exports = router;
