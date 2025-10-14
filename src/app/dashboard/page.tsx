"use client";
import Navbar from "../components/navbar";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    // Hapus data login di localStorage (kalau nanti kamu pakai login beneran)
    localStorage.removeItem("user");
    // Arahkan ke halaman login
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-[url('/background.jpg')] bg-cover bg-center">
      <Navbar />

      <section className="flex flex-col justify-center items-center p-10 space-y-6">
        {/* Kartu utama */}
        <div className="bg-[#8c7a5b]/90 rounded-2xl shadow-lg p-10 max-w-3xl text-center text-[#3b2a1a]">
          <h1 className="text-3xl font-bold mb-4">Selamat Datang di Dashboard</h1>
          <p className="text-[#4e3a26] leading-relaxed">
            Gunakan menu di atas untuk melihat riwayat peminjaman, input data, atau tentang aplikasi.
          </p>
        </div>

        {/* Info sekolah */}
        <div className="bg-[#b08b58]/90 text-white rounded-xl py-4 px-6 shadow-md">
          <p className="font-semibold">
            📚 Sistem Informasi Perpustakaan – SMK Negeri 8 Malang
          </p>
        </div>

        {/* Tombol logout */}
        <button
          onClick={handleLogout}
          className="mt-6 bg-[#5a3e2b] hover:bg-[#4a3223] text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-all"
        >
          Logout
        </button>
      </section>
    </main>
  );
}