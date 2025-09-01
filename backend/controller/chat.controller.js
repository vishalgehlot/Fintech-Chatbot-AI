import Client from "../models/client.model.js";
import Transaction from "../models/transaction.model.js";
import { SYSTEM_PROMPT } from "../utils/prompt.js";
import { llmAnswer } from "../llm.js";

function detectIntent(q = "") {
  const s = q.toLowerCase();
  if (/(my )?aum|assets under management|portfolio value/.test(s)) return "AUM";
  if (/client list|list of clients|clients of|show clients/.test(s)) return "CLIENT_LIST";
  if (/last\s*(ten|10)\s*transactions|recent transactions|show transactions/.test(s)) return "LAST_TX";
  return "GENERAL";
}

export async function chatHandler(req, res, next) {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ ok: false, error: "message required" });

    const intent = detectIntent(message);

    if (intent === "AUM") {
      const advisorId = req.body.advisorId || "demo";
      const clients = await Client.find({ advisorId });
      const total = clients.reduce((s, c) => s + (c.aum || 0), 0);
      return res.json({ ok: true, reply: `Your AUM is ₹${total.toLocaleString("en-IN")}` });
    }

    if (intent === "CLIENT_LIST") {
      const clients = await Client.find({}).limit(100).select("name email mobile aum");
      const list = clients.map(c => `${c.name} (₹${(c.aum||0).toLocaleString("en-IN")})`).join("\n• ");
      return res.json({ ok: true, reply: `Client List:\n• ${list}` });
    }

    if (intent === "LAST_TX") {
      // optional clientId in body
      const filter = {};
      if (req.body.clientId) filter.clientId = req.body.clientId;
      const tx = await Transaction.find(filter).sort({ date: -1 }).limit(10);
      const list = tx.map(t => `${t.date.toISOString().slice(0,10)} – ${t.type} – ₹${t.amount}`).join("\n• ");
      return res.json({ ok: true, reply: `Last 10 Transactions:\n• ${list}` });
    }

    // 2) Try LLM (if key provided)
    const llm = await llmAnswer({ systemPrompt: SYSTEM_PROMPT, userMessage: message });
    if (llm) return res.json({ ok: true, reply: llm });

    // 3) Otherwise no LLM available — basic fallback text
    return res.json({ ok: true, reply: "Sorry, I couldn't answer from local knowledge and LLM is not configured. Try simpler question or ask about AUM / client list / last 10 transactions." });
  } catch (err) {
    next(err);
  }
}
