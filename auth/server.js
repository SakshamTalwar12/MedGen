import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js"; // Uncomment this

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("public"));

// Keep the test route
app.get('/api/test', (req, res) => {
  console.log('Test endpoint hit!');
  res.json({ 
    message: 'Server is working!', 
    timestamp: new Date() 
  });
});

// Add back auth routes
app.use("/api", authRoutes);

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
  console.log(`🧪 Test: http://localhost:${port}/api/test`);
});