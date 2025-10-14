"use client";
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";

export default function DaftarBuku() {
  const [bukuList, setBukuList] = useState<any[]>([]);
  const [id, setId] = useState("");
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [tahun, setTahun] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bukuList") || "[]");
    setBukuList(stored);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newBook = { id, judul, pengarang, tahun };

    let updatedList = [...bukuList];
    if (editIndex !== null) {
      // Mode Edit
      updatedList[editIndex] = newBook;
      setEditIndex(null);
      alert("Data buku berhasil diperbarui!");
    } else {
      // Mode Tambah
      updatedList.push(newBook);
      alert("Buku berhasil ditambahkan!");
    }

    setBukuList(updatedList);
    localStorage.setItem("bukuList", JSON.stringify(updatedList));

    // Reset input
    setId("");
    setJudul("");
    setPengarang("");
    setTahun("");
  };

  const handleEdit = (index: number) => {
    const book = bukuList[index];
    setId(book.id);
    setJudul(book.judul);
    setPengarang(book.pengarang);
    setTahun(book.tahun);
    setEditIndex(index);
  };

  const handleDelete = (index: number) => {
    if (confirm("Apakah kamu yakin ingin menghapus buku ini?")) {
      const updatedList = bukuList.filter((_, i) => i !== index);
      setBukuList(updatedList);
      localStorage.setItem("bukuList", JSON.stringify(updatedList));
      alert("Buku berhasil dihapus!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-[url('/background.jpg')] bg-cover bg-center text-[#f5e6ca]">
      <Navbar />

      <section className="flex flex-col justify-center items-center p-10 space-y-8">
        {/* Judul utama */}
        <div className="bg-[#6b4423]/90 rounded-2xl shadow-lg p-10 max-w-3xl text-center">
          <h1 className="text-3xl font-bold mb-4">📚 Daftar Buku</h1>
          <p className="text-lg leading-relaxed">
            Tambahkan buku baru ke dalam sistem perpustakaan dan lihat daftar buku yang sudah tersimpan.
          </p>
        </div>

        {/* Form Tambah/Edit Buku */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#6b4423]/90 p-6 rounded-lg shadow-md w-full max-w-md space-y-3"
        >
          <h2 className="text-xl font-semibold text-center mb-3">
            {editIndex !== null ? "✏ Edit Buku" : "➕ Tambah Buku Baru"}
          </h2>

          <input
            type="text"
            placeholder="ID Buku (opsional)"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="border p-2 rounded w-full text-black"
          />
          <input
            type="text"
            placeholder="Judul Buku"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="border p-2 rounded w-full text-black"
            required
          />
          <input
            type="text"
            placeholder="Pengarang"
            value={pengarang}
            onChange={(e) => setPengarang(e.target.value)}
            className="border p-2 rounded w-full text-black"
          />
          <input
            type="number"
            placeholder="Tahun Terbit"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="border p-2 rounded w-full text-black"
          />

          <button
            type="submit"
            className="bg-[#4b2e05] text-white w-full py-2 rounded hover:bg-[#3a2404]"
          >
            {editIndex !== null ? "Simpan Perubahan" : "Tambahkan Buku"}
          </button>
        </form>

        {/* Daftar Buku */}
        {bukuList.length > 0 && (
          <div className="bg-[#6b4423]/90 rounded-xl shadow-lg p-6 w-full max-w-4xl mt-6">
            <h2 className="text-2xl font-semibold mb-4 text-center">📖 Buku Tersedia</h2>
            <table className="w-full border-collapse text-center">
              <thead>
                <tr className="bg-[#4b2e05] text-white">
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Judul</th>
                  <th className="border p-2">Pengarang</th>
                  <th className="border p-2">Tahun</th>
                  <th className="border p-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bukuList.map((buku, index) => (
                  <tr key={index} className="bg-[#f5e6ca]/20 hover:bg-[#f5e6ca]/30">
                    <td className="border p-2">{buku.id || "-"}</td>
                    <td className="border p-2">{buku.judul}</td>
                    <td className="border p-2">{buku.pengarang}</td>
                    <td className="border p-2">{buku.tahun}</td>
                    <td className="border p-2 flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 bg-[#4b2e05] text-white px-6 py-2 rounded hover:bg-[#3a2404]"
        >
          Logout
        </button>
      </section>
    </main>
  );
}