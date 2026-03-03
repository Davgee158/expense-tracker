import { useState } from "react";
import type { Budget } from "../../context/BudgetContext";
import { getAllCategories, getCategoryColor } from "../../utils/categoryColors";
import CloseButton from "../../assets/images/icon-close-modal.svg"

interface EditBudgetModalProps {
  budget: Budget;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedBudget: Budget) => void;
}

const blurBackdropStyle = {
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
};

export function EditBudgetModal({
  budget,
  isOpen,
  onClose,
  onSave,
}: EditBudgetModalProps) {
  // Local state for the form inputs
  const [formData, setFormData] = useState({
    category: budget.category,
    maximum: budget.maximum.toString(),
  });

  const [error, setError] = useState("");
  const allCategories = getAllCategories();
  const selectedColor = getCategoryColor(formData.category);

  // When input changes, update the form state
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  // When category changes
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      category: e.target.value,
    }));
    setError("");
  };

  // When form is submitted
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const maximum = parseFloat(formData.maximum);

    if (!formData.category) {
      setError("Please select a category");
      return;
    }

    if (!formData.maximum) {
      setError("Please enter a maximum amount");
      return;
    }

    if (isNaN(maximum) || maximum <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    // Call parent's onSave with updated budget
    onSave({
      ...budget,
      category: formData.category,
      maximum,
      theme: getCategoryColor(formData.category),
    });

    onClose();
  };

  // Reset form when closing
  const handleClose = () => {
    setFormData({ category: budget.category, maximum: budget.maximum.toString() });
    setError("");
    onClose();
  };

  // Don't render anything if modal is not open
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop: with blur effect using backdrop-filter */}
      <div
        className="fixed inset-0 bg-black/20"
        style={blurBackdropStyle}
        onClick={handleClose}
      />

      {/* Modal container */}
      <div className="fixed top-1/2 left-1/2 z-[1000] w-[90%] max-w-[500px] transform -translate-x-1/2 -translate-y-1/2">
        <div className="bg-white rounded-xl p-8 shadow-2xl">
          <div className="flex justify-between items-start gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Edit Budget</h2>
            <button
                type="button"
                className="flex-shrink-0 p-1 hover:opacity-70 transition-opacity"
                onClick={handleClose}
              >
                <img src={CloseButton} alt="close-modal" className="w-6 h-6" />
              </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6">
            {/* Category selection */}
            <div className="mb-6 flex flex-col">
              <label
                htmlFor="category"
                className="text-xs font-semibold mb-2 text-gray-600 uppercase tracking-wide"
              >
                Category
              </label>
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: selectedColor }}
                />
                <select
                  id="category"
                  value={formData.category}
                  onChange={handleCategoryChange}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 transition-all appearance-none bg-white"
                >
                  {allCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Maximum amount (editable) */}
            <div className="mb-6 flex flex-col">
              <label
                htmlFor="maximum"
                className="text-xs font-semibold mb-2 text-gray-600 uppercase tracking-wide"
              >
                Maximum Spending
              </label>
              <div className="flex items-center relative">
                <span className="absolute left-3 text-gray-700 font-semibold pointer-events-none">
                  $
                </span>
                <input
                  type="number"
                  id="maximum"
                  name="maximum"
                  value={formData.maximum}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>
              {error && <span className="text-sm text-red-600 mt-2">{error}</span>}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-8 justify-end">
              
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-black text-white rounded-lg cursor-pointer text-base font-semibold transition-all">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
