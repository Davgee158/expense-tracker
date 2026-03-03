import { useState } from "react";
import RecurringImage from "../assets/images/icon-recurring-bills.svg";
import SearchBar from "../components/TransactionComponents/SearchBar";
import SortMenu from "../components/TransactionComponents/SortMenu";
import DesktopSortDropdown from "../components/TransactionComponents/DesktopSortDropdown";
import BillPaid from "../assets/images/icon-bill-paid.svg";
import BillDue from "../assets/images/icon-bill-due.svg";
import data from "../data/data.json";
import BottomNav from "../components/HomepageComponents/BottomNav";
import SideBar from "../components/HomepageComponents/SideBar";

type RecurringSummaryItem = {
  id: number;
  title: string;
  amount: number;
  times?: number; // Optional: only for items that show how many bills are included
};

const RecurringPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<
    "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest"
  >("latest");
  const [showSortMenu, setShowSortMenu] = useState(false);

  const allBills = Array.from(
    new Map(
      data.transactions
        .filter((t) => t.recurring === true)
        .map((bill) => [bill.name, bill]),
    ).values(),
  );

  const sortedBills = allBills.sort((a, b) => {
    return new Date(a.date).getDate() - new Date(b.date).getDate();
  });

  // Calculate summary data
  const paidBills = sortedBills.filter((bill) => {
    const today = new Date().getDate();
    const day = new Date(bill.date).getDate();
    return day <= today;
  });

  const upcomingBills = sortedBills.filter((bill) => {
    const today = new Date().getDate();
    const day = new Date(bill.date).getDate();
    return day >= today && day - today > 4; // Only bills later this month, more than 4 days away
  });

  const dueSoonBills = sortedBills.filter((bill) => {
    const today = new Date().getDate();
    const day = new Date(bill.date).getDate();
    const daysInMonth = new Date(
      new Date(bill.date).getFullYear(),
      new Date(bill.date).getMonth() + 1,
      0,
    ).getDate();
    let daysUntilBill;
    if (day >= today) {
      daysUntilBill = day - today;
    } else {
      daysUntilBill = daysInMonth - today + day;
    }
    return daysUntilBill > 0 && daysUntilBill <= 4;
  });

  const recurringSummary: RecurringSummaryItem[] = [
    {
      id: 1,
      title: "Paid Bills",
      amount: paidBills.reduce((sum, bill) => sum + Math.abs(bill.amount), 0),
      times: paidBills.length,
    },
    {
      id: 2,
      title: "Upcoming Bills",
      amount: upcomingBills.reduce(
        (sum, bill) => sum + Math.abs(bill.amount),
        0,
      ),
      times: upcomingBills.length,
    },
    {
      id: 3,
      title: "Due Soon",
      amount: dueSoonBills.reduce(
        (sum, bill) => sum + Math.abs(bill.amount),
        0,
      ),
      times: dueSoonBills.length,
    },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Filter bills based on search term
  const filteredBills = sortedBills.filter((bill) => {
    return bill.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const sortBills = [...filteredBills].sort((a, b) => {
    let compareValue = 0;

    if (sortBy === "a-z") {
      compareValue = a.name.localeCompare(b.name);
    } else if (sortBy === "z-a") {
      compareValue = b.name.localeCompare(a.name);
    } else if (sortBy === "highest") {
      compareValue = Math.abs(b.amount) - Math.abs(a.amount);
    } else if (sortBy === "lowest") {
      compareValue = Math.abs(a.amount) - Math.abs(b.amount);
    } else if (sortBy === "latest") {
      compareValue = new Date(b.date).getDate() - new Date(a.date).getDate();
    } else if (sortBy === "oldest") {
      compareValue = new Date(a.date).getDate() - new Date(b.date).getDate();
    }

    return compareValue;
  });

  const totalAmount = sortedBills.reduce(
    (sum, bill) => sum + Math.abs(bill.amount),
    0,
  );

  return (
    <div className="lg:flex">
      <SideBar />
      <div
        className="p-4 md:p-8 min-h-screen lg:w-full"
        style={{ backgroundColor: "#F8F4F0" }}
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-10">
          Recurring Bills
        </h1>

        <div className="lg:flex lg:gap-6">
          <div className="md:grid md:grid-cols-2 lg:block w-full lg:w-[40%] gap-6 ">
            <div
              className="flex items-center gap-6 p-6 md:pt-8 md:pb-0 lg:pb-4 rounded-xl md:block"
              style={{ backgroundColor: "#201F24" }}
            >
              <div className="">
                <img
                  src={RecurringImage}
                  alt="recurring-bills"
                  className="w-8 h-8"
                />
              </div>
              <div className="text-white flex flex-col gap-3 md:mt-8 ">
                <span className="text-sm font-light">Total Bills</span>
                <p className="text-3xl font-bold">${totalAmount.toFixed(2)}</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl mt-6 md:mt-0 lg:mt-4">
              <h2 className="font-semibold">Summary</h2>
              <div>
                {recurringSummary.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-4 border-b  border-gray-200 last:border-0 last:pb-0"
                  >
                    <h3
                      className="text-xs"
                      style={{ color: item.id === 3 ? "#C94736" : "#696868" }}
                    >
                      {item.title}
                    </h3>
                    <div
                      className="flex gap-1 text-xs font-bold"
                      style={{ color: item.id === 3 ? "#C94736" : "#201F24" }}
                    >
                      <p>{item?.times}</p>
                      <span>(${item.amount.toFixed(2)})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl mt-6 mb-16 lg:w-full">
            <div className="flex flex-row items-center gap-6  md:justify-between ">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
              />

              {/* Mobile Sort Menu */}
              <div className="md:hidden">
                <SortMenu
                  sortBy={sortBy}
                  showSortMenu={showSortMenu}
                  onSortByChange={setSortBy}
                  onToggleSortMenu={() => {
                    setShowSortMenu(!showSortMenu);
                  }}
                />
              </div>

              {/* Desktop Sort Select */}
              <div className="hidden md:flex gap-3">
                <DesktopSortDropdown value={sortBy} onChange={setSortBy} />
              </div>
            </div>
            <div
              className="hidden md:grid md:grid-cols-2 text-sm mt-8 border-b border-gray-200 pb-4"
              style={{ color: "#696868" }}
            >
              <h3>Bill Title</h3>
              <div className="flex justify-between items-center">
                <h3>Due Date</h3>
                <h3>Amount</h3>
              </div>
            </div>
            <div>
              {sortBills.map((bill) => {
                const avatarPath = new URL(
                  `../assets/images/avatars/${bill.avatar.split("/").pop()}`,
                  import.meta.url,
                ).href;

                const dateObj = new Date(bill.date);
                const day = dateObj.getDate();
                const ordinal = new Intl.PluralRules("en-US", {
                  type: "ordinal",
                }).select(day);
                const ordinalSuffixes = {
                  zero:"th",
                  one: "st",
                  two: "nd",
                  few: "rd",
                  many: "th",
                  other: "th",
                };
                const ordinalDay = day + ordinalSuffixes[ordinal];

                const today = new Date().getDate();
                const daysInMonth = new Date(
                  dateObj.getFullYear(),
                  dateObj.getMonth() + 1,
                  0,
                ).getDate();

                let daysUntilBill;
                if (day >= today) {
                  // Bill is later this month
                  daysUntilBill = day - today;
                } else {
                  // Bill is early next month (day < today)
                  daysUntilBill = daysInMonth - today + day;
                }

                const isDueSoon = daysUntilBill > 0 && daysUntilBill <= 4;
                const billPaid = daysUntilBill < 0 || day <= today;

                return (
                  <div
                    key={`${bill.name}-${bill.date}`}
                    className="md:grid md:grid-cols-2 md:auto-rows-auto py-4 last:pb-0 border-b border-gray-200 last:border-0"
                  >
                    <div className="flex  items-center gap-4">
                      <img
                        src={avatarPath}
                        alt={bill.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-sm">{bill.name}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-2 md:mt-0 md:gap-6">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs text-gray-500 block "
                          style={{ color: "#277C78" }}
                        >
                          Monthly - {ordinalDay}
                        </span>
                        <>
                          {isDueSoon && (
                            <img
                              src={BillDue}
                              alt="bill-due"
                              className="w-4 h-4"
                            />
                          )}
                          {billPaid && (
                            <img
                              src={BillPaid}
                              alt="bill-paid"
                              className="w-4 h-4"
                            />
                          )}
                        </>
                      </div>

                      <p
                        className="font-bold"
                        style={{ color: isDueSoon ? "#C94736" : "" }}
                      >
                        ${Math.abs(bill.amount).toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
};

export default RecurringPage;
