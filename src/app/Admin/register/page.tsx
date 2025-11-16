'use client'

import { useState } from "react"
import { registerUser } from "@/src/models/user"

export default function CreateCashierPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!email || !password) {
      alert("Email dan password wajib diisi.")
      return
    }

    setLoading(true)
    try {
      await registerUser({
        email,
        username,
        password,
        name,
        phone,
        address,
        role: "cashier",
      })
      alert("Cashier berhasil dibuat.")
      // Reset form
      setEmail("")
      setPassword("")
      setName("")
      setPhone("")
      setAddress("")
      setUsername("")
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center mb-3">
          <div className="w-2 h-6 bg-red-500 rounded-l-lg"></div>
          <div className="w-2 h-6 bg-yellow-400 mx-1"></div>
          <div className="w-2 h-6 bg-red-500 rounded-r-lg"></div>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2 tracking-wide">BUAT AKUN CASHIER</h1>
        <p className="text-white/60 text-sm tracking-wide">TAMBAH KASIR BARU KE SISTEM</p>
      </div>

      {/* Form */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-8">
        <div className="space-y-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Nama Lengkap"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/30 transition-all font-medium"
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          </div>

          <div className="relative">
            <input 
              type="text" 
              placeholder="Username"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/30 transition-all font-medium"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </div>

          <div className="relative">
            <input 
              type="email" 
              placeholder="Email"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/30 transition-all font-medium"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>

          <div className="relative">
            <input 
              type="password" 
              placeholder="Password"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/30 transition-all font-medium"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <div className="relative">
            <input 
              type="text" 
              placeholder="No Telepon"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/30 transition-all font-medium"
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
            />
          </div>

          <div className="relative">
            <input 
              type="text" 
              placeholder="Alamat"
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/30 transition-all font-medium"
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
            />
          </div>

          {/* Role Indicator */}
          <div className="bg-yellow-400/10 border border-yellow-400/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 font-semibold text-sm tracking-wide">ROLE</p>
                <p className="text-white font-bold">CASHIER</p>
              </div>
              <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <span className="text-yellow-400 text-lg">💼</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-red-500/25 border border-red-400/20"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="tracking-wide">MEMBUAT AKUN...</span>
              </div>
            ) : (
              <span className="tracking-wider">BUAT AKUN CASHIER</span>
            )}
          </button>
        </div>

        {/* Info */}
        <div className="mt-6 p-3 bg-white/5 border border-white/10 rounded-lg">
          <p className="text-white/50 text-xs text-center tracking-wide">
            Cashier akan dapat login menggunakan email dan password yang dibuat
          </p>
        </div>
      </div>
    </div>
  )
}