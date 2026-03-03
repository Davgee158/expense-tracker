import { useState } from "react";
import caretDown from "../../assets/images/icon-caret-down.svg";

type DesktopFilterDropdownProps = {
  categories: string[];
  value: string;
  onChange: (category: string) => void;
};

function DesktopFilterDropdown({
  categories,
  value,
  onChange,
}: DesktopFilterDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <span className="mr-2">Category</span>

      <button
        onClick={() => setOpen(!open)}
        className="pl-5 pr-12 py-3 border rounded-lg text-sm transition-colors hover:bg-gray-50"
        style={{ borderColor: "#98908B" }}
      >
        {value}
      </button>
      <img
        src={caretDown}
        alt="caret down"
        className="absolute right-4 top-5"
      />

      {open && (
        <div
          className="absolute right-0 mt-2 bg-white border rounded-md shadow-lg z-10 min-w-48"
          style={{ borderColor: "#98908B" }}
        >
          <div className="p-4">
            <p className="font-semibold mb-2 text-sm">Category</p>

            <div className="pb-3" style={{ borderColor: "#E5E0DE" }}>
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => {
                    onChange(category);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 text-sm capitalize transition-colors ${
                    value === category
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

export default DesktopFilterDropdown;
