// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./db/dbConfig.js";

// import chatbotRoutes from "./routes/chat.route.js";
// import clientRoutes from "./routes/client.route.js";
// import transactionRoutes from "./routes/transaction.route.js";

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// connectDB();

// app.use("/api/chatbot", chatbotRoutes);
// app.use("/api/clients", clientRoutes);
// app.use("/api/transactions", transactionRoutes);

// app.get("/", (req, res) => res.send("Fintech Chatbot API running"));

// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./db/dbConfig.js";

// routes
import chatRouter from "./routes/chat.route.js";

// env
dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));

connectDB().catch(err => {
  console.error("DB connect failed:", err.message);
  process.exit(1);
});

app.use("/api/chatbot", chatRouter);

app.get("/", (req, res) => res.send("Fintech Chatbot API running"));

app.use((err, req, res, next) => {
  console.error("ERROR:", err.message || err);
  res.status(500).json({ ok: false, error: err.message || "Server error" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));

