import "./App.css";
import Home from "./pages/HomePage";
import { BrowserRouter, Routes, Route } from "react-router";
import TransactionPage from "./pages/TransactionPage";
import BudgetPage from "./pages/BudgetPage";
import PotsPage from "./pages/PotsPage";
import RecurringPage from "./pages/RecurringPage";
import { BudgetProvider } from "./context/BudgetContext";
import { PotsProvider } from "./context/PotsContext";

function App() {
  return (
    <BudgetProvider>
      <PotsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/transactions" element={<TransactionPage />} />
            <Route path="/budgets" element={<BudgetPage />} />
            <Route path="/pots" element={<PotsPage />} />
            <Route path="/recurring" element={<RecurringPage />} />
          </Routes>
        </BrowserRouter>
      </PotsProvider>
    </BudgetProvider>
  );
}

export default App;
