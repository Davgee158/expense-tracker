type BalanceSummaryProps = {
  current: number;
  income: number;
  expenses: number;
};

function BalanceSummary({ current, income, expenses }: BalanceSummaryProps) {
  return (
    <div className="flex flex-col gap-3 mb-6 md:grid md:grid-cols-3">
      <div className="bg-gray-950 text-white rounded-xl p-4 shadow-xl/20">
        <span className="text-sm font-extralight">Current Balance</span>
        <h2 className="text-3xl font-bold mt-3">
          ${current.toFixed(2).toLocaleString()}
        </h2>
      </div>
      <div className="bg-white rounded-xl p-4">
        <span
          className="text-sm font-extralight"
          style={{ color: "#696868" }}
        >
          Income
        </span>
        <h2 className="text-3xl font-bold mt-3 text-gray-900">
          ${income.toFixed(2).toLocaleString()}
        </h2>
      </div>
      <div className="bg-white rounded-xl p-4">
        <span
          className="text-sm font-extralight"
          style={{ color: "#696868" }}
        >
          Expenses
        </span>
        <h2 className="text-3xl font-bold mt-3 text-gray-900">
          ${expenses.toFixed(2).toLocaleString()}
        </h2>
      </div>
    </div>
  );
}

export default BalanceSummary;
