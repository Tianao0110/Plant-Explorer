"use client";

const FILTERS = [
  { label: "All", value: "" },
  { label: "Indoor", value: "indoor" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Edible", value: "edible" },
  { label: "Poisonous", value: "poisonous" },
];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
            activeFilter === filter.value
              ? "bg-green-600 text-white border-green-600"
              : "bg-white text-gray-600 border-gray-300 hover:border-green-400"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
