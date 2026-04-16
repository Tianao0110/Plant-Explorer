"use client";

import { useState, useEffect } from "react";
import { useUserAuth } from "../contexts/AuthContext";
import ProtectedRoute from "../components/ProtectedRoute";
import PlantCard from "../components/PlantCard";
import { getSavedPlants } from "../services/plant-collection-service";

function CollectionContent() {
  const { user } = useUserAuth();
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getSavedPlants(user.uid)
        .then((data) => setPlants(data))
        .catch((err) => console.error("Error loading collection:", err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Collection</h1>

      {loading ? (
        <p className="text-gray-400">Loading your plants...</p>
      ) : plants.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {plants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-gray-300 rounded-lg">
          <p className="text-gray-500 mb-2">No plants saved yet.</p>
          <p className="text-sm text-gray-400">
            Search for plants and save them to your collection.
          </p>
        </div>
      )}
    </div>
  );
}

export default function CollectionPage() {
  return (
    <ProtectedRoute>
      <CollectionContent />
    </ProtectedRoute>
  );
}
