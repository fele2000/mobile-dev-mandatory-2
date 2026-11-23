// Login, logout and account creation with Firebase Auth (email and password).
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
  // Save the name on the user, so we can show it in the highscore list.
  await updateProfile(result.user, { displayName: name });
}

export async function login(email, password) {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  await signOut(auth);
}

// Calls "callback" with the user (or null) every time someone logs in or out.
// Returns a function that stops listening.
export function onUserChanged(callback) {
  return onAuthStateChanged(auth, callback);
}
