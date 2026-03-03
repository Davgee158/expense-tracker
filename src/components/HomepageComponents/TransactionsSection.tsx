import SectionHeader from "./SectionHeader";

type Transaction = {
  avatar: string;
  name: string;
  date: string;
  amount: number;
  category: string;
};

type TransactionsSectionProps = {
  transactions: Transaction[];
  limit?: number;
  showHeader?: boolean; // NEW: control if header shows
  showCategory?: boolean; // NEW: control if category shows
  showAvatar?: boolean; // NEW: control if avatar shows
  showBackground?: boolean; // NEW: control if background shows
  borderColor?: string; // NEW: control border color
  onViewAll?: () => void; // NEW: callback for View All button
};

function TransactionsSection({
  transactions,
  limit = 5,
  showHeader = true, // DEFAULT: show header (homepage behavior)
  showCategory = false, // DEFAULT: hide category (homepage behavior)
  showAvatar = true, // DEFAULT: show avatar
  showBackground = true, // DEFAULT: show background
  borderColor = "border-gray-100", // DEFAULT: light border
  onViewAll, // NEW: callback for View All button
}: TransactionsSectionProps) {
  const displayTransactions = transactions.slice(0, limit);

  return (
    <div className={showBackground ? "bg-white rounded-xl p-6 mb-4 lg:mb-0" : ""}>
      {/* CONDITIONAL: Show header only if showHeader is true */}
      {showHeader && (
        <SectionHeader
          title="Transactions"
          actionLabel="View All"
          onAction={onViewAll}
        />
      )}

      {showCategory && (
        <div className="hidden md:grid md:grid-cols-2 md:py-4 md:border-b md:border-gray-100 md:mb-4 md:text-sm md:text-gray-500">
          <p>Receipient/Sender</p>
          <div className="md:grid md:grid-cols-3 ">
            <p>Category</p>
            <p className="">Transaction Date</p>
            <span className="justify-self-end">Amount</span>
          </div>
        </div>
      )}

      <div>
        {displayTransactions.map((transaction, index) => {
          const avatarPath = new URL(
            `../../assets/images/avatars/${transaction.avatar.split("/").pop()}`,
            import.meta.url,
          ).href;

          const dateObj = new Date(transaction.date);
          const formattedDate = dateObj.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });

          const isPositive = transaction.amount > 0;
          const sign = isPositive ? "+" : "-";
          const absAmount = Math.abs(transaction.amount);
          const formattedAmount = `${sign}$${absAmount.toFixed(2)}`;

          return (
            <div
              key={`${transaction.name}-${transaction.date}-${index}`}
              className={`flex ${showCategory ? "md:grid md:grid-cols-2" : ""} items-center justify-between mb-4 ${borderColor} pb-4 last:border-b-0 last:pb-0 last:mb-0`}
            >
              <div className="">
                <div className="flex items-center gap-4">
                  {showAvatar && (
                    <img
                      src={avatarPath}
                      alt="avatar"
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-sm">{transaction.name}</p>
                    {/* CONDITIONAL: Show category only if showCategory is true */}
                    {showCategory && (
                      <span className="md:hidden text-xs text-gray-500 font-light">
                        {transaction.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {showCategory && (
                <div className="hidden md:grid md:grid-cols-3">
                  {showCategory && (
                    <span className="text-xs text-gray-500 font-light">
                      {transaction.category}
                    </span>
                  )}
                  <span
                    className="font-light text-xs"
                    style={{ color: "#696868" }}
                  >
                    {formattedDate}
                  </span>
                  <p
                    className={
                      isPositive
                        ? "text-green-800 font-bold text-right text-sm mb-2"
                        : "text-gray-900 font-bold text-right text-sm"
                    }
                  >
                    {formattedAmount}
                  </p>
                </div>
              )}

              <div className={!showCategory ? "" : "md:hidden"}>
                <p
                  className={
                    isPositive
                      ? "text-green-800 font-bold text-right text-sm mb-2"
                      : "text-gray-900 font-bold text-right text-sm"
                  }
                >
                  {formattedAmount}
                </p>
                <span
                  className="font-light text-xs "
                  style={{ color: "#696868" }}
                >
                  {formattedDate}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TransactionsSection;
