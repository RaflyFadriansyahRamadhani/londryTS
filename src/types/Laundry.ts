export type LaundryStatus = 'Proses' | 'Selesai'
export type PembayaranStatus = 'Belum Dibayar' | 'Menunggu Konfirmasi' | 'Sukses'
export type MetodePembayaran = 'Tunai' | 'QRIS'

export interface Laundry {
  id: string
  nama: string
  kode_pesanan: string
  alamat: string
  no_hp: string
  layanan: 'Normal' | 'Express' | 'Same Day'
  berat: number
  harga: number
  status: LaundryStatus
  createdAt: string
  finishAt: string

  // Tambahan baru:
  metode_pembayaran: MetodePembayaran
  status_pembayaran: PembayaranStatus
  tanggal_pembayaran?: string
}
