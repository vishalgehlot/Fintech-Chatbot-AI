import axios from "axios";

export async function llmAnswer({ systemPrompt, userMessage }) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null; // LLM disabled

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  try {
    const resp = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
        max_tokens: 600
      },
      {
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        }
      }
    );
    return resp.data?.choices?.[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.error("LLM error:", err?.response?.data || err.message);
    return null;
  }
}
