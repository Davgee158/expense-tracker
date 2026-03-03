import { useState } from "react";
import CloseButton from "../../assets/images/icon-close-modal.svg";

interface WithdrawMoneyModalProps {
  potName: string;
  potTotal: number;
  isOpen: boolean;
  onClose: () => void;
  onSave: (amount: number) => void;
}

const blurBackdropStyle = {
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
};

export function WithdrawMoneyModal({
  potName,
  potTotal,
  isOpen,
  onClose,
  onSave,
}: WithdrawMoneyModalProps) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedAmount = parseFloat(amount);

    if (!amount) {
      setError("Please enter an amount");
      return;
    }

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (parsedAmount > potTotal) {
      setError(`Cannot withdraw more than $${potTotal.toFixed(2)}`);
      return;
    }

    onSave(parsedAmount);
    setAmount("");
    setError("");
    onClose();
  };

  const handleClose = () => {
    setAmount("");
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20"
        style={blurBackdropStyle}
        onClick={handleClose}
      />

      <div className="fixed top-1/2 left-1/2 z-[1000] w-[90%] max-w-[400px] transform -translate-x-1/2 -translate-y-1/2">
        <div className="bg-white rounded-xl p-8 shadow-2xl">
          <div className="flex justify-between items-start gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Withdraw Money</h2>
            <button
              type="button"
              className="flex-shrink-0 p-1 hover:opacity-70 transition-opacity"
              onClick={handleClose}
            >
              <img src={CloseButton} alt="close-modal" className="w-6 h-6" />
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-6 mt-2">
            Withdraw money from <span className="font-semibold">{potName}</span>
          </p>

          <form onSubmit={handleSubmit} className="mt-6">
            <div className="mb-6 flex flex-col">
              <label
                htmlFor="amount"
                className="text-xs font-semibold mb-2 text-gray-600 uppercase tracking-wide"
              >
                Amount
              </label>
              <div className="flex items-center relative">
                <span className="absolute left-3 text-gray-700 font-semibold pointer-events-none">
                  $
                </span>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  max={potTotal}
                  autoFocus
                  className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Available: ${potTotal.toFixed(2)}
              </p>
              {error && (
                <span className="text-sm text-red-600 mt-2">{error}</span>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-black text-white rounded-lg cursor-pointer text-base font-semibold transition-all hover:bg-gray-800 focus:outline-2 focus:outline-offset-2"
            >
              Withdraw Money
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
