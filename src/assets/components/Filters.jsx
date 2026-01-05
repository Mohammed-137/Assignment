// src/assets/components/Filters.jsx

function Filters({ category, setCategory, sortOption, setSortOption }) {
  
  return (
    <div className="flex flex-col md:flex-row gap-4 mt-4">
      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Categories</option>
        <option value="electronics">electronics</option>
        <option value="Jewelery">Jewelery</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
      </select>

      {/* Sorting */}
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">Sort By</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}

export default Filters;
