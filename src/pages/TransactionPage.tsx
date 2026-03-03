import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import TransactionsSection from "../components/HomepageComponents/TransactionsSection";
import data from "../data/data.json";
import BottomNav from "../components/HomepageComponents/BottomNav";
import SearchBar from "../components/TransactionComponents/SearchBar";
import SortMenu from "../components/TransactionComponents/SortMenu";
import DesktopSortDropdown from "../components/TransactionComponents/DesktopSortDropdown";
import DesktopFilterDropdown from "../components/TransactionComponents/DesktopFilterDropdown";
import FilterMenu from "../components/TransactionComponents/FilterMenu";
import PaginationControls from "../components/TransactionComponents/PaginationControls";
import SideBar from "../components/HomepageComponents/SideBar";

function TransactionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  // Step 1: Create state to track which page we're on
  const [currentPage, setCurrentPage] = useState(1);
  // Step 1b: Create state for search input (CONTROLLED ELEMENT)
  const [searchTerm, setSearchTerm] = useState("");
  // Step 1c: Create state for sort and filter controls
  const [sortBy, setSortBy] = useState<
    "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest"
  >("latest");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryFromUrl || "All Transactions",
  );
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Step 2: Set how many transactions to show per page
  const itemsPerPage = 10;

  // Step 3: Get all transactions from data.json
  const allTransactions = data.transactions;

  // Get unique categories for filter dropdown
  const categories = [
    "All Transactions",
    ...Array.from(new Set(allTransactions.map((t) => t.category))),
  ];

  // Step 3b: FILTER transactions by search term AND category
  const filteredTransactions = allTransactions.filter((transaction) => {
    const matchesSearch = transaction.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Transactions" ||
      transaction.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Step 3c: SORT transactions
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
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
      compareValue = new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortBy === "oldest") {
      compareValue = new Date(a.date).getTime() - new Date(b.date).getTime();
    }

    return compareValue;
  });

  // Step 4: Calculate which transactions to show on this page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageTransactions = sortedTransactions.slice(
    startIndex,
    endIndex,
  );

  // Step 5: Calculate total number of pages (based on FILTERED & SORTED transactions)
  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);

  // Step 6: Handle next/previous button clicks
  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  // Step 6b: Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // RESET to page 1 when search changes
  };

  return (
    <div className="lg:flex">
      <SideBar />
      <div
        className="p-4 md:p-10 min-h-screen lg:w-full"
        style={{ backgroundColor: "#F8F4F0" }}
      >
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            {categoryFromUrl && (
              <button
                onClick={() => navigate("/budgets")}
                className="text-gray-600 hover:text-gray-800 transition-colors text-lg"
                aria-label="Go back to budgets"
              >
                ←
              </button>
            )}
            <h1 className="text-2xl md:text-3xl font-bold">Transactions</h1>
          </div>
          {categoryFromUrl && selectedCategory !== "All Transactions" && (
            <p className="text-sm text-gray-600 ml-8">
              Filtering by:{" "}
              <span className="font-semibold">{selectedCategory}</span>
            </p>
          )}
        </div>

        <div className="bg-white rounded-xl mb-16 md:p-4">
          <div className="flex items-center justify-between gap-4 pt-6 px-4">
            {/* Search Bar Component */}
           
               <SearchBar
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              ontransactionPage={true}
            />
           
           

            {/* Icons container */}
            <div className="flex items-center gap-6 flex-shrink-0 relative">
              {/* Mobile Sort Menu */}
              <div className="md:hidden">
                <SortMenu
                  sortBy={sortBy}
                  showSortMenu={showSortMenu}
                  onSortByChange={setSortBy}
                  onToggleSortMenu={() => {
                    setShowSortMenu(!showSortMenu);
                    setShowFilterMenu(false);
                  }}
                />
              </div>

              {/* Desktop Sort Dropdown */}
              <div className="hidden md:flex">
                <DesktopSortDropdown value={sortBy} onChange={setSortBy} />
              </div>

              {/* Mobile Filter Menu */}
              <div className="md:hidden">
                <FilterMenu
                  categories={categories}
                  selectedCategory={selectedCategory}
                  showFilterMenu={showFilterMenu}
                  onCategoryChange={(category) => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                  onToggleFilterMenu={() => {
                    setShowFilterMenu(!showFilterMenu);
                    setShowSortMenu(false);
                  }}
                />
              </div>

              {/* Desktop Filter Dropdown */}
              <div className="hidden md:flex">
                <DesktopFilterDropdown
                  categories={categories}
                  value={selectedCategory}
                  onChange={(category) => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                />
              </div>
            </div>
          </div>

          {/* Step 7: Show only transactions for current page or "no results" message */}
          {sortedTransactions.length === 0 ? (
            <div className="bg-white rounded-xl p-6 mb-4 text-center">
              <p className="text-gray-500 py-8">
                No transactions found matching your criteria
              </p>
            </div>
          ) : (
            <TransactionsSection
              transactions={currentPageTransactions}
              limit={itemsPerPage}
              showHeader={false}
              showCategory={true}
              borderColor="border-b border-gray-100"
            />
          )}
          {/* Step 8: Pagination controls - only show if there are results and multiple pages */}
          {sortedTransactions.length > 0 && totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onPageClick={setCurrentPage}
            />
          )}
        </div>
        <BottomNav />
      </div>
    </div>
  );
}

export default TransactionPage;
