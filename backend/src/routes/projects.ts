import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.get("/", async (_req, res) => {
  const projects = await prisma.project.findMany({
    include: { stages: true, purchases: true }
  });
  res.json(projects);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({
    where: { id },
    include: { stages: true, purchases: true }
  });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
});

router.post("/", async (req, res) => {
  const { name, address, bitrixDealId } = req.body;
  const project = await prisma.project.create({
    data: { name, address, bitrixDealId }
  });
  res.status(201).json(project);
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, address, status } = req.body;
  try {
    const project = await prisma.project.update({
      where: { id },
      data: { name, address, status }
    });
    res.json(project);
  } catch {
    res.status(404).json({ message: "Project not found" });
  }
});

export default router;
