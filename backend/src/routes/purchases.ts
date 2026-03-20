import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  const projectId = req.query.projectId
    ? Number(req.query.projectId)
    : undefined;

  const purchases = await prisma.purchase.findMany({
    where: projectId ? { projectId } : {},
    include: { vendor: true }
  });
  res.json(purchases);
});

router.post("/", async (req, res) => {
  const { projectId, vendorId, itemName, amount, status } = req.body;
  const purchase = await prisma.purchase.create({
    data: { projectId, vendorId, itemName, amount, status }
  });
  res.status(201).json(purchase);
});

export default router;
