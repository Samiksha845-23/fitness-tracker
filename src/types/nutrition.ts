export interface NutritionSummary {
    calories: number;
    targetCalories: number;
    protein: number;
    targetProtein: number;
    carbs: number;
    targetCarbs: number;
    fat: number;
    targetFat: number;
};

export interface FoodItem {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    unit: string;
    quantity: number;
}

export interface Meal{
    id: string;
    name: string;
    foodItems: FoodItem[];
}

export interface UserProfile {
  age: number;
  weightKg: number;
  heightCm: number;

  activityLevel:
    | "sedentary"
    | "light"
    | "moderate"
    | "active"
    | "very_active";

  goal:
    | "lose_weight"
    | "maintain"
    | "gain_weight";

  targetWeightKg: number;
}