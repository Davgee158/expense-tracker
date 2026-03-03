import MultiDonut from "./MultiDonut";
import SectionHeader from "./SectionHeader";

type BudgetItem = {
  name: string;
  amount: number;
  spent: number;
  color: string;
};

type BudgetsSectionProps = {
  budgets: BudgetItem[];
  spent: number;
  limit: number;
  onViewAll?: () => void;
};

function BudgetsSection({
  budgets,
  spent,
  limit,
  onViewAll,
}: BudgetsSectionProps) {
  return (
    <div className="bg-white rounded-xl p-6 mb-4 lg:mb-0 lg:h-full">
      <SectionHeader title="Budgets" onAction={onViewAll} />

      <div>
        <MultiDonut budgets={budgets} spent={spent} limit={limit} />
      </div>
    </div>
  );
}

export default BudgetsSection;
