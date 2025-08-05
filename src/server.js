import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch"; // Solo si estás fuera de CodeSandbox o usas Node <18

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo", // Asegúrate de tener acceso a este modelo
          messages: [{ role: "user", content: prompt }],
        }),
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error("🛑 OpenRouter error:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      console.warn("⚠️ No content returned:", data);
      return res.status(500).json({ error: "No content in response" });
    }

    res.json({ content });
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Failed to connect to OpenRouter" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Proxy server running on http://localhost:${PORT}`);
});
