// src/components/FiltersSidebar.tsx
interface FiltersSidebarProps {
  priceRange: number;
  setPriceRange: (value: number) => void;
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  selectedRating: number | null;
  setSelectedRating: (rating: number | null) => void;
  onClear: () => void;
}

export default function FiltersSidebar({
  priceRange,
  setPriceRange,
  selectedCategories,
  setSelectedCategories,
  selectedRating,
  setSelectedRating,
  onClear
}: FiltersSidebarProps) {
  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return (
    <div className="w-64 space-y-6">
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-6 sticky top-24">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
          <input
            type="range"
            min="0"
            max="200000"
            step="1000"
            value={priceRange}
            onChange={(e) => setPriceRange(parseInt(e.target.value))}
            className="w-full accent-indigo-500"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>₹0</span>
            <span>₹{priceRange.toLocaleString('en-IN')}+</span>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
          <div className="space-y-2">
            {["electronics", "fashion", "home"].map((category) => (
              <label key={category} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="ml-2 text-sm text-gray-600 capitalize">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
          <div className="space-y-2">
            {[4, 3].map((rating) => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={selectedRating === rating}
                  onChange={() => setSelectedRating(rating)}
                  className="accent-indigo-500 cursor-pointer"
                />
                <span className="ml-2 flex items-center">
                  <span className="text-yellow-400">{"★".repeat(rating)}</span>
                  <span className="text-gray-300">{"★".repeat(5 - rating)}</span>
                  <span className="ml-1 text-sm text-gray-600">& up</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={onClear}
          className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}