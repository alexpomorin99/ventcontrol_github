import { Router } from "express";
import axios from "axios";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();
const BITRIX_WEBHOOK_URL = process.env.BITRIX_WEBHOOK_URL ?? "";

router.post("/pull-deals", async (_req, res) => {
  try {
    const response = await axios.get(
      `${BITRIX_WEBHOOK_URL}/crm.deal.list`,
      { params: { select: ["ID", "TITLE"] } }
    );

    const deals = response.data.result as any[];

    for (const deal of deals) {
      const bitrixDealId = Number(deal.ID);
      const name = deal.TITLE;
      await prisma.project.upsert({
        where: { bitrixDealId },
        update: { name },
        create: { name, bitrixDealId }
      });
    }

    await prisma.bitrixSyncLog.create({
      data: {
        entityType: "deal",
        entityId: 0,
        direction: "pull",
        status: "success",
        message: `Synced ${deals.length} deals`
      }
    });

    res.json({ status: "ok", count: deals.length });
  } catch (e: any) {
    await prisma.bitrixSyncLog.create({
      data: {
        entityType: "deal",
        entityId: 0,
        direction: "pull",
        status: "error",
        message: e?.message ?? "unknown error"
      }
    });

    res.status(500).json({ status: "error", error: String(e) });
  }
});

export default router;
