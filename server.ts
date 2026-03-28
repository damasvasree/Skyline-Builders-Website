import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/send-email", (req, res) => {
    const { name, email, phone, budget, requirement, message } = req.body;
    
    // In a real production app, you would use a service like SendGrid, Resend, or Nodemailer here.
    // For this example, we'll simulate a successful email send.
    console.log("--- New Inquiry Received ---");
    console.log(`From: ${name} (${email || "No email provided"})`);
    console.log(`Phone: ${phone}`);
    console.log(`Budget: ${budget}`);
    console.log(`Requirement: ${requirement}`);
    console.log(`Message: ${message || "No message"}`);
    console.log("----------------------------");

    // Simulate a slight delay
    setTimeout(() => {
      res.status(200).json({ success: true, message: "Inquiry sent successfully!" });
    }, 1000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
