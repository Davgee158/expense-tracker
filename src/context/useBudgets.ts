import { useContext } from "react";
import { BudgetContext } from "./BudgetContext";

// This hook lets any component easily access budgets and operations
// Instead of useContext(BudgetContext), you just call useBudgets()
export function useBudgets() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error("useBudgets must be used within a BudgetProvider");
  }
  return context;
}
