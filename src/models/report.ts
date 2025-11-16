import { collection, getDocs, query, where } from "firebase/firestore"
import { db } from "@/src/lib/firebase/firebase"
import { Laundry } from "../types/Laundry"

export async function getLaundryReports(year?: number, month?: number): Promise<Laundry[]> {
  const q = collection(db, "laundry")
  const snapshot = await getDocs(q)
  const allData = snapshot.docs.map((doc) => doc.data() as Laundry)

  // Filter berdasarkan bulan & tahun jika ada
  return allData.filter((item) => {
    const date = new Date(item.createdAt)
    const isYearMatch = !year || date.getFullYear() === year
    const isMonthMatch = !month || date.getMonth() + 1 === month
    return isYearMatch && isMonthMatch
  })
}
