import type { Budget } from "../../context/BudgetContext";
import CloseButton from "../../assets/images/icon-close-modal.svg";

interface DeleteBudgetDialogProps {
  budget: Budget | null;
  isOpen: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const blurBackdropStyle = {
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
};

export function DeleteBudgetDialog({
  budget,
  isOpen,
  isLoading = false,
  onConfirm,
  onCancel,
}: DeleteBudgetDialogProps) {
  // Don't render if not open or no budget selected
  if (!isOpen || !budget) return null;

  return (
    <>
      {/* Backdrop: with blur effect using backdrop-filter */}
      <div
        className="fixed inset-0 bg-black/20"
        style={blurBackdropStyle}
        onClick={onCancel}
      />

      {/* Dialog */}
      <div
        className="fixed top-1/2 left-1/2 z-[1000] w-[90%] max-w-[400px] transform -translate-x-1/2 -translate-y-1/2"
        role="dialog"
        aria-modal="true"
      >
        <div className="bg-white rounded-xl p-8 shadow-2xl text-center relative">
          <div className="flex justify-between items-start mb-6">
             <h2 className="text-xl font-bold text-gray-800">
              Delete' <span>{budget.category}'</span>?
            </h2>
            {/* Close button */}
            <button
              className="text-2xl text-gray-400 bg-none border-none cursor-pointer hover:text-gray-700 transition-colors"
              onClick={onCancel}
              aria-label="Close dialog"
            >
              <img src={CloseButton} alt="close dialog" className="w-6 h-6" />
            </button>
           
          </div>

          {/* Title and message */}

          <p className="text-sm text-gray-600 mb-7 leading-relaxed">
            Are you sure you want to delete this budget? This action cannot be reversed, and all the data inside it will be removed forever.
          </p>

          {/* Buttons */}
          <div className="">
            <button
              className="w-full px-6 py-3 mb-4 bg-red-700 text-white rounded-lg cursor-pointer text-sm font-semibold transition-all hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-2 focus:outline-offset-2 focus:outline-red-600"
              onClick={onConfirm}
              disabled={isLoading}
            >
              {isLoading ? "Deleting..." : "Yes, Confirm Deletion"}
            </button>
            <button
              className="w-full px-6 py-3 text-gray-800 rounded-lg cursor-pointer text-sm font-light transition-all hover:bg-gray-100 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-2 focus:outline-offset-2 focus:outline-gray-600"
              onClick={onCancel}
              disabled={isLoading}
            >
              No, I want to go back
            </button>
            
          </div>
        </div>
      </div>
    </>
  );
}
