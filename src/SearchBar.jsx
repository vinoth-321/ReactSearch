export default function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockChange,
}) {
  return (
    <form className="mb-4">
      <input
        type="text"
        placeholder="Search..."
        value={filterText}
        onChange={(e) => onFilterTextChange(e.target.value)}
        className="border p-1 rounded mb-2"
      />
      <br />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockChange(e.target.checked)}
        />{" "}
        Only show products in stock
      </label>
    </form>
  );
}
