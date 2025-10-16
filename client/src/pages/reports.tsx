import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, subDays } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, ComposedChart } from "recharts";
import type { DailyActivity, Exercise } from "@shared/schema";

export default function Reports() {
  const [days, setDays] = useState(7);

  const { data: weeklyActivities = [] } = useQuery<DailyActivity[]>({
    queryKey: ["/api/activities/range", days],
  });

  const { data: allExercises = [] } = useQuery<Exercise[]>({
    queryKey: ["/api/exercises/all"],
  });

  const chartData = Array.from({ length: days }, (_, i) => {
    const date = format(subDays(new Date(), days - 1 - i), "yyyy-MM-dd");
    const activity = weeklyActivities.find((a) => a.date === date);
    const dayExercises = allExercises.filter((e) => e.date === date);
    const caloriesBurned = dayExercises.reduce((sum, e) => e.caloriesBurned + sum, 0);

    return {
      date: format(new Date(date), "MMM d"),
      caloriesBurned,
      caloriesIntake: activity?.caloriesIntake || 0,
      waterIntake: activity?.waterIntake || 0,
    };
  });

  const totalCaloriesBurned = chartData.reduce((sum, d) => sum + d.caloriesBurned, 0);
  const totalCaloriesIntake = chartData.reduce((sum, d) => sum + d.caloriesIntake, 0);
  const totalWaterIntake = chartData.reduce((sum, d) => sum + d.waterIntake, 0);
  const avgCaloriesBurned = Math.round(totalCaloriesBurned / days);
  const totalExercises = allExercises.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-page-title">
          Reports
        </h1>
        <div className="flex gap-2">
          <Badge
            variant={days === 7 ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setDays(7)}
            data-testid="badge-7-days"
          >
            7 Days
          </Badge>
          <Badge
            variant={days === 14 ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setDays(14)}
            data-testid="badge-14-days"
          >
            14 Days
          </Badge>
          <Badge
            variant={days === 30 ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setDays(30)}
            data-testid="badge-30-days"
          >
            30 Days
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card data-testid="card-total-calories-burned">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Calories Burned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-mono font-bold" data-testid="text-total-calories-burned">
              {totalCaloriesBurned}
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-avg-calories-burned">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Daily Burn
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-mono font-bold" data-testid="text-avg-calories-burned">
              {avgCaloriesBurned}
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-total-exercises">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Exercises
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-mono font-bold" data-testid="text-total-exercises">
              {totalExercises}
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-total-water">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Water (L)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl md:text-3xl font-mono font-bold" data-testid="text-total-water">
              {(totalWaterIntake / 1000).toFixed(1)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-calories-chart">
        <CardHeader>
          <CardTitle>Calories Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="caloriesBurned"
                  fill="hsl(var(--chart-2))"
                  name="Calories Burned"
                  radius={[4, 4, 0, 0]}
                />
                <Line
                  type="monotone"
                  dataKey="caloriesIntake"
                  stroke="hsl(var(--chart-4))"
                  strokeWidth={2}
                  name="Calories Intake"
                  dot={{ fill: "hsl(var(--chart-4))", r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-water-chart">
        <CardHeader>
          <CardTitle>Water Intake</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Bar
                  dataKey="waterIntake"
                  fill="hsl(var(--chart-3))"
                  name="Water (ml)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
