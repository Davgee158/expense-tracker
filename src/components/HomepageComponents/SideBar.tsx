import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import HomeIcon from "../../assets/images/icon-nav-overview.svg";
import TransactionIcon from "../../assets/images/icon-nav-transactions.svg";
import BudgetIcon from "../../assets/images/icon-nav-budgets.svg";
import PotIcon from "../../assets/images/icon-nav-pots.svg";
import RecurringBillsIcon from "../../assets/images/icon-nav-recurring-bills.svg";
import Logo from "../../assets/images/logo-large.svg";
import SmallLogo from "../../assets/images/logo-small.svg";
import MinimizeMenu from "../../assets/images/icon-minimize-menu.svg";

function SideBar() {
  const [showMenu, setShowMenu] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const routeMap: { [key: string]: string } = {
    "/": "overview",
    "/transactions": "transactions",
    "/budgets": "budgets",
    "/pots": "pots",
    "/recurring": "recurring",
  };

  const activeNav = routeMap[location.pathname] || "overview";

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
      className={`hidden lg:block ${showMenu ? "w-[15%]" : "w-[5%]"} bg-gray-950 transition-all duration-300 rounded-r-2xl `}
    >
      <div className="px-6">
        <img
          src={showMenu ? Logo : SmallLogo}
          alt="logo"
          className={`${showMenu ? "w-24 h-24" : "w-8 h-8 my-8"} object-contain`}
        />
      </div>
      <div className=" ">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.path)}
              className={`w-[90%] flex items-center gap-5 py-3 px-6 mb-4 rounded-r-xl border-l-2 transition-colors cursor-pointer ${
                isActive
                  ? "bg-white border-l-4  "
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
              {showMenu && <span className="text-xs">{item.label}</span>}
            </button>
          );
        })}
      </div>

      <div className="fixed bottom-12 px-6 text-xs">
        <button onClick={() => setShowMenu(!showMenu)}>
          <img
            src={MinimizeMenu}
            alt="minimize menu"
            className={`w-6 h-6 object-contain inline-block mr-4 cursor-pointer ${showMenu ? "" : "rotate-180"}`}
          />
          {showMenu && <span className="text-white">Minimize Menu</span>}
        </button>
      </div>
    </nav>
  );
}

export default SideBar;
