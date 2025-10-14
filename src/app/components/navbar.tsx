import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-[#6b4423] text-[#f5e6ca] p-4 flex gap-6 justify-center shadow-md">
      <Link href="/dashboard" className="hover:text-white transition">Dashboard</Link>
      <Link href="/riwayat" className="hover:text-white transition">Riwayat</Link>
      <Link href="/input" className="hover:text-white transition">Input Data</Link>
      <Link href="/daftarbuku" className="hover:text-white transition">Daftar Buku</Link>
      <Link href="/about" className="hover:text-white transition">About</Link>
    </nav>
  );
}