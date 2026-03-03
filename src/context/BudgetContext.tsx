import { createContext, useState, type ReactNode } from "react";
import data from "../data/data.json";

// TypeScript: Define the Budget type so TypeScript knows the shape of a budget
export interface Budget {
  category: string;
  maximum: number;
  theme: string;
}

// Define what our context will provide
interface BudgetContextType {
  budgets: Budget[];
  addBudget: (budget: Budget) => void;
  updateBudget: (category: string, updatedBudget: Budget) => void;
  deleteBudget: (category: string) => void;
}

// Create the context with a default value
export const BudgetContext = createContext<BudgetContextType | undefined>(
  undefined,
);

// Provider component: This wraps your app and makes budgets available everywhere
export function BudgetProvider({ children }: { children: ReactNode }) {
  // Initialize state with data from data.json
  const [budgets, setBudgets] = useState<Budget[]>(data.budgets);

  // Add a new budget
  const addBudget = (budget: Budget) => {
    setBudgets((prevBudgets) => [...prevBudgets, budget]);
  };

  // Update an existing budget
  const updateBudget = (category: string, updatedBudget: Budget) => {
    setBudgets((prevBudgets) =>
      prevBudgets.map((budget) =>
        budget.category === category ? updatedBudget : budget,
      ),
    );
  };

  // Delete a budget
  const deleteBudget = (category: string) => {
    setBudgets((prevBudgets) =>
      prevBudgets.filter((budget) => budget.category !== category),
    );
  };

  const value: BudgetContextType = {
    budgets,
    addBudget,
    updateBudget,
    deleteBudget,
  };

  return (
    <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
  );
}
