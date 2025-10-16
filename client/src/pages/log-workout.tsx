import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertExerciseSchema, insertDailyActivitySchema, type InsertExercise, type InsertDailyActivity, type Exercise } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function LogWorkout() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const { toast } = useToast();

  const { data: exercises = [] } = useQuery<Exercise[]>({
    queryKey: ["/api/exercises", selectedDate],
  });

  const { data: activity } = useQuery({
    queryKey: ["/api/activities", selectedDate],
  });

  const exerciseForm = useForm<InsertExercise>({
    resolver: zodResolver(insertExerciseSchema),
    defaultValues: {
      name: "",
      duration: 0,
      caloriesBurned: 0,
      date: selectedDate,
    },
  });

  const activityForm = useForm<InsertDailyActivity>({
    resolver: zodResolver(insertDailyActivitySchema),
    defaultValues: {
      date: selectedDate,
      caloriesIntake: activity?.caloriesIntake || 0,
      waterIntake: activity?.waterIntake || 0,
    },
  });

  const addExerciseMutation = useMutation({
    mutationFn: (data: InsertExercise) => apiRequest("POST", "/api/exercises", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/exercises"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      exerciseForm.reset({
        name: "",
        duration: 0,
        caloriesBurned: 0,
        date: selectedDate,
      });
      toast({
        title: "Exercise added!",
        description: "Your workout has been logged successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add exercise. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateActivityMutation = useMutation({
    mutationFn: (data: InsertDailyActivity) => 
      apiRequest("POST", "/api/activities", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({
        title: "Activity updated!",
        description: "Your daily intake has been recorded.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update activity. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteExerciseMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/exercises/${id}`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/exercises"] });
      toast({
        title: "Exercise deleted",
        description: "The exercise has been removed.",
      });
    },
  });

  const onExerciseSubmit = (data: InsertExercise) => {
    addExerciseMutation.mutate({ ...data, date: selectedDate });
  };

  const onActivitySubmit = (data: InsertDailyActivity) => {
    updateActivityMutation.mutate({ ...data, date: selectedDate });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
          Log Workout
        </h1>
        <div className="flex items-center gap-4 mt-4">
          <Label htmlFor="date">Date:</Label>
          <Input
            id="date"
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              exerciseForm.setValue("date", e.target.value);
              activityForm.setValue("date", e.target.value);
            }}
            className="w-auto"
            data-testid="input-date"
          />
        </div>
      </div>

      <Card data-testid="card-add-exercise">
        <CardHeader>
          <CardTitle>Add Exercise</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...exerciseForm}>
            <form onSubmit={exerciseForm.handleSubmit(onExerciseSubmit)} className="space-y-4">
              <FormField
                control={exerciseForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exercise Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Running, Push-ups, Cycling"
                        {...field}
                        data-testid="input-exercise-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={exerciseForm.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (minutes)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          data-testid="input-duration"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={exerciseForm.control}
                  name="caloriesBurned"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Calories Burned</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          data-testid="input-calories-burned"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={addExerciseMutation.isPending}
                data-testid="button-add-exercise"
              >
                <Plus className="h-4 w-4 mr-2" />
                {addExerciseMutation.isPending ? "Adding..." : "Add Exercise"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card data-testid="card-daily-intake">
        <CardHeader>
          <CardTitle>Daily Intake</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...activityForm}>
            <form onSubmit={activityForm.handleSubmit(onActivitySubmit)} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={activityForm.control}
                  name="caloriesIntake"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Calorie Intake</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          data-testid="input-calories-intake"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={activityForm.control}
                  name="waterIntake"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Intake (ml)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          step="100"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          data-testid="input-water-intake"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={updateActivityMutation.isPending}
                data-testid="button-update-intake"
              >
                {updateActivityMutation.isPending ? "Updating..." : "Update Daily Intake"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {exercises.length > 0 && (
        <Card data-testid="card-todays-exercises">
          <CardHeader>
            <CardTitle>Today's Exercises</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {exercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  data-testid={`exercise-item-${exercise.id}`}
                >
                  <div className="flex-1">
                    <div className="font-medium">{exercise.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {exercise.duration} mins • {exercise.caloriesBurned} calories
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteExerciseMutation.mutate(exercise.id)}
                    disabled={deleteExerciseMutation.isPending}
                    data-testid={`button-delete-${exercise.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
