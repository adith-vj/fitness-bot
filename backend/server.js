import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config({ path: "../.env" });
console.log("Groq Key:", process.env.GROQ_API_KEY ? "✅ Loaded" : "❌ Missing");

const app = express();
app.use(cors());
app.use(express.json());

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/api/ai-chat", async (req, res) => {
  const { message, context, systemPrompt } = req.body;

  // ✅ Extract user safely
  const user = context?.userProfile || {};

  try {
    const fullPrompt = `
${systemPrompt}

--- USER FITNESS PROFILE ---
Name: ${user.name ?? "Anonymous"}
Age: ${user.age ?? "?"}
Gender: ${user.gender ?? "?"}
Goal: ${user.goal ?? "?"}
Experience Level: ${user.experience ?? "?"}
Equipment Available: ${user.equipment ?? "?"}
Activity Level: ${user.activityLevel ?? "?"}
Weight: ${user.weight ?? "?"} kg
Height: ${user.height ?? "?"} cm

--- USER MESSAGE ---
"${message}"

Respond as their fitness coach. Give concise, practical advice with sets/reps when needed.
If unclear, ask a clarifying question.
    `;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are FitCoach AI — a certified fitness trainer. Be concise and actionable."
        },
        {
          role: "user",
          content: fullPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 280,
    });

    const reply = completion.choices?.[0]?.message?.content ?? "Hmm, I couldn't generate a reply 🤔";
    res.json({ response: reply });

  } catch (error) {
    console.error("Groq error:", error);
    res.status(500).json({ response: "🚨 AI server error — try again in a moment!" });
  }
});

app.listen(5000, () =>
  console.log("✅ AI server running on http://localhost:5000")
);
