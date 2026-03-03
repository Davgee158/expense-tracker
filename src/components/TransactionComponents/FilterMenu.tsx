import FilterIcon from "../../assets/images/icon-filter-mobile.svg";

type FilterMenuProps = {
  categories: string[];
  selectedCategory: string;
  showFilterMenu: boolean;
  onCategoryChange: (category: string) => void;
  onToggleFilterMenu: () => void;
};

function FilterMenu({
  categories,
  selectedCategory,
  showFilterMenu,
  onCategoryChange,
  onToggleFilterMenu,
}: FilterMenuProps) {
  return (
    <div className="relative">
      <button
        onClick={onToggleFilterMenu}
        className="hover:opacity-70 transition-opacity"
        title="Filter by category"
      >
        <img src={FilterIcon} alt="Filter" className="w-4 h-4" />
      </button>

      {showFilterMenu && (
        <div
          className="absolute right-0 mt-2 bg-white  rounded-md shadow-lg z-10 min-w-40"
          style={{ borderColor: "#98908B" }}
        >
          <div className="px-3 max-h-60 overflow-y-auto">
            <div>
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`w-full text-left px-3 py-3 text-sm transition-colors ${
                    index === 0
                      ? "font-semibold text-black"
                      : selectedCategory === category
                        ? "font-semibold text-black"
                        : "text-gray-700 hover:text-black"
                  } ${index < categories.length - 1 ? "border-b" : ""}`}
                  style={
                    index < categories.length - 1
                      ? { borderColor: "#E5E0DE" }
                      : {}
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FilterMenu;
