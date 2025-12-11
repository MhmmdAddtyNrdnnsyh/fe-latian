import Link from "next/link";

const checklist = [
  {
    title: "Foto langsung dari AWS S3",
    description: "Gunakan fotoUrl tanpa repot salin path atau unggah ulang.",
  },
  {
    title: "Routing yang jelas",
    description: "Beranda mengantar langsung ke dashboard dan form pengguna.",
  },
  {
    title: "UI lebih segar",
    description: "Kartu, tombol, dan bayangan lembut agar data lebih enak dibaca.",
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-10 top-10 h-48 w-48 rounded-full bg-sky-200/60 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-52 w-52 rounded-full bg-emerald-200/60 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-16 space-y-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700 shadow-sm ring-1 ring-sky-100">
          User Console
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
        </div>

        <div className="max-w-3xl space-y-8 pt-10">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Kelola data user lebih rapi dan menarik.
              <span className="block text-sky-600">Semua dimulai dari sini.</span>
            </h1>
            <p className="text-lg text-slate-600">
              Awali dari beranda, lanjutkan ke daftar pengguna, dan buat data
              baru dengan foto yang tersimpan aman di AWS S3. UI yang ringan
              dan terarah membantu tim bergerak cepat.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/users"
                className="group inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-3 text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-700"
              >
                Lihat daftar user
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/users/create"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-slate-800 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
              >
                Tambah data
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {checklist.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    ✓
                  </span>
                  {item.title}
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
