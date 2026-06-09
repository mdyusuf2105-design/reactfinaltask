function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <span className="search-icon">🔍</span>

        <input
          type="text"
          placeholder="Search BMW, Audi, Ferrari..."
          value={value}
          onChange={onChange}
          className="search-input"
        />
      </div>
    </div>
  );
}

export default SearchBar;