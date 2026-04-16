"use client";

import Link from "next/link";

export default function PlantCard({ plant }) {
  const imageUrl = plant.default_image?.regular_url || plant.imageUrl || null;
  const name = plant.common_name || plant.name || "Unknown Plant";
  const scientificName =
    plant.scientific_name?.[0] || plant.scientificName || "";
  const cycle = plant.cycle || "";
  const watering = plant.watering || "";
  const plantId = plant.id || plant.plantId;

  return (
    <Link href={`/plant/${plantId}`}>
      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md hover:border-green-400 transition-all cursor-pointer bg-white">
        <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400 text-sm">No image</span>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {name}
          </h3>
          {scientificName && (
            <p className="text-xs text-gray-500 italic truncate">
              {scientificName}
            </p>
          )}
          <div className="flex gap-2 mt-2">
            {cycle && (
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full border border-green-200">
                {cycle}
              </span>
            )}
            {watering && (
              <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                {watering}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
