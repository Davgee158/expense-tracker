type BudgetItem = {
  name: string;
  amount: number;
  spent: number;
  color: string;
};

type MultiDonutProps = {
  budgets: BudgetItem[];
  spent: number;
  limit: number;
  showHeader?: boolean;
  isDetailPage?: boolean; // NEW: control if header shows for this item
  showSpentInLegend?: boolean; // NEW: control if spent is shown in legend
};

function MultiDonut({
  budgets,
  spent,
  limit,
  showHeader = false,
  isDetailPage = false,
  showSpentInLegend = false,
}: MultiDonutProps) {
  let cumulative = 0;

  // Sort budgets by spent amount (highest to lowest) - only for legend
  const sortedBudgets = [...budgets].sort((a, b) => b.spent - a.spent);

  // Use original order for gradient
  const gradient = budgets
    .map((item: BudgetItem) => {
      const portion = spent > 0 ? item.spent / spent : 0;
      const degrees = portion * 360;

      const start = cumulative;
      const end = cumulative + degrees;

      cumulative += degrees;

      return `${item.color} ${start}deg ${end}deg`;
    })
    .join(", ");

  return (
    <div
      className={`flex flex-col md:flex-row  ${showHeader ? "md:gap-10 md:p-8 lg:p-0 lg:flex-col" : "lg: lg:pt-10"}`}
    >
      <div
        className={`${showHeader ? "lg:flex lg:justify-center" : "md:w-[95%] md:flex md:justify-center"}`}
      >
        <div
          className="relative w-64 h-64 rounded-full flex items-center justify-center m-auto md:m-0 "
          style={{
            background: `conic-gradient(${gradient})`,
          }}
        >
          {/* Inner white circle */}
          <div className="absolute w-40 h-40 bg-white rounded-full"></div>

          {/* Center text */}
          <div className="absolute flex flex-col items-center">
            <p className="text-4xl font-bold">${spent}</p>
            <p className="text-gray-400 font-light text-sm">
              of ${limit} limit
            </p>
          </div>
        </div>
      </div>

      {/* Legend Section */}
      <div className="md:flex-1">
        {showHeader && (
          <p className="mt-10 font-bold text-lg md:mt-0">Spending Summary</p>
        )}
        <div
          className={` gap-6 mt-4 ${isDetailPage ? "flex flex-col" : "grid grid-cols-2 md:flex md:flex-col md:mt-0 "} `}
        >
          {sortedBudgets.map((item) => (
            <div
              key={item.name}
              className={`flex items-center gap-3 ${isDetailPage ? "border-b border-gray-200 pb-3 last:border-0 last:pb-0" : ""}`}
            >
              <div
                className={`${isDetailPage ? "w-1 h-5" : "w-1 h-10"} rounded-full`}
                style={{ backgroundColor: item.color }}
              ></div>
              <div
                className={`${isDetailPage ? "flex justify-between w-full items-center" : ""}`}
              >
                <p className="text-gray-500 text-sm">{item.name}</p>
                {showSpentInLegend ? (
                  <p>
                    <span className="font-semibold">
                      ${item.spent.toFixed(2)}
                    </span>
                    <span className="font-light text-xs text-gray-500">
                      {" "}
                      of ${item.amount.toFixed(2)}
                    </span>
                  </p>
                ) : (
                  <p className="font-semibold">${item.amount.toFixed(2)}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MultiDonut;
