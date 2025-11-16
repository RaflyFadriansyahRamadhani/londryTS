import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  getAuth,
  UserCredential,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/src/lib/firebase/firebase";
import { User } from "@/src/types/user";

const auth = getAuth();

/**
 * Registrasi akun baru untuk admin atau cashier
 */
export async function registerUser(
  data: Omit<User, "uid" | "createdAt" | "updatedAt"> & { password: string }
): Promise<string> {
  // Buat akun di Firebase Authentication menggunakan email & password
  const userCredential: UserCredential = await createUserWithEmailAndPassword(
    auth,
    data.email,
    data.password
  );

  const uid = userCredential.user.uid;

  // Simpan data tambahan ke Firestore (tanpa menyimpan password)
  await setDoc(doc(db, "users", uid), {
    uid,
    email: data.email,
    name: data.name,
    phone: data.phone,
    address: data.address,
    username: data.username,
    role: data.role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return uid;
}

/**
 * Login user dan ambil role-nya
 */
export async function loginUser(email: string, password: string): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;

  const docRef = doc(db, "users", uid);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    throw new Error("Data pengguna tidak ditemukan.");
  }

  return snapshot.data() as User;
}

/** Logout */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}
