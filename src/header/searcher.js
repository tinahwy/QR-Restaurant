function Searcher({ onSearch }) {
    const handleSearch = (event) => {
      onSearch(event.target.value);
    };
    return (
      <div className="searcher">
        <input type="text" placeholder="Search menu..." onChange={handleSearch} />
        {/* <button>Search</button> */}
      </div>
    );
  }
  export default Searcher;