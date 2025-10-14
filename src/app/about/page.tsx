import Navbar from "../components/navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[url('/background.jpg')] bg-cover bg-center">
      <Navbar />
      <div className="p-10 flex justify-center items-center">
        <div className="bg-[#d2b48c]/90 rounded-2xl shadow-lg p-10 max-w-2xl text-center text-[#3e2a1b] backdrop-blur-sm">
          <h2 className="text-3xl font-bold mb-4">Tentang Aplikasi</h2>
          <p className="mb-6 leading-relaxed">
            Aplikasi ini dibuat untuk mempermudah pengelolaan data peminjaman buku di perpustakaan sekolah.
            Dibuat menggunakan <strong>Next.js</strong>, <strong>Tailwind CSS</strong>, dan <strong>ShadCN</strong> untuk tampilan login.
          </p>

          <div className="border-t border-[#a57c52] pt-4 space-y-2">
            <p><strong>Nama Developer:</strong> Muhammad Yahya</p>
            <p><strong>Kelas:</strong> XI RPL B</p>
            <p><strong>Kontak:</strong> <a href="mailto:mochyahya7406@gmail.com" className="underline hover:text-[#5b3d27]">mochyahya7406@gmail.com</a></p>
          </div>
        </div>
      </div>
    </main>
  );
}
