import { useContext } from "react";
import { PotsContext } from "./PotsContext";

export function usePots() {
  const context = useContext(PotsContext);

  if (!context) {
    throw new Error("usePots must be used within a PotsProvider");
  }

  return context;
}
