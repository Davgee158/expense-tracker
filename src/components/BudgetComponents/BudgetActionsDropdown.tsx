import { useState, useRef, useEffect } from "react";
import Ellipses from "../../assets/images/icon-ellipsis.svg"

interface BudgetActionsDropdownProps {
  onEdit: () => void;
  onDelete: () => void;
  potsPage?: boolean; // Optional prop to indicate if we're on the Pots page
}

export function BudgetActionsDropdown({
  onEdit,
  onDelete,
  potsPage = false,
}: BudgetActionsDropdownProps) {
  // Local state: only this component needs to know if the menu is open
  const [isOpen, setIsOpen] = useState(false);

  // Ref: gives us a reference to the DOM element so we can detect outside clicks
  const dropdownRef = useRef<HTMLDivElement>(null);

  // UseEffect: Run this code when the component mounts or when isOpen changes
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // If click is outside our dropdown, close it
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    // Only listen for clicks if the dropdown is open (performance)
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isOpen]);

  const handleEdit = () => {
    onEdit(); // Call parent's edit function
    setIsOpen(false); // Close the menu
  };

  const handleDelete = () => {
    onDelete(); // Call parent's delete function
    setIsOpen(false); // Close the menu
  };

  return (
    <div ref={dropdownRef} className="relative inline-block" tabIndex={-1}>
      {/* The ellipsis button */}
      <button
        className="flex items-center justify-center p-2 text-xl text-gray-500 transition-opacity duration-200 hover:opacity-70"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Budget actions menu"
      >
       <img src={Ellipses} alt="ellipses" className="w-5 h-5" />
      </button>

      {/* The dropdown menu - only rendered if isOpen is true */}
      {isOpen && (
        <div className="absolute right-0 z-[1000] w-36 mt-2 overflow-hidden bg-white border border-gray-200 rounded-lg shadow-lg">
          <button
            onClick={handleEdit}
            className="w-full px-4 py-3 text-sm text-left transition-colors duration-200 border-b border-gray-200 hover:bg-gray-200"
          >
            {potsPage ? "Edit Pot" : "Edit Budget"}
          </button>
          <button
            onClick={handleDelete}
            className="w-full px-4 py-3 text-sm text-left text-red-600 transition-colors duration-200 hover:bg-red-50"
          >
            {potsPage ? "Delete Pot" : "Delete Budget"}
          </button>
        </div>
      )}
    </div>
  );
}
