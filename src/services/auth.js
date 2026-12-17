// Firebase Auth with email and password
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";

export async function register(name, email, password) {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  // The name is shown in the highscore list
  await updateProfile(result.user, { displayName: name });
}

export async function login(email, password) {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  await signOut(auth);
}

// Runs the callback on every login and logout
export function onUserChanged(callback) {
  return onAuthStateChanged(auth, callback);
}
