import NextButton from "../../assets/images/icon-caret-right.svg";
import PreviousButton from "../../assets/images/icon-caret-left.svg";

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  onPageClick: (page: number) => void;
};

function PaginationControls({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  onPageClick,
}: PaginationControlsProps) {
  // Generate page display array with smart truncation logic
  const getPageDisplay = () => {
    const pages = new Set<number | string>();

    // Always include first and last page
    pages.add(1);
    pages.add(totalPages);

    // Show current page and surrounding pages
    pages.add(currentPage);
    if (currentPage - 1 > 0) pages.add(currentPage - 1);
    if (currentPage + 1 <= totalPages) pages.add(currentPage + 1);

    // Convert to sorted array
    const pageList = Array.from(pages as Set<number>)
      .filter((p) => typeof p === "number")
      .sort((a, b) => a - b);

    // Build the display with ellipsis
    const display: (number | string)[] = [];
    pageList.forEach((page, index) => {
      display.push(page);
      const nextPage = pageList[index + 1];
      if (nextPage && nextPage - page > 1) {
        display.push("...");
      }
    });

    // Limit to 4 elements
    if (display.length > 4) {
      if (currentPage <= 3) {
        return [1, 2, 3, "...", totalPages].slice(0, 4);
      } else if (currentPage >= totalPages - 2) {
        const endPages = [1, "...", totalPages - 2, totalPages - 1, totalPages];
        return endPages.slice(-4);
      } else {
        const midPages = [
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        ];
        return midPages.slice(0, 4);
      }
    }

    return display;
  };

  return (
    <div className="flex items-center justify-center gap-2 bg-white rounded-xl py-4 px-6">
      {/* Previous Button */}
      <button
        onClick={onPrevious}
        disabled={currentPage === 1}
        className="px-4 py-4 border rounded-md font-medium
             transition-all duration-300 ease-in-out
             hover:bg-black hover:text-white
             disabled:opacity-50 disabled:cursor-not-allowed
             disabled:hover:bg-transparent disabled:hover:text-inherit"
        style={{ borderColor: "#98908B" }}
      >
        <img src={PreviousButton} alt="" className="w-4 h-2" />
      </button>

      {/* Page Navigation */}
      <div className="flex items-center gap-2">
        {getPageDisplay().map((item, idx) => (
          <div key={idx}>
            {item === "..." ? (
              <button
                disabled
                className="px-3 py-2 border rounded-md text-gray-400 cursor-default font-medium"
                style={{ borderColor: "#98908B" }}
              >
                ...
              </button>
            ) : (
              <button
                onClick={() => onPageClick(item as number)}
                className={`px-3 py-2 rounded-md font-medium
                  transition-all duration-300 ease-in-out
                  ${
                    currentPage === item
                      ? "bg-black text-white"
                      : "border hover:bg-black hover:text-white"
                  }`}
                style={currentPage === item ? {} : { borderColor: "#98908B" }}
              >
                {item}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={currentPage === totalPages}
        className="px-4 py-4 border rounded-md font-medium
             transition-all duration-300 ease-in-out
             hover:bg-black hover:text-white
             disabled:opacity-50 disabled:cursor-not-allowed
             disabled:hover:bg-transparent disabled:hover:text-inherit"
        style={{ borderColor: "#98908B" }}
      >
        <img src={NextButton} alt="" className="w-4 h-2" />
      </button>
    </div>
  );
}

export default PaginationControls;
