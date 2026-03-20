import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import projectRouter from "./routes/projects";
import purchaseRouter from "./routes/purchases";
import bitrixRouter from "./routes/bitrix";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok" });
  } catch (e) {
    res.status(500).json({ status: "error", error: String(e) });
  }
});

app.use("/api/projects", projectRouter);
app.use("/api/purchases", purchaseRouter);
app.use("/api/bitrix", bitrixRouter);

const port = process.env.PORT || 4001;
app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
