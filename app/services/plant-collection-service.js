import { db } from "../utils/firebase";
import {
  collection,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  doc,
  query,
} from "firebase/firestore";

// Get user's saved plants
export const getSavedPlants = async (userId) => {
  const plants = [];
  const plantsRef = collection(db, "users", userId, "plants");
  const q = query(plantsRef);
  const querySnapshot = await getDocs(q);

  querySnapshot.forEach((docSnap) => {
    plants.push({ id: docSnap.id, ...docSnap.data() });
  });

  return plants;
};

// Save a plant to user's collection
export const savePlant = async (userId, plant) => {
  const plantRef = doc(db, "users", userId, "plants", String(plant.id));
  await setDoc(plantRef, {
    plantId: plant.id,
    name: plant.common_name,
    scientificName: plant.scientific_name?.[0] || "",
    imageUrl: plant.default_image?.regular_url || "",
    cycle: plant.cycle || "",
    watering: plant.watering || "",
    sunlight: plant.sunlight?.[0] || "",
    savedAt: new Date().toISOString(),
  });
};

// Remove a plant from user's collection
export const removePlant = async (userId, plantId) => {
  const plantRef = doc(db, "users", userId, "plants", String(plantId));
  await deleteDoc(plantRef);
};

// Check if a plant is saved
export const isPlantSaved = async (userId, plantId) => {
  const plantRef = doc(db, "users", userId, "plants", String(plantId));
  const docSnap = await getDoc(plantRef);
  return docSnap.exists();
};
