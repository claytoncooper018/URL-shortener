import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const urlDatabase: Record<string, string> = {};

// Generate random short code
function generateShortCode(length = 6): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

// Serve website
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Shorten URL
app.post("/shorten", (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortCode = generateShortCode();
  urlDatabase[shortCode] = originalUrl;

  res.json({
    shortUrl: `http://localhost:${PORT}/${shortCode}`
  });
});

// Redirect
app.get("/:shortCode", (req, res) => {
  const originalUrl = urlDatabase[req.params.shortCode];

  if (!originalUrl) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(originalUrl);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
