'use client'

import { useEffect, useState } from "react"
import { listenToLaundry, updateLaundryStatus, deleteLaundry } from "@/src/models/laundry"
import { Laundry } from "@/src/types/Laundry"

export default function AdminDashboard() {
  const [laundryData, setLaundryData] = useState<Laundry[]>([])
  const [showModal, setShowModal] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = listenToLaundry((data) => setLaundryData(data))
    return () => unsubscribe()
  }, [])

  const handleStatusChange = async (id: string, status: Laundry["status"]) => {
    const newStatus = status === "Proses" ? "Selesai" : "Proses"
    await updateLaundryStatus(id, newStatus)
  }

  const confirmDelete = (id: string) => {
    setSelectedId(id)
    setShowModal(true)
  }

  const handleDelete = async () => {
    if (!selectedId) return
    await deleteLaundry(selectedId)
    setShowModal(false)
    setSelectedId(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-1 mb-4">
          <div className="w-1.5 h-6 bg-red-500 rounded-full"></div>
          <div className="w-1.5 h-6 bg-yellow-400 rounded-full"></div>
          <div className="w-1.5 h-6 bg-red-500 rounded-full"></div>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard Laundry</h1>
        <p className="text-white/60 text-sm">Monitor dan kelola semua pesanan</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Pesanan</p>
              <p className="text-2xl font-bold text-white">{laundryData.length}</p>
            </div>
            <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
              <span className="text-red-400">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Dalam Proses</p>
              <p className="text-2xl font-bold text-yellow-400">
                {laundryData.filter(item => item.status === "Proses").length}
              </p>
            </div>
            <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
              <span className="text-yellow-400">⏳</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Selesai</p>
              <p className="text-2xl font-bold text-green-400">
                {laundryData.filter(item => item.status === "Selesai").length}
              </p>
            </div>
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
              <span className="text-green-400">✅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Nama</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Kode</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Layanan</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Berat</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Harga</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Status</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Dibuat</th>
                <th className="p-3 text-left text-white/80 font-semibold text-sm">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {laundryData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center p-6 text-white/60">
                    Tidak ada data laundry
                  </td>
                </tr>
              ) : (
                laundryData.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="p-3 text-white font-medium">{item.nama}</td>
                    <td className="p-3 text-white/80 font-mono text-sm">{item.kode_pesanan}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.layanan === "Express" 
                          ? "bg-yellow-400/20 text-yellow-400" 
                          : item.layanan === "Same Day"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-white/10 text-white/80"
                      }`}>
                        {item.layanan}
                      </span>
                    </td>
                    <td className="p-3 text-white/80">{item.berat} kg</td>
                    <td className="p-3 text-yellow-400 font-semibold">Rp {item.harga.toLocaleString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.status === "Proses" 
                          ? "bg-yellow-400/20 text-yellow-400" 
                          : "bg-green-500/20 text-green-400"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 text-white/60 text-sm">
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString('id-ID') : "-"}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStatusChange(item.id, item.status)}
                          className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                            item.status === "Proses" 
                              ? "bg-green-600 hover:bg-green-500 text-white" 
                              : "bg-yellow-600 hover:bg-yellow-500 text-white"
                          }`}
                        >
                          {item.status === "Proses" ? "Selesai" : "Proses"}
                        </button>
                        <button
                          onClick={() => confirmDelete(item.id)}
                          className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-sm font-medium"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Konfirmasi Hapus */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Hapus Data?</h3>
              <p className="text-gray-600 mb-6">Data yang dihapus tidak dapat dikembalikan</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}