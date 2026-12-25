
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0.01
    },

    category: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);
