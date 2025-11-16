// src/types/user.ts
export interface User {
  uid: string;               // ID unik dari Firebase Auth
  email: string;             // Email login
  name: string;              // Nama lengkap
  phone: string;             // Nomor telepon
  address: string;           // Alamat lengkap
  username: string;          // Username custom
  role: 'admin' | 'cashier'; // Hanya dua role yang diperbolehkan
  createdAt?: string;
  updatedAt?: string;
}

export type UserRole = 'admin' | 'cashier';