import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/interpret", (req, res) => {
  const { goal } = req.body;

  // lightweight "AI-like" interpretation
  let keywords = `${goal} aesthetic lifestyle`;

  const g = goal.toLowerCase();

  if (g.includes("travel")) keywords = "travel adventure aesthetic";
  else if (g.includes("money")) keywords = "luxury wealth success";
  else if (g.includes("fitness")) keywords = "fitness workout motivation";
  else if (g.includes("pilates")) keywords = "pilates reformer studio aesthetic";
  else if (g.includes("peace")) keywords = "calm minimal nature aesthetic";
  else if (g.includes("career")) keywords = "modern workspace success aesthetic";

  res.json({ keywords });
});

app.listen(5000, () => {
  console.log("✅ Vision Board server running on port 5000");
});


