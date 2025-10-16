import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertExerciseSchema,
  insertDailyActivitySchema,
  insertGoalSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Exercise routes
  app.post("/api/exercises", async (req, res) => {
    try {
      const validatedData = insertExerciseSchema.parse(req.body);
      const exercise = await storage.createExercise(validatedData);
      res.json(exercise);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid input" });
    }
  });

  app.get("/api/exercises/all", async (req, res) => {
    try {
      const exercises = await storage.getAllExercises();
      res.json(exercises);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/exercises/:date", async (req, res) => {
    try {
      const exercises = await storage.getExercisesByDate(req.params.date);
      res.json(exercises);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/exercises/:id", async (req, res) => {
    try {
      await storage.deleteExercise(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Daily Activity routes
  app.post("/api/activities", async (req, res) => {
    try {
      const validatedData = insertDailyActivitySchema.parse(req.body);
      const activity = await storage.createOrUpdateActivity(validatedData);
      res.json(activity);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid input" });
    }
  });

  app.get("/api/activities/recent", async (req, res) => {
    try {
      const activities = await storage.getRecentActivities(7);
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/activities/range/:days", async (req, res) => {
    try {
      const days = parseInt(req.params.days, 10) || 7;
      const activities = await storage.getActivitiesInRange(days);
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/activities/:date", async (req, res) => {
    try {
      const activity = await storage.getActivityByDate(req.params.date);
      res.json(activity || { date: req.params.date, caloriesIntake: 0, waterIntake: 0, id: "" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Goal routes
  app.post("/api/goals", async (req, res) => {
    try {
      const validatedData = insertGoalSchema.parse(req.body);
      const goal = await storage.createOrUpdateGoal(validatedData);
      res.json(goal);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid input" });
    }
  });

  app.get("/api/goals", async (req, res) => {
    try {
      const goal = await storage.getGoal();
      if (!goal) {
        const defaultGoal = await storage.createOrUpdateGoal({
          targetCalories: 2000,
          targetWater: 2000,
        });
        return res.json(defaultGoal);
      }
      res.json(goal);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
