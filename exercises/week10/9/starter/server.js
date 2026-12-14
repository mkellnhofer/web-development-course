// Block 9 — Guestbook API + static shell (same server as Block 8c). No changes needed here.
// Run:  npm install   then   npm start   →  http://localhost:3000
import express from "express";

const app = express();
app.use(express.json());
app.use(express.static("public"));

let nextId = 1;
const messages = [{ id: nextId++, text: "Welcome to the guestbook!" }];

app.get("/api/messages", (req, res) => res.json(messages));

app.post("/api/messages", (req, res) => {
  const text = (req.body.text ?? "").trim();
  if (!text || text.length > 200) return res.status(400).json({ error: "invalid" });
  const msg = { id: nextId++, text };
  messages.push(msg);
  res.status(201).json(msg);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Guestbook (Vue) at http://localhost:${PORT}`));
