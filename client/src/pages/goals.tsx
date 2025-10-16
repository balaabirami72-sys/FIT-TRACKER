import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Target, Droplets, Utensils } from "lucide-react";
import { format } from "date-fns";
import { insertGoalSchema, type InsertGoal, type Goal, type DailyActivity } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Goals() {
  const { toast } = useToast();
  const today = format(new Date(), "yyyy-MM-dd");

  const { data: goal } = useQuery<Goal>({
    queryKey: ["/api/goals"],
  });

  const { data: todayActivity } = useQuery<DailyActivity>({
    queryKey: ["/api/activities", today],
  });

  const form = useForm<InsertGoal>({
    resolver: zodResolver(insertGoalSchema),
    defaultValues: {
      targetCalories: goal?.targetCalories || 2000,
      targetWater: goal?.targetWater || 2000,
    },
  });

  const updateGoalMutation = useMutation({
    mutationFn: (data: InsertGoal) => apiRequest("POST", "/api/goals", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/goals"] });
      toast({
        title: "Goals updated!",
        description: "Your fitness goals have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update goals. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertGoal) => {
    updateGoalMutation.mutate(data);
  };

  const caloriesProgress = goal?.targetCalories
    ? ((todayActivity?.caloriesIntake || 0) / goal.targetCalories) * 100
    : 0;

  const waterProgress = goal?.targetWater
    ? ((todayActivity?.waterIntake || 0) / goal.targetWater) * 100
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
          Fitness Goals
        </h1>
        <p className="text-muted-foreground">
          Set your daily targets and track your progress
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card data-testid="card-calories-goal">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Calorie Goal</CardTitle>
            <div className="h-12 w-12 rounded-full bg-chart-4/20 flex items-center justify-center">
              <Utensils className="h-6 w-6 text-chart-4" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="text-3xl font-mono font-bold" data-testid="text-calorie-goal">
                {goal?.targetCalories || 2000}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Today: {todayActivity?.caloriesIntake || 0} cal
              </p>
            </div>
            <Progress value={Math.min(caloriesProgress, 100)} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {Math.round(caloriesProgress)}% of daily goal
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-water-goal">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Water Goal</CardTitle>
            <div className="h-12 w-12 rounded-full bg-chart-3/20 flex items-center justify-center">
              <Droplets className="h-6 w-6 text-chart-3" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="text-3xl font-mono font-bold" data-testid="text-water-goal">
                {goal?.targetWater || 2000}
                <span className="text-lg font-normal text-muted-foreground ml-1">ml</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Today: {todayActivity?.waterIntake || 0} ml
              </p>
            </div>
            <Progress value={Math.min(waterProgress, 100)} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {Math.round(waterProgress)}% of daily goal
            </p>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="card-update-goals">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Update Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="targetCalories"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Daily Calories</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        data-testid="input-target-calories"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetWater"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Daily Water (ml)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        step="100"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        data-testid="input-target-water"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={updateGoalMutation.isPending}
                data-testid="button-update-goals"
              >
                {updateGoalMutation.isPending ? "Updating..." : "Update Goals"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tips for Success</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">1</span>
            </div>
            <div>
              <div className="font-medium">Set Realistic Goals</div>
              <p className="text-sm text-muted-foreground">
                Start with achievable targets and gradually increase them
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">2</span>
            </div>
            <div>
              <div className="font-medium">Stay Consistent</div>
              <p className="text-sm text-muted-foreground">
                Log your activities daily to build a healthy habit
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">3</span>
            </div>
            <div>
              <div className="font-medium">Track Progress</div>
              <p className="text-sm text-muted-foreground">
                Review your reports regularly to stay motivated
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
