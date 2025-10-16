import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Exercise schema
export const exercises = pgTable("exercises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  duration: integer("duration").notNull(), // in minutes
  caloriesBurned: integer("calories_burned").notNull(),
  date: text("date").notNull(), // ISO date string
});

export const insertExerciseSchema = createInsertSchema(exercises).omit({
  id: true,
}).extend({
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  caloriesBurned: z.number().min(1, "Calories burned must be at least 1"),
});

export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type Exercise = typeof exercises.$inferSelect;

// Daily Activity schema
export const dailyActivities = pgTable("daily_activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull().unique(), // ISO date string
  caloriesIntake: integer("calories_intake").notNull().default(0),
  waterIntake: integer("water_intake").notNull().default(0), // in ml
});

export const insertDailyActivitySchema = createInsertSchema(dailyActivities).omit({
  id: true,
}).extend({
  caloriesIntake: z.number().min(0, "Calorie intake cannot be negative"),
  waterIntake: z.number().min(0, "Water intake cannot be negative"),
});

export type InsertDailyActivity = z.infer<typeof insertDailyActivitySchema>;
export type DailyActivity = typeof dailyActivities.$inferSelect;

// Goal schema
export const goals = pgTable("goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  targetCalories: integer("target_calories").notNull().default(2000),
  targetWater: integer("target_water").notNull().default(2000), // in ml
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
}).extend({
  targetCalories: z.number().min(1, "Target calories must be at least 1"),
  targetWater: z.number().min(1, "Target water must be at least 1"),
});

export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type Goal = typeof goals.$inferSelect;

// Combined daily report type (for convenience)
export type DailyReport = {
  date: string;
  exercises: Exercise[];
  caloriesIntake: number;
  waterIntake: number;
  totalCaloriesBurned: number;
};
