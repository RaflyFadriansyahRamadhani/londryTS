"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createLaundryOrder, updateLaundryPaymentStatus } from "@/src/models/laundry"
import { Laundry } from "@/src/types/Laundry"
import jsPDF from "jspdf"
import Image from "next/image"

export default function CreatePesananPage() {
const router = useRouter()
const [form, setForm] = useState<Omit<Laundry, "id" | "kode_pesanan" | "harga" | "status" | "createdAt" | "finishAt">>({
  nama: "",
  alamat: "",
  no_hp: "",
  layanan: "Normal",
  berat: "" as unknown as number,
  metode_pembayaran: "QRIS",         // default misalnya QRIS
  status_pembayaran: "Belum Dibayar",  // default sebelum dibayar
})

  const [metode, setMetode] = useState<"Tunai" | "QRIS">("Tunai")
  const [loading, setLoading] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [hasDownloaded, setHasDownloaded] = useState(false)

  const hargaPerKg = {
    Normal: 5000,
    Express: 10000,
    "Same Day": 20000,
  }

  const totalHarga = Number(form.berat) * hargaPerKg[form.layanan]

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    if (!form.berat || isNaN(Number(form.berat)) || Number(form.berat) <= 0) {
      alert("Masukkan berat yang valid (minimal 0.01 kg)")
      setLoading(false)
      return
    }

    try {
      // Jika metode QRIS, tunggu pembayaran dulu
      if (metode === "QRIS") {
        setShowQR(true)
      } else {
        // Jika Tunai, langsung simpan
        await createLaundryOrder(form)
        setShowModal(true)
      }
    } catch (err) {
      alert("Terjadi kesalahan saat membuat pesanan")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

async function handleSudahBayar() {
  try {
    setLoading(true)
    // Buat data pesanan di database setelah pembayaran
    const docRef = await createLaundryOrder({
      ...form,
      status_pembayaran: "Sukses",
    })

    setShowQR(false)
    setShowModal(true)
  } catch (err) {
    alert("Gagal menyimpan pesanan setelah pembayaran")
    console.error(err)
  } finally {
    setLoading(false)
  }
}


  function handleDownload() {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: [100, 150],
    })

    doc.setFont("courier", "normal")
    doc.setFontSize(10)

    doc.text("=== STRUK PEMBAYARAN LAUNDRY ===", 4, 10)
    doc.text(`Nama     : ${form.nama}`, 4, 20)
    doc.text(`Alamat   : ${form.alamat}`, 4, 26)
    doc.text(`No. HP   : ${form.no_hp}`, 4, 32)
    doc.text(`Layanan  : ${form.layanan}`, 4, 38)
    doc.text(`Berat    : ${form.berat} kg`, 4, 44)
    doc.text(`Total    : Rp${totalHarga.toLocaleString()}`, 4, 50)
    doc.text("------------------------------------", 4, 58)
    doc.text("Terima kasih telah menggunakan layanan kami!", 4, 64)
    
    doc.save(`Struk-${form.nama}.pdf`)

    setHasDownloaded(true)
    setTimeout(() => router.push("/Admin/dasboard"), 2000)
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-white mb-4 text-center">Buat Pesanan</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Nama Pelanggan"
          value={form.nama}
          onChange={(e) => setForm({ ...form, nama: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
          required
        />

        <input
          type="text"
          placeholder="Alamat"
          value={form.alamat}
          onChange={(e) => setForm({ ...form, alamat: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
          required
        />

        <input
          type="text"
          placeholder="Nomor HP"
          value={form.no_hp}
          onChange={(e) => setForm({ ...form, no_hp: e.target.value })}
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
          required
        />

        <select
          value={form.layanan}
          onChange={(e) => setForm({ ...form, layanan: e.target.value as any })}
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
        >
          <option value="Normal" className="bg-indigo-950">Normal (Rp5.000/kg)</option>
          <option value="Express" className="bg-indigo-950">Express (Rp10.000/kg)</option>
          <option value="Same Day" className="bg-indigo-950">Same Day (Rp20.000/kg)</option>
        </select>

        <input
          type="number"
          placeholder="Berat (kg)"
          value={form.berat || ""}
          min={0.01}
          step={0.01}
          onChange={(e) =>
            setForm({ ...form, berat: parseFloat(e.target.value) || ("" as unknown as number) })
          }
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
          required
        />

        <select
          value={metode}
          onChange={(e) => setMetode(e.target.value as "Tunai" | "QRIS")}
          className="w-full bg-white/5 border border-white/10 text-white p-3 rounded-lg"
        >
          <option value="Tunai">Tunai</option>
          <option value="QRIS">QRIS</option>
        </select>

        <div className="flex justify-between items-center text-white">
          <span>Total:</span>
          <span className="text-yellow-400 text-xl font-bold">
            Rp {totalHarga.toLocaleString("id-ID")}
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-lg"
        >
          {loading ? "Memproses..." : "Buat Pesanan"}
        </button>
      </form>

      {/* Modal QR */}
      {showQR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm text-center">
            <h2 className="text-xl font-bold mb-2">Pembayaran QRIS</h2>
            <p className="text-gray-600 mb-4">Scan QR di bawah untuk membayar Rp {totalHarga.toLocaleString()}</p>

            <Image src="/QR-Toko.jpg" alt="QRIS" width={200} height={200} className="mx-auto mb-4" />

            <button
              type="submit"
              onClick={handleSudahBayar}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg"
            >
              Sudah Membayar
            </button>
            
          </div>
        </div>
      )}

      {/* Modal sukses (struk) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm text-center">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Pesanan Berhasil!</h2>
            <p className="text-gray-600 mb-6">Silakan download struk pembayaran</p>

            <button
              onClick={handleDownload}
              className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-lg"
            >
              Download Struk
            </button>

            {hasDownloaded && (
              <p className="text-green-600 text-sm mt-2">Mengalihkan ke Dashboard...</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
