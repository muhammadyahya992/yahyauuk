"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/navbar";

interface Riwayat {
  namaPeminjam: string;
  id: string;
  judul: string;
  pengarang: string;
  tahun: string;
  jumlah: string;
  tglPinjam: string;
}

export default function RiwayatPage() {
  const [riwayat, setRiwayat] = useState<Riwayat[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editData, setEditData] = useState<Riwayat | null>(null);

  // Ambil data dari localStorage saat pertama kali dibuka
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("riwayat") || "[]");
    setRiwayat(stored);
  }, []);

  // Hapus data
  const handleDelete = (index: number) => {
    if (confirm("Hapus data peminjaman ini?")) {
      const updated = riwayat.filter((_, i) => i !== index);
      setRiwayat(updated);
      localStorage.setItem("riwayat", JSON.stringify(updated));
    }
  };

  // Mulai edit
  const handleEdit = (index: number) => {
    setEditIndex(index);
    setEditData(riwayat[index]);
  };

  // Simpan hasil edit
  const handleSaveEdit = () => {
    if (editData === null || editIndex === null) return;
    const updated = [...riwayat];
    updated[editIndex] = editData;
    setRiwayat(updated);
    localStorage.setItem("riwayat", JSON.stringify(updated));
    setEditIndex(null);
    setEditData(null);
  };

  // Input handler untuk data edit
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editData) return;
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#5c4033] to-[#d2b48c] text-white">
      <Navbar />
      <section className="p-10 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">📖 Riwayat Peminjaman</h1>

        {riwayat.length === 0 ? (
          <p className="text-center text-sm">Belum ada data peminjaman.</p>
        ) : (
          <table className="w-full text-left border border-gray-400 rounded-lg overflow-hidden">
            <thead className="bg-[#4b2e05]">
              <tr>
                <th className="p-2 border">Nama</th>
                <th className="p-2 border">Judul</th>
                <th className="p-2 border">ID Buku</th>
                <th className="p-2 border">Pengarang</th>
                <th className="p-2 border">Tahun</th>
                <th className="p-2 border">Jumlah</th>
                <th className="p-2 border">Tanggal</th>
                <th className="p-2 border text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {riwayat.map((data, index) => (
                <tr key={index} className="bg-[#7b5e57]">
                  {editIndex === index ? (
                    <>
                      <td className="p-2 border">
                        <input
                          name="namaPeminjam"
                          value={editData?.namaPeminjam || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          name="judul"
                          value={editData?.judul || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          name="id"
                          value={editData?.id || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          name="pengarang"
                          value={editData?.pengarang || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          name="tahun"
                          value={editData?.tahun || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          name="jumlah"
                          value={editData?.jumlah || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border">
                        <input
                          type="date"
                          name="tglPinjam"
                          value={editData?.tglPinjam || ""}
                          onChange={handleChange}
                          className="text-black p-1 rounded w-full"
                        />
                      </td>
                      <td className="p-2 border text-center">
                        <button
                          onClick={handleSaveEdit}
                          className="bg-green-600 px-3 py-1 rounded hover:bg-green-700 mr-2"
                        >
                          Simpan
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-2 border">{data.namaPeminjam}</td>
                      <td className="p-2 border">{data.judul}</td>
                      <td className="p-2 border">{data.id}</td>
                      <td className="p-2 border">{data.pengarang}</td>
                      <td className="p-2 border">{data.tahun}</td>
                      <td className="p-2 border">{data.jumlah}</td>
                      <td className="p-2 border">{data.tglPinjam}</td>
                      <td className="p-2 border text-center">
                        <button
                          onClick={() => handleEdit(index)}
                          className="bg-yellow-600 px-2 py-1 rounded hover:bg-yellow-700 mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="bg-red-600 px-2 py-1 rounded hover:bg-red-700"
                        >
                          Hapus
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
