import { db } from "../firebase/config";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

// Save user profile to Firestore
export const saveProfile = async (uid, { name, village, phone }) => {
  try {
    await setDoc(doc(db, "users", uid), {
      name,
      village,
      phone,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to save profile. Please try again." };
  }
};

// Fetch user profile from Firestore
export const getUserProfile = async (uid) => {
  try {
    const docSnap = await getDoc(doc(db, "users", uid));
    if (docSnap.exists()) {
      return { exists: true, data: docSnap.data() };
    }
    return { exists: false };
  } catch (error) {
    return { exists: false, error: "Failed to fetch profile." };
  }
};
