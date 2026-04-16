"use client";

import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import PlantCard from "./components/PlantCard";

const API_KEY = process.env.NEXT_PUBLIC_PERENUAL_API_KEY;

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch(
          `https://perenual.com/api/species-list?page=1&key=${API_KEY}&indoor=1`
        );
        const data = await response.json();
        setFeatured(data.data?.slice(0, 8) || []);
      } catch (error) {
        console.error("Error fetching featured plants:", error);
      }
      setLoading(false);
    };

    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Plant Explorer
        </h1>
        <p className="text-gray-500 mb-6">
          Search for plants and learn how to care for them.
        </p>
        <SearchBar />
      </div>

      <div className="w-full">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Popular Indoor Plants
        </h2>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
