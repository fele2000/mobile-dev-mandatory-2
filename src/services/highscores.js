// One document per user: highscores/{userId} -> { name, score }
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "./firebase";

// Only saves the best score
export async function saveScore(score) {
  const user = auth.currentUser;
  const ref = doc(db, "highscores", user.uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    await setDoc(ref, { name: user.displayName, score }); // Create
  } else if (score > snapshot.data().score) {
    await updateDoc(ref, { name: user.displayName, score }); // Update
  }
}

// Read the top 20
export async function getHighscores() {
  const q = query(collection(db, "highscores"), orderBy("score", "desc"), limit(20));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Delete
export async function deleteMyScore() {
  await deleteDoc(doc(db, "highscores", auth.currentUser.uid));
}

export function getMyUserId() {
  return auth.currentUser.uid;
}
