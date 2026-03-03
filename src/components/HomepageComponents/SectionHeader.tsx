import RightIcon from "../../assets/images/icon-caret-right.svg";

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  smallHeading?: boolean;
};

function SectionHeader({
  title,
  actionLabel = "See Details",
  onAction,
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className={`font-semibold text-gray-900 text-lg`}>{title}</h2>
      <p
        className="inline-flex items-center text-sm cursor-pointer hover:opacity-70 transition-opacity"
        style={{ color: "#696868" }}
        onClick={onAction}
      >
        {actionLabel}
        <img
          src={RightIcon}
          alt="caret-right"
          className="w-2 h-2 ml-2 flex-none object-contain"
        />
      </p>
    </div>
  );
}

export default SectionHeader;
