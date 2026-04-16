"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SearchBar from "../components/SearchBar";
import PlantCard from "../components/PlantCard";
import FilterBar from "../components/FilterBar";

const API_KEY = process.env.NEXT_PUBLIC_PERENUAL_API_KEY;

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    if (!query) return;

    const fetchPlants = async () => {
      setLoading(true);
      try {
        let url = `https://perenual.com/api/species-list?key=${API_KEY}&q=${encodeURIComponent(query)}`;
        if (filter === "indoor") url += "&indoor=1";
        if (filter === "edible") url += "&edible=1";
        if (filter === "poisonous") url += "&poisonous=1";

        const response = await fetch(url);
        const data = await response.json();
        setPlants(data.data || []);
      } catch (error) {
        console.error("Error searching plants:", error);
        setPlants([]);
      }
      setLoading(false);
    };

    fetchPlants();
  }, [query, filter]);

  return (
    <div>
      <div className="mb-6">
        <SearchBar />
      </div>

      <FilterBar activeFilter={filter} onFilterChange={setFilter} />

      <div className="mt-4">
        {query && (
          <p className="text-sm text-gray-500 mb-4">
            Results for &quot;{query}&quot;
            {plants.length > 0 && ` — ${plants.length} plants found`}
          </p>
        )}

        {loading ? (
          <p className="text-gray-400">Searching...</p>
        ) : plants.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        ) : (
          query && <p className="text-gray-500">No plants found.</p>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={<p className="text-gray-400">Loading search...</p>}
    >
      <SearchResults />
    </Suspense>
  );
}
