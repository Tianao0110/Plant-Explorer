"use client";

import { useState, useEffect } from "react";
import { useUserAuth } from "../contexts/AuthContext";
import {
  savePlant,
  removePlant,
  isPlantSaved,
} from "../services/plant-collection-service";

export default function SaveButton({ plant }) {
  const { user } = useUserAuth();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && plant?.id) {
      isPlantSaved(user.uid, plant.id).then((result) => setSaved(result));
    }
  }, [user, plant]);

  const handleToggle = async () => {
    if (!user) {
      alert("Please log in to save plants.");
      return;
    }

    setLoading(true);
    try {
      if (saved) {
        await removePlant(user.uid, plant.id);
        setSaved(false);
      } else {
        await savePlant(user.uid, plant);
        setSaved(true);
      }
    } catch (error) {
      console.error("Error toggling save:", error);
      alert("Failed to save. Check your Firestore rules.");
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
        saved
          ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
          : "bg-green-600 text-white hover:bg-green-700"
      } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {loading ? "..." : saved ? "Unsave" : "Save to Collection"}
    </button>
  );
}
