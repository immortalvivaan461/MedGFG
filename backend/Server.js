import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import signupRoutes from "./Routes/signupRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// connect to MongoDB
connectDB();

// Routes
app.use("/api", signupRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
