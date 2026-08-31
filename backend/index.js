import express from "express";
import dotenv from "dotenv";
dotenv.config();
import userRouter from "./routes/users.routes.js";
import authMiddleware from "./middleware/auth.middleware.js";
import { connectionDB } from "./config/database.js";
import contactRouter from "./routes/contacts.routes.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const PORT = process.env.PORT || 5000;

// Database
connectionDB();

// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

// 🌍 Public Routes (No token required for register/login)
app.use("/api/users", userRouter);

// 🔐 Protected Routes (Strictly token verified via middleware placement)
app.use("/api/contacts", authMiddleware, contactRouter);

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res
      .status(400)
      .send(`Image Error: ${error.message}, status code: ${error.code}`);
  } else if (error) {
    return res.status(500).send(`Something went wrong: ${error.message}`);
  }
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
