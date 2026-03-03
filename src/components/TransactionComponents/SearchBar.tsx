import SearchIcon from "../../assets/images/icon-search.svg";

type SearchBarProps = {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ontransactionPage?: boolean; // Optional prop to indicate if we're on the transaction page
};

function SearchBar({ searchTerm, onSearchChange, ontransactionPage }: SearchBarProps) {
  return (
    <div className={`relative flex-none w-2/3  ${ontransactionPage ? "md:w-48" : "md:w-1/2"}`}>
      <input
        type="text"
        className="w-full h-12 border rounded-md pl-4 pr-10 placeholder:text-stone-500 placeholder:font-extralight text-sm text-gray-900"
        placeholder="Search transaction"
        style={{ borderColor: "#98908B" }}
        value={searchTerm}
        onChange={onSearchChange}
      />
      <img
        src={SearchIcon}
        alt="Search"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
      />
    </div>
  );
}

export default SearchBar;
