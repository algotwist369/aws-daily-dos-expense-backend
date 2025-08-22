
const express = require("express");
const router = express.Router();
const {
    createExpense,
    getExpenses,
    getFilteredExpenses,
    getExpensesByUser,
    getExpenseById,
    updateExpense,
    deleteExpense,
    getExpenseStats
} = require("../controllers/expenseController");

const { authMiddleware } = require("../midleware/authMiddleware");
const { logRequest } = require("../utils/logger");

// Apply request logging middleware to all routes
router.use(logRequest);

// Protected routes - require authentication
router.use(authMiddleware);

// Create new expense
router.post("/", createExpense);

// Get expense statistics
router.get("/stats", getExpenseStats);

// Get filtered expenses for current user
router.get("/filtered", getFilteredExpenses);

// Get expenses for current user (paginated)
router.get("/:id", getExpensesByUser);

// Get all expenses (admin only)
router.get("/", getExpenses);

// Get, update, delete specific expense
router.get("/:id", getExpenseById);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
