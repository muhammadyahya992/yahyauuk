import Link from "next/link"

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-100 to-blue-300">
      <h1 className="text-4xl font-bold mb-4 text-blue-900"> Peminjaman Buku Perpustakaan</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-md text-center">
        Aplikasi sederhana untuk mengelola data peminjaman buku di perpustakaan sekolah.
      </p>
      <Link href="/login" className="bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800">
        Mulai Login
      </Link>
    </main>
  )
}
