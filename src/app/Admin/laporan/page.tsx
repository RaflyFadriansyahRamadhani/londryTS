"use client"

import { useEffect, useState } from "react"
import { getLaundryReports } from "@/src/models/report"
import { Laundry } from "@/src/types/Laundry"
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, Legend, ResponsiveContainer } from "recharts"
import * as XLSX from "xlsx"

export default function LaporanAdminPage() {
  const [data, setData] = useState<Laundry[]>([])
  const [month, setMonth] = useState<number | "">("")
  const [year, setYear] = useState<number>(new Date().getFullYear())
  const [chartYear, setChartYear] = useState<number>(new Date().getFullYear())
  const [loading, setLoading] = useState(false)

  // Generate tahun dari 2020 sampai tahun sekarang
  const years = Array.from({ length: new Date().getFullYear() - 2019 }, (_, i) => 2020 + i)

  useEffect(() => {
    fetchData()
  }, [month, year])

  async function fetchData() {
    setLoading(true)
    const reports = await getLaundryReports(year, month === "" ? undefined : Number(month))
    setData(reports)
    setLoading(false)
  }

  const totalPendapatan = data.reduce((sum, d) => sum + d.harga, 0)
  const totalPesanan = data.length
  const perLayanan = {
    Normal: data.filter(d => d.layanan === "Normal").length,
    Express: data.filter(d => d.layanan === "Express").length,
    SameDay: data.filter(d => d.layanan === "Same Day").length
  }

  // Data untuk chart berdasarkan chartYear yang dipilih
  const perBulan = Array.from({ length: 12 }, (_, i) => {
    const bulan = i + 1
    const filtered = data.filter(d => {
      const date = new Date(d.createdAt)
      return date.getFullYear() === chartYear && date.getMonth() + 1 === bulan
    })
    return {
      name: new Date(chartYear, i).toLocaleString("id-ID", { month: "short" }),
      Normal: filtered.filter(f => f.layanan === "Normal").length,
      Express: filtered.filter(f => f.layanan === "Express").length,
      SameDay: filtered.filter(f => f.layanan === "Same Day").length,
      Pendapatan: filtered.reduce((sum, f) => sum + f.harga, 0)
    }
  })

  const layananPopuler = Object.entries(perLayanan).sort((a, b) => b[1] - a[1])[0]?.[0] || "-"
  const rataRataBerat = data.length ? (data.reduce((sum, d) => sum + d.berat, 0) / data.length).toFixed(2) : "0"
  const rataRataPendapatan = data.length ? (totalPendapatan / data.length).toFixed(0) : "0"

  function handleDownloadExcel() {
    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Laporan")
    XLSX.writeFile(wb, `Laporan_Laundry_${year}${month || "All"}.xlsx`)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
          <div className="w-2 h-8 bg-yellow-400 rounded-lg"></div>
          <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">LAPORAN & ANALITIK</h1>
        <p className="text-white/60 text-sm tracking-wide">Analisis data dan performa bisnis laundry</p>
      </div>

      {/* Filter Section */}
      <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4">
            <div>
              <label className="block text-white/80 text-sm font-semibold mb-2 tracking-wide">BULAN</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value ? Number(e.target.value) : "")}
                className="bg-gray-900/50 border border-gray-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              >
                <option value="" className="bg-gray-900">SEMUA BULAN</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1} className="bg-gray-900">
                    {new Date(2024, i).toLocaleString("id-ID", { month: "long" }).toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-semibold mb-2 tracking-wide">TAHUN DATA</label>
              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="bg-gray-900/50 border border-gray-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
              >
                {years.map((y) => (
                  <option key={y} value={y} className="bg-gray-900">
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleDownloadExcel}
            className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] border border-green-400/20"
          >
            📊 DOWNLOAD EXCEL
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm tracking-wide">TOTAL PESANAN</p>
              <h2 className="text-3xl font-bold text-white mt-2">{totalPesanan}</h2>
            </div>
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <span className="text-red-400 text-xl">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm tracking-wide">TOTAL PENDAPATAN</p>
              <h2 className="text-3xl font-bold text-yellow-400 mt-2">Rp {totalPendapatan.toLocaleString("id-ID")}</h2>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <span className="text-yellow-400 text-xl">💰</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm tracking-wide">LAYANAN POPULER</p>
              <h2 className="text-3xl font-bold text-white mt-2">{layananPopuler}</h2>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <span className="text-blue-400 text-xl">🔥</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm tracking-wide">RATA-RATA BERAT</p>
              <h2 className="text-3xl font-bold text-white mt-2">{rataRataBerat} kg</h2>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <span className="text-green-400 text-xl">⚖️</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Filter Section */}
      <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <h3 className="text-white font-bold text-lg mb-2 tracking-wide">FILTER GRAFIK</h3>
            <p className="text-white/60 text-sm">Pilih tahun untuk menampilkan data grafik</p>
          </div>
          <div>
            <label className="block text-white/80 text-sm font-semibold mb-2 tracking-wide">TAHUN GRAFIK</label>
            <select
              value={chartYear}
              onChange={(e) => setChartYear(Number(e.target.value))}
              className="bg-gray-900/50 border border-gray-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
            >
              {years.map((y) => (
                <option key={y} value={y} className="bg-gray-900">
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grafik Perbandingan Layanan */}
        <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-lg tracking-wide flex items-center">
              <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              PERBANDINGAN PESANAN PER LAYANAN ({chartYear})
            </h3>
            <div className="text-white/60 text-sm">
              Tahun: {chartYear}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={perBulan}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Legend />
              <Bar dataKey="Normal" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Express" fill="#facc15" radius={[4, 4, 0, 0]} />
              <Bar dataKey="SameDay" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Grafik Pendapatan */}
        <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-lg tracking-wide flex items-center">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
              TREND PENDAPATAN BULANAN ({chartYear})
            </h3>
            <div className="text-white/60 text-sm">
              Tahun: {chartYear}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={perBulan}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="Pendapatan" 
                stroke="#4ade80" 
                strokeWidth={3}
                dot={{ fill: '#4ade80', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: '#22c55e' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabel Data */}
      <div className="bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-lg tracking-wide flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            DETAIL PESANAN ({year})
          </h3>
          <div className="text-white/60 text-sm">
            Menampilkan {data.length} pesanan • Tahun: {year}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">KODE</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">NAMA</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">LAYANAN</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">BERAT</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">HARGA</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">STATUS</th>
                <th className="p-4 text-left text-white/80 font-semibold tracking-wide text-sm">TANGGAL</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-white/60 tracking-wide">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>MEMUAT DATA...</span>
                    </div>
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-white/60 tracking-wide">
                    📭 TIDAK ADA DATA UNTUK DITAMPILKAN
                  </td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors">
                    <td className="p-4 text-white font-mono text-sm">{item.kode_pesanan}</td>
                    <td className="p-4 text-white font-medium">{item.nama}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                        item.layanan === "Express" 
                          ? "bg-yellow-400/20 text-yellow-400 border border-yellow-400/30" 
                          : item.layanan === "Same Day"
                          ? "bg-red-500/20 text-red-400 border border-red-500/30"
                          : "bg-white/10 text-white/80 border border-white/20"
                      }`}>
                        {item.layanan}
                      </span>
                    </td>
                    <td className="p-4 text-white/80">{item.berat} kg</td>
                    <td className="p-4 text-yellow-400 font-semibold">Rp {item.harga.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                        item.status === "Proses" 
                          ? "bg-yellow-400/20 text-yellow-400 border border-yellow-400/30" 
                          : "bg-green-500/20 text-green-400 border border-green-500/30"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-white/60 text-sm">
                      {new Date(item.createdAt).toLocaleDateString("id-ID")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}