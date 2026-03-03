import WalletIcon from "../assets/images/icon-pot.svg";
import data from "../data/data.json";
import { useNavigate } from "react-router";
import BottomNav from "../components/HomepageComponents/BottomNav";
import BalanceSummary from "../components/HomepageComponents/BalanceSummary";
import SectionHeader from "../components/HomepageComponents/SectionHeader";
import TransactionsSection from "../components/HomepageComponents/TransactionsSection";
import BudgetsSection from "../components/HomepageComponents/BudgetsSection";
import RecurringBillsSection from "../components/HomepageComponents/RecurringBillsSection";
import SideBar from "../components/HomepageComponents/SideBar";

function HomePage() {
  const navigate = useNavigate();

  const budgets = data.budgets.map((budget) => {
    // Calculate spent for this specific category in August only
    const categorySpent = Math.abs(
      data.transactions
        .filter((t) => {
          const date = new Date(t.date);
          return (
            t.category === budget.category &&
            date.getMonth() === 7 && // August is month 7 (0-indexed)
            date.getFullYear() === 2024
          );
        })
        .reduce((sum, t) => sum + t.amount, 0),
    );

    return {
      name: budget.category,
      amount: budget.maximum,
      spent: categorySpent,
      color: budget.theme,
    };
  });

  const spent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const limit = budgets.reduce((sum, b) => sum + b.amount, 0);

  const recurringBills = [
    { label: "Paid Bills", amount: "$190.00", borderColor: "#277C78" },
    { label: "Total Upcoming", amount: "$194.98", borderColor: "#F2CDAC" },
    { label: "Due Soon", amount: "$59.98", borderColor: "#82C9D7" },
  ];

  // Get pots and calculate total saved
  const pots = data.pots;
  const totalSaved = pots.reduce((sum, pot) => sum + pot.total, 0);

  return (
    <div className="lg:flex">
      <SideBar />
      <div
        className="p-4 min-h-screen lg:w-full md:p-10"
        style={{ backgroundColor: "#F8F4F0" }}
      >
        <h1 className=" text-3xl font-bold mb-6">Overview</h1>
        <BalanceSummary
          current={data.balance.current}
          income={data.balance.income}
          expenses={data.balance.expenses}
        />

        <div className="lg:grid lg:grid-cols-2 lg:gap-4 lg:row-span-3 lg:auto-rows-max">
          <div className="bg-white rounded-xl p-6 mb-4 lg:row-span-1">
            <SectionHeader
              title="Pots"
              actionLabel="See Details"
              onAction={() => navigate("/pots")}
            />
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div
                className="flex items-center rounded-xl p-6 gap-6 mb-4"
                style={{ backgroundColor: "#F8F4F0" }}
              >
                <div>
                  <img
                    src={WalletIcon}
                    alt="wallet-icon"
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div>
                  <span
                    className="font-extralight text-sm"
                    style={{ color: "#696868" }}
                  >
                    Total Saved
                  </span>
                  <h2 className="text-gray-900 text-3xl font-bold">
                    ${totalSaved.toFixed(2)}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2">
                {pots.slice(0, 4).map((pot) => (
                  <div
                    key={pot.name}
                    className=" border-l-4 rounded-l-xs pl-4 mt-4 mb-6"
                    style={{ borderColor: pot.theme }}
                  >
                    <span
                      className="text-sm font-extralight"
                      style={{ color: "#696868" }}
                    >
                      {pot.name}
                    </span>
                    <h2 className="text-gray-900 font-bold">
                      ${pot.total.toFixed(2)}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl mb-4 lg:row-span-2">
            <TransactionsSection
              transactions={data.transactions}
              showHeader={true}
              showCategory={false}
              borderColor="border-b border-gray-100"
              onViewAll={() => navigate("/transactions")}
            />
          </div>

          <div className="lg:row-span-2">
            <BudgetsSection
              budgets={budgets}
              spent={spent}
              limit={limit}
              onViewAll={() => navigate("/budgets")}
            />
          </div>
          <div className="lg:row-span-1">
            <RecurringBillsSection items={recurringBills} />
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}

export default HomePage;
