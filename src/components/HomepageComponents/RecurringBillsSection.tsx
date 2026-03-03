import SectionHeader from "./SectionHeader";

type BillItem = {
  label: string;
  amount: string;
  borderColor: string;
};

type RecurringBillsSectionProps = {
  items: BillItem[];
};

function RecurringBillsSection({ items }: RecurringBillsSectionProps) {
  return (
    <div className="bg-white rounded-xl p-6 mb-14 lg:mb-0">
      <SectionHeader title="Recurring Bills" />

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between p-5 rounded-xl border-l-4"
            style={{ backgroundColor: "#F8F4F0", borderColor: item.borderColor }}
          >
            <p className="font-light" style={{ color: "#696868" }}>
              {item.label}
            </p>
            <span className="font-bold">{item.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecurringBillsSection;
