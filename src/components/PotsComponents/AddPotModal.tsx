import { useState } from "react";
import type { Pot } from "../../context/PotsContext";
import CloseButton from "../../assets/images/icon-close-modal.svg";

interface AddPotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newPot: Pot) => void;
}

const blurBackdropStyle = {
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
};

const podColors = [
  { name: "Teal", color: "#277C78" },
  { name: "Gray", color: "#626070" },
  { name: "Cyan", color: "#82C9D7" },
  { name: "Beige", color: "#F2CDAC" },
  { name: "Purple", color: "#826CB0" },
  { name: "Green", color: "#65CD63" },
  { name: "Yellow", color: "#F8A541" },
  { name: "Pink", color: "#FF9478" },
];

export function AddPotModal({ isOpen, onClose, onSave }: AddPotModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    target: "",
    theme: "#277C78",
  });

  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleColorChange = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      theme: color,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const target = parseFloat(formData.target);

    if (!formData.name.trim()) {
      setError("Please enter a pot name");
      return;
    }

    if (!formData.target) {
      setError("Please enter a target amount");
      return;
    }

    if (isNaN(target) || target <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    const newPot: Pot = {
      name: formData.name.trim(),
      target,
      total: 0,
      theme: formData.theme,
    };

    onSave(newPot);
    setFormData({ name: "", target: "", theme: "#277C78" });
    setError("");
    onClose();
  };

  const handleClose = () => {
    setFormData({ name: "", target: "", theme: "#277C78" });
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

      <div className="fixed top-1/2 left-1/2 z-[1000] w-[90%] max-w-[500px] transform -translate-x-1/2 -translate-y-1/2">
        <div className="bg-white rounded-xl p-8 shadow-2xl">
          <div className="flex justify-between items-start gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Add New Pot</h2>
            <button
              type="button"
              className="flex-shrink-0 p-1 hover:opacity-70 transition-opacity"
              onClick={handleClose}
            >
              <img src={CloseButton} alt="close-modal" className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6">
            {/* Pot Name */}
            <div className="mb-6 flex flex-col">
              <label
                htmlFor="name"
                className="text-xs font-semibold mb-2 text-gray-600 uppercase tracking-wide"
              >
                Pot Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Summer Vacation"
                className="px-3 py-2 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 transition-all"
              />
            </div>

            {/* Target Amount */}
            <div className="mb-6 flex flex-col">
              <label
                htmlFor="target"
                className="text-xs font-semibold mb-2 text-gray-600 uppercase tracking-wide"
              >
                Target Amount
              </label>
              <div className="flex items-center relative">
                <span className="absolute left-3 text-gray-700 font-semibold pointer-events-none">
                  $
                </span>
                <input
                  type="number"
                  id="target"
                  name="target"
                  value={formData.target}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 transition-all"
                />
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-6 flex flex-col">
              <label className="text-xs font-semibold mb-3 text-gray-600 uppercase tracking-wide">
                Pot Color
              </label>
              <div className="flex gap-3 flex-wrap">
                {podColors.map((colorOption) => (
                  <button
                    key={colorOption.color}
                    type="button"
                    onClick={() => handleColorChange(colorOption.color)}
                    className={`w-8 h-8 rounded-full transition-transform ${
                      formData.theme === colorOption.color
                        ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: colorOption.color }}
                    title={colorOption.name}
                  />
                ))}
              </div>
            </div>

            {error && (
              <span className="text-sm text-red-600 mb-4 block">{error}</span>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-black text-white rounded-lg cursor-pointer text-base font-semibold transition-all hover:bg-gray-800 focus:outline-2 focus:outline-offset-2"
            >
              Add Pot
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
