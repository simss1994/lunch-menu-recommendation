import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const recommendRequestSchema = z.object({
  category: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/history - 추천 히스토리 조회
  app.get("/api/history", async (_req, res) => {
    try {
      const history = await storage.getRecommendationHistory();
      res.json(history);
    } catch (error) {
      console.error("Error fetching history:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  // POST /api/recommend - 메뉴 추천
  app.post("/api/recommend", async (req, res) => {
    try {
      const { category } = recommendRequestSchema.parse(req.body);
      
      const menuItem = await storage.getRandomMenuItem(category);
      
      if (!menuItem) {
        return res.status(404).json({ error: "No menu items found" });
      }

      // 추천 히스토리에 저장
      await storage.addRecommendation({
        menuName: menuItem.name,
        category: menuItem.category,
      });

      res.json(menuItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request", details: error.errors });
      }
      console.error("Error recommending menu:", error);
      res.status(500).json({ error: "Failed to recommend menu" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
