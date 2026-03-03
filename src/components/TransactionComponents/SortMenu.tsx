import SortIcon from "../../assets/images/icon-sort-mobile.svg";

type SortMenuProps = {
  sortBy: "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest";
  showSortMenu: boolean;
  onSortByChange: (
    field: "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest",
  ) => void;
  onToggleSortMenu: () => void;
};

function SortMenu({
  sortBy,
  showSortMenu,
  onSortByChange,
  onToggleSortMenu,
}: SortMenuProps) {
  const sortOptions = [
    { value: "latest", label: "Latest" },
    { value: "oldest", label: "Oldest" },
    { value: "a-z", label: "A to Z" },
    { value: "z-a", label: "Z to A" },
    { value: "highest", label: "Highest" },
    { value: "lowest", label: "Lowest" },
  ];

  return (
    <div className="relative">
      <button
        onClick={onToggleSortMenu}
        className="hover:opacity-70 transition-opacity pt-2"
        title="Sort transactions"
      >
        <img src={SortIcon} alt="Sort" className="w-5 h-5" />
      </button>

      {showSortMenu && (
        <div
          className="absolute right-0 mt-2 bg-white border rounded-md shadow-lg z-10 min-w-48"
          style={{ borderColor: "#98908B" }}
        >
          <div className="p-4">
            <p className="font-semibold mb-2 text-sm">Sort By</p>

            {/* Sort options */}
            <div className="pb-3" style={{ borderColor: "#E5E0DE" }}>
              {sortOptions.map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => onSortByChange(option.value as any)}
                  className={`w-full text-left px-3 py-2.5 text-sm capitalize transition-colors ${
                    sortBy === option.value
                      ? "font-semibold text-black"
                      : "text-gray-700 hover:text-black"
                  } ${index < sortOptions.length - 1 ? "border-b" : ""}`}
                  style={
                    index < sortOptions.length - 1
                      ? { borderColor: "#E5E0DE" }
                      : {}
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SortMenu;
