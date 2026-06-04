const SearchBar = ({
    search,
    setSearch,
  }) => {
    return (
      <div className="max-w-lg mx-auto mb-10">
  
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="w-full h-12 px-5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
  
      </div>
    );
  };
  
  export default SearchBar;