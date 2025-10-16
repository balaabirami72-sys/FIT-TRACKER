import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Droplets, Utensils, Dumbbell, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { format, subDays } from "date-fns";
import type { DailyActivity, Exercise, Goal } from "@shared/schema";

export default function Dashboard() {
  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");

  const { data: todayActivity, isLoading: activityLoading } = useQuery<DailyActivity>({
    queryKey: ["/api/activities", today],
  });

  const { data: todayExercises = [], isLoading: exercisesLoading } = useQuery<Exercise[]>({
    queryKey: ["/api/exercises", today],
  });

  const { data: yesterdayExercises = [] } = useQuery<Exercise[]>({
    queryKey: ["/api/exercises", yesterday],
  });

  const { data: goal, isLoading: goalLoading } = useQuery<Goal>({
    queryKey: ["/api/goals"],
  });

  const totalCaloriesBurned = todayExercises.reduce(
    (sum, ex) => sum + ex.caloriesBurned,
    0
  );

  const yesterdayCaloriesBurned = yesterdayExercises.reduce(
    (sum, ex) => sum + ex.caloriesBurned,
    0
  );

  const caloriesIntake = todayActivity?.caloriesIntake || 0;
  const waterIntake = todayActivity?.waterIntake || 0;

  const caloriesProgress = goal?.targetCalories
    ? (caloriesIntake / goal.targetCalories) * 100
    : 0;
  const waterProgress = goal?.targetWater
    ? (waterIntake / goal.targetWater) * 100
    : 0;

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return "bg-primary";
    if (progress >= 80) return "bg-chart-5";
    return "bg-chart-2";
  };

  const hasYesterdayData = yesterdayExercises.length > 0;
  const isPerformanceBetter = hasYesterdayData && totalCaloriesBurned > yesterdayCaloriesBurned;
  const isPerformanceWorse = hasYesterdayData && totalCaloriesBurned < yesterdayCaloriesBurned;
  const isPerformanceEqual = hasYesterdayData && totalCaloriesBurned === yesterdayCaloriesBurned;

  return (
    <div className="space-y-6">
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-chart-3/20 to-chart-2/20 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="relative z-10 text-center space-y-2 px-4">
          <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-welcome">
            Welcome Back!
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-date">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </p>
          <p className="text-sm text-muted-foreground">
            Keep pushing toward your fitness goals
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card data-testid="card-calories-burned">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
            <div className="h-12 w-12 rounded-full bg-chart-2/20 flex items-center justify-center">
              <Flame className="h-6 w-6 text-chart-2" />
            </div>
          </CardHeader>
          <CardContent>
            {exercisesLoading ? (
              <>
                <Skeleton className="h-9 w-24 mb-1" />
                <Skeleton className="h-4 w-32 mt-1" />
                <Skeleton className="h-1 w-full mt-3" />
              </>
            ) : (
              <>
                <div className="text-3xl font-mono font-bold" data-testid="text-calories-burned">
                  {totalCaloriesBurned}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {todayExercises.length} exercise{todayExercises.length !== 1 ? "s" : ""} today
                </p>
                <div className="mt-3 h-1 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-chart-2 transition-all"
                    style={{ width: `${Math.min((totalCaloriesBurned / 500) * 100, 100)}%` }}
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-calories-intake">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calorie Intake</CardTitle>
            <div className="h-12 w-12 rounded-full bg-chart-4/20 flex items-center justify-center">
              <Utensils className="h-6 w-6 text-chart-4" />
            </div>
          </CardHeader>
          <CardContent>
            {activityLoading || goalLoading ? (
              <>
                <Skeleton className="h-9 w-24 mb-1" />
                <Skeleton className="h-4 w-32 mt-1" />
                <Skeleton className="h-1 w-full mt-3" />
              </>
            ) : (
              <>
                <div className="text-3xl font-mono font-bold" data-testid="text-calories-intake">
                  {caloriesIntake}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Goal: {goal?.targetCalories || 2000} cal
                </p>
                <div className="mt-3 h-1 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getProgressColor(caloriesProgress)} transition-all`}
                    style={{ width: `${Math.min(caloriesProgress, 100)}%` }}
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-water-intake">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Water Intake</CardTitle>
            <div className="h-12 w-12 rounded-full bg-chart-3/20 flex items-center justify-center">
              <Droplets className="h-6 w-6 text-chart-3" />
            </div>
          </CardHeader>
          <CardContent>
            {activityLoading || goalLoading ? (
              <>
                <Skeleton className="h-9 w-24 mb-1" />
                <Skeleton className="h-4 w-32 mt-1" />
                <Skeleton className="h-1 w-full mt-3" />
              </>
            ) : (
              <>
                <div className="text-3xl font-mono font-bold" data-testid="text-water-intake">
                  {waterIntake}
                  <span className="text-lg font-normal text-muted-foreground ml-1">ml</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Goal: {goal?.targetWater || 2000} ml
                </p>
                <div className="mt-3 h-1 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getProgressColor(waterProgress)} transition-all`}
                    style={{ width: `${Math.min(waterProgress, 100)}%` }}
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-performance-comparison">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Performance Comparison
            {isPerformanceBetter && (
              <Badge variant="default" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                Better
              </Badge>
            )}
            {isPerformanceWorse && (
              <Badge variant="outline" className="gap-1">
                <TrendingDown className="h-3 w-3" />
                Lower
              </Badge>
            )}
            {isPerformanceEqual && (
              <Badge variant="outline" className="gap-1">
                <Minus className="h-3 w-3" />
                Equal
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Today</div>
              <div className="text-2xl font-mono font-bold" data-testid="text-today-calories">
                {totalCaloriesBurned} cal
              </div>
              <div className="text-xs text-muted-foreground">
                {todayExercises.length} exercise{todayExercises.length !== 1 ? "s" : ""}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">
                {format(new Date(yesterday), "MMM d")}
              </div>
              <div className="text-2xl font-mono font-bold opacity-60" data-testid="text-yesterday-calories">
                {yesterdayCaloriesBurned} cal
              </div>
              <div className="text-xs text-muted-foreground">
                {yesterdayExercises.length} exercise{yesterdayExercises.length !== 1 ? "s" : ""}
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground text-center">
              {!hasYesterdayData && "Start tracking to see your daily progress comparison!"}
              {isPerformanceBetter && `You burned ${totalCaloriesBurned - yesterdayCaloriesBurned} more calories today! Keep pushing forward!`}
              {isPerformanceWorse && `You burned ${yesterdayCaloriesBurned - totalCaloriesBurned} fewer calories today. Every day is a new opportunity!`}
              {isPerformanceEqual && "You maintained your performance from yesterday. Consistency is key!"}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-recent-exercises">
        <CardHeader>
          <CardTitle>Today's Exercises</CardTitle>
        </CardHeader>
        <CardContent>
          {todayExercises.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Dumbbell className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No exercises logged yet today</p>
              <p className="text-sm mt-1">Start by logging your first workout!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayExercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  data-testid={`exercise-${exercise.id}`}
                >
                  <div className="flex-1">
                    <div className="font-medium" data-testid={`text-exercise-name-${exercise.id}`}>
                      {exercise.name}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {exercise.duration} mins
                    </div>
                  </div>
                  <Badge variant="outline" className="font-mono">
                    {exercise.caloriesBurned} cal
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
