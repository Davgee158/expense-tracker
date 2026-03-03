import { createContext, useState, type ReactNode } from "react";
import data from "../data/data.json";

// TypeScript: Define the Pot type
export interface Pot {
  name: string;
  target: number;
  total: number;
  theme: string;
}

// Define what our context will provide
interface PotsContextType {
  pots: Pot[];
  addPot: (pot: Pot) => void;
  updatePot: (name: string, updatedPot: Pot) => void;
  deletePot: (name: string) => void;
  addMoneyToPot: (potName: string, amount: number) => void;
  withdrawMoneyFromPot: (potName: string, amount: number) => void;
}

// Create the context with a default value
export const PotsContext = createContext<PotsContextType | undefined>(
  undefined,
);

// Provider component: This wraps your app and makes pots available everywhere
export function PotsProvider({ children }: { children: ReactNode }) {
  // Initialize state with data from data.json
  const [pots, setPots] = useState<Pot[]>(data.pots);

  // Add a new pot
  const addPot = (pot: Pot) => {
    setPots((prevPots) => [...prevPots, pot]);
  };

  // Update an existing pot
  const updatePot = (name: string, updatedPot: Pot) => {
    setPots((prevPots) =>
      prevPots.map((pot) => (pot.name === name ? updatedPot : pot)),
    );
  };

  // Delete a pot
  const deletePot = (name: string) => {
    setPots((prevPots) => prevPots.filter((pot) => pot.name !== name));
  };

  // Add money to a pot
  const addMoneyToPot = (potName: string, amount: number) => {
    setPots((prevPots) =>
      prevPots.map((pot) =>
        pot.name === potName ? { ...pot, total: pot.total + amount } : pot,
      ),
    );
  };

  // Withdraw money from a pot
  const withdrawMoneyFromPot = (potName: string, amount: number) => {
    setPots((prevPots) =>
      prevPots.map((pot) =>
        pot.name === potName
          ? { ...pot, total: Math.max(0, pot.total - amount) }
          : pot,
      ),
    );
  };

  const value: PotsContextType = {
    pots,
    addPot,
    updatePot,
    deletePot,
    addMoneyToPot,
    withdrawMoneyFromPot,
  };

  return <PotsContext.Provider value={value}>{children}</PotsContext.Provider>;
}
