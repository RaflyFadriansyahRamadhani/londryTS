"use client"

import { useState } from "react"
import { searchLaundryByKode } from "@/src/models/laundry"
import { Laundry } from "@/src/types/Laundry"

export default function CekPesananPage() {
  const [kode, setKode] = useState("")
  const [loading, setLoading] = useState(false)
  const [hasil, setHasil] = useState<Laundry | null>(null)
  const [error, setError] = useState("")

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setHasil(null)

    try {
      const data = await searchLaundryByKode(kode.trim().toUpperCase())
      if (!data) {
        setError("Pesanan tidak ditemukan. Periksa kembali kode pesanan Anda.")
      } else {
        setHasil(data)
      }
    } catch (err) {
      console.error(err)
      setError("Terjadi kesalahan saat mencari pesanan.")
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Selesai":
        return "text-green-400 bg-green-400/20 border-green-400/30"
      case "Proses":
        return "text-yellow-400 bg-yellow-400/20 border-yellow-400/30"
      default:
        return "text-white/80 bg-white/10 border-white/20"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-900 flex items-center justify-center p-4">
      {/* Racing Stripes Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-20"></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-15"></div>
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-20"></div>
        
        {/* Red Bull Racing Pattern */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-10 w-32 h-32 bg-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full relative">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
            <div className="w-2 h-8 bg-yellow-400 rounded-lg"></div>
            <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">CEK STATUS PESANAN</h1>
          <p className="text-white/60 text-sm">Lacak progress laundry Anda dengan kode pesanan</p>
        </div>

        {/* Search Form */}
        <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 shadow-2xl mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="block text-white/80 text-sm font-semibold mb-3 tracking-wide">
                🏷️ KODE PESANAN
              </label>
              <input
                type="text"
                value={kode}
                onChange={(e) => setKode(e.target.value)}
                placeholder="MASUKKAN KODE: LND12345"
                className="w-full bg-gray-900/50 border border-gray-700 text-white placeholder-white/30 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-center font-mono text-lg tracking-wider font-bold"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-red-500/25 border border-red-400/20"
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span className="tracking-wide">MENCARI...</span>
                </div>
              ) : (
                <span className="tracking-wider">🚀 LACAK PESANAN</span>
              )}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-3 text-red-400">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {hasil && (
          <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500/20 to-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
                <svg className="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 tracking-wide">PESANAN DITEMUKAN</h2>
              <p className="text-white/60 text-sm tracking-wide">Detail status laundry Anda</p>
            </div>

            <div className="space-y-4">
              {/* Status Badge */}
              <div className="text-center">
                <span className={`inline-flex items-center px-6 py-3 rounded-full border-2 text-base font-bold tracking-wide ${getStatusColor(hasil.status)}`}>
                  {hasil.status === "Proses" ? "⚡ SEDANG DIPROSES" : "✅ SELESAI"}
                </span>
              </div>

              {/* Customer Info */}
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
                <h3 className="text-yellow-400 font-bold mb-3 tracking-wide flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  INFORMASI PELANGGAN
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Nama:</span>
                    <span className="text-white font-semibold text-right">{hasil.nama}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Kode Pesanan:</span>
                    <span className="text-yellow-400 font-mono font-bold tracking-wider">{hasil.kode_pesanan}</span>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
                <h3 className="text-yellow-400 font-bold mb-3 tracking-wide flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  DETAIL PESANAN
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Layanan:</span>
                    <span className="text-white font-semibold">{hasil.layanan}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Berat:</span>
                    <span className="text-white font-semibold">{hasil.berat} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Total Biaya:</span>
                    <span className="text-yellow-400 font-bold text-lg">Rp {hasil.harga.toLocaleString("id-ID")}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
                <h3 className="text-yellow-400 font-bold mb-3 tracking-wide flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  TIMELINE
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">Dibuat:</span>
                    <span className="text-white">{new Date(hasil.createdAt).toLocaleString("id-ID")}</span>
                  </div>
                  {hasil.finishAt && (
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Estimasi Selesai:</span>
                      <span className="text-white">{new Date(hasil.finishAt).toLocaleString("id-ID")}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Help Text */}
            <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-yellow-400/10 rounded-xl border border-red-500/20">
              <p className="text-white/80 text-sm text-center font-medium">
                Butuh bantuan? Hubungi kami di{" "}
                <span className="text-yellow-400 font-bold">0812-3456-7890</span>
              </p>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-6 text-center">
          <p className="text-white/40 text-xs tracking-wide">
            🏁 Kode pesanan dapat ditemukan di struk pembayaran Anda
          </p>
        </div>
      </div>
    </div>
  )
}