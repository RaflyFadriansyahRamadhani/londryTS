import { db } from "@/src/lib/firebase/firebase"
import { collection, addDoc, updateDoc, doc, getDocs, query, onSnapshot, orderBy, deleteDoc, where } from "firebase/firestore"
import { Laundry } from "@/src/types/Laundry"

const laundryCollection = collection(db, "laundry")

export async function generateKodePesanan(): Promise<string> {
  const snapshot = await getDocs(laundryCollection)
  const existingCodes = snapshot.docs.map(doc => doc.data().kode_pesanan)
  
  let digitLength = 3
  let newCode = ""

  while (true) {
    const randomNum = Math.floor(Math.random() * Math.pow(10, digitLength))
      .toString()
      .padStart(digitLength, "0")

    newCode = `LJJ${randomNum}`

    if (!existingCodes.includes(newCode)) break

    if (existingCodes.length >= Math.pow(10, digitLength)) {
      digitLength++
    }
  }

  return newCode
}

function calculatePrice(layanan: Laundry["layanan"], berat: number): number {
  const basePrices = {
    Normal: 5000,
    Express: 10000,
    "Same Day": 20000,
  }
  return basePrices[layanan] * berat
}

/** Membuat pesanan laundry baru */
export async function createLaundryOrder(
  data: Omit<Laundry, "id" | "kode_pesanan" | "harga" | "status" | "createdAt" | "finishAt" | "status_pembayaran" | "metode_pembayaran">
) {
  const kode_pesanan = await generateKodePesanan()
  const harga = calculatePrice(data.layanan, data.berat)

  const newLaundry = {
    ...data,
    kode_pesanan,
    harga,
    status: "Proses",
    createdAt: new Date().toISOString(),
    finishAt: "",
    status_pembayaran: "Belum Dibayar",
    metode_pembayaran: "Tunai",
  }

  const docRef = await addDoc(laundryCollection, newLaundry)
  await updateDoc(docRef, { id: docRef.id })

  return { ...newLaundry, id: docRef.id }
}

/** Update status laundry */
export async function updateLaundryStatus(id: string, status: Laundry["status"]) {
  const laundryRef = doc(db, "laundry", id)
  const updateData: Partial<Laundry> = { status }

  if (status === "Selesai") {
    updateData.finishAt = new Date().toISOString()
  }

  await updateDoc(laundryRef, updateData)
}

/** Update status pembayaran */
export async function updatePembayaranStatus(id: string, status: Laundry["status_pembayaran"]) {
  const laundryRef = doc(db, "laundry", id)
  await updateDoc(laundryRef, {
    status_pembayaran: status,
    tanggal_pembayaran: status === "Sukses" ? new Date().toISOString() : null,
  })
}

/** Realtime listener */
export function listenToLaundry(callback: (data: Laundry[]) => void) {
  const q = query(collection(db, "laundry"), orderBy("createdAt", "desc"))

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const laundryList: Laundry[] = snapshot.docs.map((doc) => {
      const data = doc.data() as Omit<Laundry, "id">
      return { id: doc.id, ...data }
    })
    callback(laundryList)
  })

  return unsubscribe
}

export async function deleteLaundry(id: string) {
  try {
    await deleteDoc(doc(db, "laundry", id))
    console.log(`Laundry dengan ID ${id} berhasil dihapus`)
  } catch (error) {
    console.error("Gagal menghapus data laundry:", error)
    throw error
  }
}

export async function searchLaundryByKode(kode_pesanan: string): Promise<Laundry | null> {
  const q = query(collection(db, "laundry"), where("kode_pesanan", "==", kode_pesanan))
  const snapshot = await getDocs(q)

  if (snapshot.empty) return null

  const doc = snapshot.docs[0]
  const data = doc.data() as Laundry
  const { id: _, ...rest } = data

  return { id: doc.id, ...rest }
}

export async function updateLaundryPaymentStatus(id: string, status: "Menunggu" | "Sukses") {
  const ref = doc(db, "laundry", id)
  await updateDoc(ref, { status_pembayaran: status })
}
