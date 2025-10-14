"use client";
import { useState } from "react";
import Navbar from "../components/navbar";
import { useRouter } from "next/navigation";

export default function InputDataPage() {
  const [namaPeminjam, setNamaPeminjam] = useState("");
  const [id, setId] = useState("");
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [tahun, setTahun] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [tglPinjam, setTglPinjam] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newData = {
      namaPeminjam,
      id,
      judul,
      pengarang,
      tahun,
      jumlah,
      tglPinjam,
    };

    const existing = JSON.parse(localStorage.getItem("riwayat") || "[]");
    existing.push(newData);
    localStorage.setItem("riwayat", JSON.stringify(existing));

    alert("Data berhasil disimpan!");
    router.push("/riwayat");
  };

  return (
    <main>
      <Navbar />
      <div className="p-10 max-w-lg mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Input Data Buku
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Nama Peminjam di atas */}
          <input
            type="text"
            placeholder="Nama Peminjam"
            value={namaPeminjam}
            onChange={(e) => setNamaPeminjam(e.target.value)}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="ID Buku"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Judul Buku"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Pengarang"
            value={pengarang}
            onChange={(e) => setPengarang(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Tahun Terbit"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Jumlah Buku"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className="border p-2 rounded"
          />

          <div>
            <label className="block text-sm font-semibold mb-1">
              Tanggal Peminjaman:
            </label>
            <input
              type="date"
              value={tglPinjam}
              onChange={(e) => setTglPinjam(e.target.value)}
              className="border p-2 rounded w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800"
          >
            Simpan Data
          </button>
        </form>
      </div>
    </main>
  );
}