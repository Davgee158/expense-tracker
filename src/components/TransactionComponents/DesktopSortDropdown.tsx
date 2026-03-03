import { useState } from "react";
import caretDown from "../../assets/images/icon-caret-down.svg"

type DesktopSortDropdownProps = {
  value: "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest";
  onChange: (
    value: "latest" | "oldest" | "a-z" | "z-a" | "highest" | "lowest",
  ) => void;
};

function DesktopSortDropdown({ value, onChange }: DesktopSortDropdownProps) {
  const [open, setOpen] = useState(false);

  const sortOptions = [
    { value: "latest", label: "Latest" },
    { value: "oldest", label: "Oldest" },
    { value: "a-z", label: "A to Z" },
    { value: "z-a", label: "Z to A" },
    { value: "highest", label: "Highest" },
    { value: "lowest", label: "Lowest" },
  ];

  const currentLabel =
    sortOptions.find((opt) => opt.value === value)?.label || "Sort";

  return (
    <div className="relative">
      <span className="mr-2">Sort by</span>
      
      <button
        onClick={() => setOpen(!open)}
        className="pl-5 pr-12 py-3 border rounded-lg text-sm transition-colors hover:bg-gray-50"
        style={{ borderColor: "#98908B" }}
      >
        {currentLabel}
      </button>
      <img src={caretDown} alt="caret down" className="absolute right-4 top-5" />

      {open && (
        <div
          className="absolute right-0 mt-2 bg-white border rounded-md shadow-lg z-10 min-w-48"
          style={{ borderColor: "#98908B" }}
        >
          <div className="p-4">
            <p className="font-semibold mb-2 text-sm">Sort By</p>

            <div className="pb-3" style={{ borderColor: "#E5E0DE" }}>
              {sortOptions.map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value as any);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 text-sm capitalize transition-colors ${
                    value === option.value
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

export default DesktopSortDropdown;
