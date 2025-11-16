'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const menu = [
    { name: "Dashboard", path: "/Admin/dasboard" },
    { name: "Create Pesanan", path: "/Admin/create" },
    { name: "Create Cashier", path: "/Admin/register" },
    { name: "Report", path: "/Admin/laporan" },
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-900">
      {/* Racing Stripes Background - Fixed untuk mengikuti scroll */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-20"></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-15"></div>
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-20"></div>
        
        {/* Red Bull Racing Pattern */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-10 w-32 h-32 bg-yellow-400/5 rounded-full blur-3xl"></div>
      </div>

      {/* Sidebar dengan desain Red Bull Racing */}
      <aside className="w-64 bg-black/40 backdrop-blur-2xl border-r border-gray-800 shadow-2xl p-6 relative z-10">
        {/* Header Sidebar */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
            <div className="w-2 h-8 bg-yellow-400 rounded-lg"></div>
            <div className="w-2 h-8 bg-red-500 rounded-lg"></div>
          </div>
          <h2 className="text-xl font-bold text-white mb-1 tracking-tight">ADMIN PANEL</h2>
          <p className="text-white/50 text-xs tracking-wide">CONTROL CENTER</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-2">
          {menu.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`p-4 rounded-xl font-semibold transition-all duration-200 border ${
                pathname === item.path 
                  ? "bg-gradient-to-r from-red-600 to-red-500 text-white border-red-400/30 shadow-lg shadow-red-500/20" 
                  : "bg-gray-900/50 text-white/80 border-gray-700 hover:bg-gray-800/50 hover:text-white hover:border-gray-600"
              }`}
            >
              <div className="flex items-center">
                <div className={`w-1 h-4 rounded-full mr-3 ${
                  pathname === item.path ? "bg-yellow-400" : "bg-white/30"
                }`}></div>
                <span className="tracking-wide">{item.name}</span>
              </div>
            </Link>
          ))}
        </nav>

        {/* Footer Sidebar */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="border-t border-gray-700 pt-4">
            <p className="text-white/40 text-xs text-center tracking-wide">
              LAUNDRY JANJIW v1.0
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 relative">
        {/* Background decorative elements */}
        <div className="fixed top-0 right-0 w-96 h-96 bg-red-500/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>
        <div className="fixed bottom-0 left-0 w-96 h-96 bg-yellow-400/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10"></div>
        
        {/* Content Container - Hapus min-height yang fixed */}
        <div className="relative bg-black/40 backdrop-blur-lg border border-gray-800 rounded-2xl shadow-2xl p-8">
          {children}
        </div>
      </main>
    </div>
  )
}