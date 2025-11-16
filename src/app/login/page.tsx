'use client'

import { useState } from "react"
import { loginUser } from "@/src/models/user"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    try {
      const user = await loginUser(email, password)

      alert(`Selamat datang, ${user.name} (${user.role})`)

      // Redirect berdasarkan role
      if (user.role === "admin") {
        window.location.href = "/Admin/dasboard"
      } else if (user.role === "cashier") {
        window.location.href = "/Cashier"
      }
    } catch (err: any) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-950 relative overflow-hidden">
      {/* Background dengan aksen mewah seperti Red Bull Racing */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-black to-indigo-950"></div>
      
      {/* Efek garis-garis racing */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
      </div>

      {/* Container utama dengan glass effect premium */}
      <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-10 w-full max-w-md mx-4">
        
        {/* Header dengan logo style racing */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-3 h-8 bg-red-500 rounded-l-lg"></div>
            <div className="w-3 h-8 bg-yellow-400 mx-1"></div>
            <div className="w-3 h-8 bg-red-500 rounded-r-lg"></div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">ACCESS SYSTEM</h1>
          <p className="text-white/60 text-sm font-light tracking-wide">SIGN IN TO YOUR ACCOUNT</p>
        </div>

        {/* Form fields */}
        <div className="space-y-6">
          <div className="relative">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/30 transition-all font-medium"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/3 border border-white/15 text-white placeholder-white/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/30 transition-all font-medium"
            />
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-red-500/25 border border-red-400/20"
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="tracking-wide">AUTHENTICATING...</span>
              </div>
            ) : (
              <span className="tracking-wider">SIGN IN</span>
            )}
          </button>
        </div>

        {/* Footer link */}
        <div className="mt-8 text-center">
          <p className="text-white/50 text-sm font-light tracking-wide">
            DON'T HAVE AN ACCOUNT?{" "}
            <a 
              href="/register" 
              className="text-red-400 hover:text-red-300 font-semibold transition-colors duration-200 tracking-wide"
            >
              REGISTER HERE
            </a>
          </p>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
    </div>
  )
}