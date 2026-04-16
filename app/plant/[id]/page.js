"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import SaveButton from "../../components/SaveButton";

const API_KEY = process.env.NEXT_PUBLIC_PERENUAL_API_KEY;

export default function PlantDetailPage({ params }) {
  const { id } = use(params);
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlant = async () => {
      try {
        const response = await fetch(
          `https://perenual.com/api/species/details/${id}?key=${API_KEY}`
        );
        if (!response.ok) throw new Error("Plant not found");
        const data = await response.json();
        setPlant(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };

    fetchPlant();
  }, [id]);

  if (loading) {
    return <p className="text-gray-400">Loading plant details...</p>;
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 mb-4">{error}</p>
        <Link href="/" className="text-green-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  if (!plant) return null;

  const imageUrl = plant.default_image?.regular_url || null;

  return (
    <div>
      <Link
        href="/"
        className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block"
      >
        ← Back
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-72 flex-shrink-0">
          <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={plant.common_name}
                className="w-full h-64 object-cover"
              />
            ) : (
              <div className="w-full h-64 flex items-center justify-center text-gray-400">
                No image
              </div>
            )}
          </div>
          <div className="mt-3">
            <SaveButton plant={plant} />
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {plant.common_name}
          </h1>
          {plant.scientific_name?.[0] && (
            <p className="text-sm text-gray-500 italic mb-4">
              {plant.scientific_name[0]}
            </p>
          )}

          {plant.description && (
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              {plant.description}
            </p>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {plant.watering && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-500">Watering</p>
                <p className="font-medium text-blue-800 text-sm">
                  {plant.watering}
                </p>
              </div>
            )}
            {plant.sunlight?.[0] && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs text-yellow-600">Sunlight</p>
                <p className="font-medium text-yellow-800 text-sm">
                  {plant.sunlight[0]}
                </p>
              </div>
            )}
            {plant.cycle && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-xs text-green-500">Cycle</p>
                <p className="font-medium text-green-800 text-sm">
                  {plant.cycle}
                </p>
              </div>
            )}
            {plant.growth_rate && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <p className="text-xs text-purple-500">Growth Rate</p>
                <p className="font-medium text-purple-800 text-sm">
                  {plant.growth_rate}
                </p>
              </div>
            )}
            {plant.maintenance && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="text-xs text-orange-500">Maintenance</p>
                <p className="font-medium text-orange-800 text-sm">
                  {plant.maintenance}
                </p>
              </div>
            )}
            {plant.care_level && (
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                <p className="text-xs text-teal-500">Care Level</p>
                <p className="font-medium text-teal-800 text-sm">
                  {plant.care_level}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
