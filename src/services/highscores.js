// Highscores in Firestore. Each user has one document (id = user id) with their best score.
//   highscores/{userId}  ->  { name, score }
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

// Create the user's highscore, or update it if the new score is better.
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

// Read the top 20 scores, best first.
export async function getHighscores() {
  const q = query(collection(db, "highscores"), orderBy("score", "desc"), limit(20));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Delete the logged-in user's own highscore.
export async function deleteMyScore() {
  await deleteDoc(doc(db, "highscores", auth.currentUser.uid));
}

// The logged-in user's id, so a screen can see which row is theirs.
export function getMyUserId() {
  return auth.currentUser.uid;
}
