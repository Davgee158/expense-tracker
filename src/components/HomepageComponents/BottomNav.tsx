import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import HomeIcon from "../../assets/images/icon-nav-overview.svg";
import TransactionIcon from "../../assets/images/icon-nav-transactions.svg";
import BudgetIcon from "../../assets/images/icon-nav-budgets.svg";
import PotIcon from "../../assets/images/icon-nav-pots.svg";
import RecurringBillsIcon from "../../assets/images/icon-nav-recurring-bills.svg";

function BottomNav() {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if page is scrollable
  useEffect(() => {
    const checkScrollable = () => {
      const isScroll =
        document.documentElement.scrollHeight > window.innerHeight + 50;
      setIsScrollable(isScroll);
    };

    checkScrollable();

    // Listen for resize events
    window.addEventListener("resize", checkScrollable);

    // Use ResizeObserver to detect content changes (like filtering)
    const resizeObserver = new ResizeObserver(() => {
      checkScrollable();
    });
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener("resize", checkScrollable);
      resizeObserver.disconnect();
    };
  }, [location.pathname]);

  // Map routes to nav item IDs
  const routeMap: { [key: string]: string } = {
    "/": "overview",
    "/transactions": "transactions",
    "/budgets": "budgets",
    "/pots": "pots",
    "/recurring": "recurring",
  };

  const activeNav = routeMap[location.pathname] || "overview";

  useEffect(() => {
    // Only use scroll detection if page is scrollable
    if (!isScrollable) return;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const nearBottom = bottom - scrolled < 100;
      setShowMenu(nearBottom);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrollable]);

  const navItems = [
    { id: "overview", icon: HomeIcon, label: "Overview", path: "/" },
    {
      id: "transactions",
      icon: TransactionIcon,
      label: "Transactions",
      path: "/transactions",
    },
    { id: "budgets", icon: BudgetIcon, label: "Budgets", path: "/budgets" },
    { id: "pots", icon: PotIcon, label: "Pots", path: "/pots" },
    {
      id: "recurring",
      icon: RecurringBillsIcon,
      label: "Recurring Bills",
      path: "/recurring",
    },
  ];

  return (
    <nav
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-gray-950 transition-all duration-300 rounded-t-2xl  ${
        !isScrollable || showMenu
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-full pointer-events-none"
      }`}
    >
      <div className="flex justify-around items-end pt-2 pb-1">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-t-lg border-b-2 transition-colors ${
                isActive
                  ? "bg-white border-b-6"
                  : "bg-transparent text-white border-transparent hover:text-gray-300"
              }`}
              style={
                isActive
                  ? { color: "#277c78", borderBottomColor: "#277c78" }
                  : undefined
              }
            >
              <img
                src={item.icon}
                alt={item.label}
                className="w-6 h-6 object-contain"
                style={
                  isActive
                    ? {
                        filter:
                          "brightness(0) saturate(100%) invert(52%) sepia(42%) saturate(800%) hue-rotate(130deg)",
                      }
                    : { filter: "brightness(0) invert(1)" }
                }
              />
              <span className="hidden md:block text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
