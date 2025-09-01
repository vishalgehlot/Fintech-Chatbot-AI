import Transaction from "../models/transaction.model.js";

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().limit(10).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
