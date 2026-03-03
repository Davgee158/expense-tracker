import { BudgetActionsDropdown } from "./BudgetActionsDropdown";
import ProgressBar from "../HomepageComponents/ProgressBar";
import TransactionsSection from "../HomepageComponents/TransactionsSection";
import type { Budget } from "../../context/BudgetContext";
import type { ReactNode } from "react";
import { useState, useEffect } from "react";

interface BudgetCardProps {
  budget: {
    name: string;
    amount: number;
    spent: number;
    color: string;
  };
  contextBudget?: Budget | undefined;
  onEdit?: () => void;
  onDelete?: () => void;
  onPotsPage?: boolean;
  latestTransactions?: any[];
  showLatestSpending?: boolean;
  onSeeAllClick?: () => void;
  progressBarHeight?: string | number;
  progressBarPadding?: string;
  showPercentage?: boolean;
  children?: ReactNode;
  leftLabel?: string;
  rightLabel?: string;
  rightValue?: string | number;
}

export function BudgetCard({
  budget,
  contextBudget,
  onEdit,
  onDelete,
  onPotsPage = false,
  latestTransactions = [],
  showLatestSpending = false,
  onSeeAllClick,
  progressBarHeight,
  progressBarPadding,
  showPercentage = false,
  children,
  rightLabel = "Free",
  rightValue,
}: BudgetCardProps) {
  const [isMediumOrLarger, setIsMediumOrLarger] = useState(
    window.innerWidth >= 768,
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMediumOrLarger(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const spentPercentage =
    budget.amount > 0 ? (budget.spent / budget.amount) * 100 : 0;
  const freePercentage = 100 - spentPercentage;
  return (
    <div className="bg-white rounded-xl p-6 mb-4">
      {/* Header with name and actions */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-5 items-center">
          <div
            className="rounded-full w-5 h-5"
            style={{ backgroundColor: budget.color }}
          />
          <h2 className="font-semibold text-lg">{budget.name}</h2>
        </div>
        {contextBudget && onEdit && onDelete && (
          <BudgetActionsDropdown
            onEdit={onEdit}
            onDelete={onDelete}
            potsPage={onPotsPage}
          />
        )}
      </div>

      {/* Budget info and progress */}
      <div className="mb-5">
        {showPercentage || (
          <p className="text-sm font-light text-gray-500 mb-6">
            Maximum of ${budget.amount.toFixed(2)}
          </p>
        )}
        {showPercentage && (
          <div className="flex justify-between items-center mb-5">
            <p className="text-sm">Total Saved</p>
            <h2 className="font-bold text-3xl">${budget.spent.toFixed(2)}</h2>
          </div>
        )}
        <div className="mb-4">
          <ProgressBar
            value={budget.spent}
            max={budget.amount}
            color={budget.color}
            height={progressBarHeight}
            padding={progressBarPadding}
          />
        </div>

        <div
          className={`flex gap-[14vh] md:gap-[30vh] items-center ${showPercentage ? "justify-between" : ""}`}
        >
          <div className="flex items-center gap-4">
            {showPercentage || (
              <div
                className="w-1 h-10 rounded-full"
                style={{ backgroundColor: budget.color }}
              />
            )}
            <div className="">
              {showPercentage || (
                <span className="text-xs text-gray-500">Saved</span>
              )}
              <p
                className={`text-sm font-semibold ${showPercentage ? "text-xs text-gray-500" : ""} `}
              >
                {showPercentage
                  ? `${spentPercentage.toFixed(1)}%`
                  : `$${budget.spent.toFixed(2)}`}
              </p>
            </div>
          </div>

          <div className={`${showPercentage ? "flex items-center gap-1" : ""}`}>
            <span
              className={`text-xs ${budget.spent > budget.amount ? "text-red-600" : "text-gray-500"} `}
            >
              {rightLabel} {showPercentage ? "of" : ""}
            </span>
            <p
              className={`text-sm font-semibold ${budget.spent > budget.amount ? "text-red-600" : ""} ${showPercentage ? "text-xs text-gray-500" : ""}`}
            >
              {rightValue !== undefined
                ? `$${typeof rightValue === "number" ? rightValue.toFixed(2) : rightValue}`
                : showPercentage
                  ? `${freePercentage.toFixed(1)}%`
                  : `$${(budget.amount - budget.spent).toFixed(2)}`}
            </p>
          </div>
        </div>
      </div>

      {/* Latest Spending Section - Optional */}
      {showLatestSpending && (
        <div className="p-4 rounded-xl" style={{ backgroundColor: "#F8F4F0" }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-base">Latest Spending</h2>
            {onSeeAllClick && (
              <button
                onClick={onSeeAllClick}
                className="flex items-center text-sm text-gray-500 cursor-pointer hover:opacity-70 transition-opacity bg-none border-none p-0"
              >
                <span>See All</span>
                <svg
                  className="w-2 h-2 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
          <TransactionsSection
            transactions={latestTransactions}
            limit={3}
            showHeader={false}
            showCategory={false}
            showAvatar={isMediumOrLarger}
            showBackground={false}
            borderColor="border-b border-gray-300"
          />
        </div>
      )}

      {/* Children Section - Optional (e.g., Add/Withdraw buttons for Pots) */}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
