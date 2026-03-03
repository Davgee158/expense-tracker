interface BudgetHeaderProps {
  title: string;
  onAddClick: () => void;
}

export function BudgetHeader({ title, onAddClick }: BudgetHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h1 className="text-3xl font-bold">{title}</h1>
      <button
        onClick={onAddClick}
        className="bg-black text-white p-4 rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors"
      >
        + Add New {title}
      </button>
    </div>
  );
}
