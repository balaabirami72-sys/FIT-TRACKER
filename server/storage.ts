import {
  type Exercise,
  type InsertExercise,
  type DailyActivity,
  type InsertDailyActivity,
  type Goal,
  type InsertGoal,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Exercise methods
  createExercise(exercise: InsertExercise): Promise<Exercise>;
  getExercisesByDate(date: string): Promise<Exercise[]>;
  getAllExercises(): Promise<Exercise[]>;
  deleteExercise(id: string): Promise<void>;

  // Daily Activity methods
  createOrUpdateActivity(activity: InsertDailyActivity): Promise<DailyActivity>;
  getActivityByDate(date: string): Promise<DailyActivity | undefined>;
  getRecentActivities(limit: number): Promise<DailyActivity[]>;
  getActivitiesInRange(days: number): Promise<DailyActivity[]>;

  // Goal methods
  createOrUpdateGoal(goal: InsertGoal): Promise<Goal>;
  getGoal(): Promise<Goal | undefined>;
}

export class MemStorage implements IStorage {
  private exercises: Map<string, Exercise>;
  private activities: Map<string, DailyActivity>;
  private goal: Goal | undefined;

  constructor() {
    this.exercises = new Map();
    this.activities = new Map();
    this.goal = undefined;
  }

  // Exercise methods
  async createExercise(insertExercise: InsertExercise): Promise<Exercise> {
    const id = randomUUID();
    const exercise: Exercise = { ...insertExercise, id };
    this.exercises.set(id, exercise);
    return exercise;
  }

  async getExercisesByDate(date: string): Promise<Exercise[]> {
    return Array.from(this.exercises.values()).filter(
      (exercise) => exercise.date === date
    );
  }

  async getAllExercises(): Promise<Exercise[]> {
    return Array.from(this.exercises.values());
  }

  async deleteExercise(id: string): Promise<void> {
    this.exercises.delete(id);
  }

  // Daily Activity methods
  async createOrUpdateActivity(
    insertActivity: InsertDailyActivity
  ): Promise<DailyActivity> {
    const existing = this.activities.get(insertActivity.date);
    if (existing) {
      const updated: DailyActivity = {
        ...existing,
        ...insertActivity,
      };
      this.activities.set(insertActivity.date, updated);
      return updated;
    }

    const id = randomUUID();
    const activity: DailyActivity = { ...insertActivity, id };
    this.activities.set(insertActivity.date, activity);
    return activity;
  }

  async getActivityByDate(date: string): Promise<DailyActivity | undefined> {
    return this.activities.get(date);
  }

  async getRecentActivities(limit: number = 7): Promise<DailyActivity[]> {
    return Array.from(this.activities.values())
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit);
  }

  async getActivitiesInRange(days: number): Promise<DailyActivity[]> {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - days + 1);

    return Array.from(this.activities.values()).filter((activity) => {
      const activityDate = new Date(activity.date);
      return activityDate >= startDate && activityDate <= today;
    });
  }

  // Goal methods
  async createOrUpdateGoal(insertGoal: InsertGoal): Promise<Goal> {
    if (this.goal) {
      this.goal = { ...this.goal, ...insertGoal };
      return this.goal;
    }

    const id = randomUUID();
    this.goal = { ...insertGoal, id };
    return this.goal;
  }

  async getGoal(): Promise<Goal | undefined> {
    return this.goal;
  }
}

export const storage = new MemStorage();
