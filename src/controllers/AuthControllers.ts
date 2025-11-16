// src/controllers/AuthController.ts
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User, IUser } from '@/models/User';

export class AuthController {
  // REGISTER
  static async register(userData: {
    email: string;
    password: string;
    name: string;
    phone: string;
    address: string;
    username: string;
    role: 'admin' | 'cashier';
  }) {
    try {
      // Validasi
      if (!userData.email || !userData.password) {
        throw new Error('Email dan password harus diisi');
      }
      if (userData.password.length < 6) {
        throw new Error('Password minimal 6 karakter');
      }

      // Cek username sudah ada
      const existingUser = await User.findByUsername(userData.username);
      if (existingUser) {
        throw new Error('Username sudah digunakan');
      }

      // Buat user di Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );

      const user = userCredential.user;

      // Simpan data user ke Firestore
      const userDoc: Omit<IUser, 'id'> = {
        uid: user.uid,
        email: userData.email,
        name: userData.name,
        phone: userData.phone,
        address: userData.address,
        username: userData.username,
        role: userData.role,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', user.uid), userDoc);

      return {
        uid: user.uid,
        ...userDoc
      };
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  // LOGIN
  static async login(email: string, password: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get user data from Firestore
      const userDoc = await User.findByEmail(email);
      if (!userDoc) {
        throw new Error('Data user tidak ditemukan');
      }

      return userDoc;
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  // LOGOUT
  static async logout() {
    try {
      await signOut(auth);
      return true;
    } catch (error: any) {
      throw new Error('Gagal logout');
    }
  }

  // ERROR HANDLER
  private static getErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'Email sudah digunakan';
      case 'auth/invalid-email':
        return 'Format email tidak valid';
      case 'auth/weak-password':
        return 'Password terlalu lemah';
      case 'auth/user-not-found':
        return 'Email tidak ditemukan';
      case 'auth/wrong-password':
        return 'Password salah';
      case 'auth/too-many-requests':
        return 'Terlalu banyak percobaan, coba lagi nanti';
      default:
        return 'Terjadi kesalahan, coba lagi';
    }
  }
}