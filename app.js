import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.get("/", (req, resp) => {
  resp.send("API is running...");
});

export default app;
