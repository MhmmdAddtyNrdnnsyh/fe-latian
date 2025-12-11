"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/axios";

const skeletonRows = Array.from({ length: 4 });

const getInitials = (name, username) => {
  if (name) {
    return name
      .split(" ")
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase();
  }
  if (username) return username.slice(0, 2).toUpperCase();
  return "US";
};

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsers = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError("");
    try {
      const res = await api.get("/api/users");
      setUsers(res.data?.data || []);
    } catch (err) {
      setError("Gagal memuat data pengguna. Coba lagi sebentar lagi.");
      setUsers([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main className="relative min-h-screen bg-slate-50">
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/80 via-white/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 py-10 space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Directory
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Daftar Pengguna
            </h1>
            <p className="text-sm text-slate-600">
              Foto diambil langsung dari AWS S3 melalui{" "}
              <span className="font-semibold text-sky-700">fotoUrl</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => fetchUsers(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={loading || refreshing}
            >
              <span
                className={`h-4 w-4 rounded-full border-2 border-slate-200 border-l-sky-500 ${
                  refreshing || loading ? "animate-spin" : ""
                }`}
                aria-hidden
              />
              {refreshing || loading ? "Memuat..." : "Muat ulang"}
            </button>
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
            >
              Beranda
            </Link>
            <Link
              href="/users/create"
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-700"
            >
              + Tambah User
            </Link>
          </div>
        </header>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between border-b border-slate-200/70 bg-slate-50 px-5 py-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
              <span
                className={`h-2 w-2 rounded-full ${
                  loading ? "bg-amber-400 animate-pulse" : "bg-emerald-500"
                }`}
              />
              {loading ? "Sedang memuat pengguna" : "Users aktif"}
              <span className="sr-only" aria-live="polite">
                {loading ? "Memuat data pengguna" : "Data pengguna sudah siap"}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
              {loading ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-slate-200 border-l-sky-500 animate-spin" />
                  <span>Menyiapkan daftar...</span>
                </>
              ) : (
                <span>{`${users.length} pengguna`}</span>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    User
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Username
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Email
                  </th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading &&
                  skeletonRows.map((_, idx) => (
                    <tr key={`skeleton-${idx}`} className="border-t border-slate-100">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-slate-200 animate-pulse" />
                          <div className="space-y-2">
                            <div className="h-3 w-28 rounded bg-slate-200 animate-pulse" />
                            <div className="h-2.5 w-16 rounded bg-slate-200 animate-pulse" />
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="h-3 w-20 rounded bg-slate-200 animate-pulse" />
                      </td>
                      <td className="px-5 py-4">
                        <div className="h-3 w-32 rounded bg-slate-200 animate-pulse" />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="ml-auto h-8 w-16 rounded-full bg-slate-200 animate-pulse" />
                      </td>
                    </tr>
                  ))}

                {!loading && users.length === 0 && (
                  <tr className="border-t border-slate-100">
                    <td colSpan={4} className="px-5 py-6 text-center text-sm text-slate-600">
                      Belum ada data pengguna.
                    </td>
                  </tr>
                )}

                {!loading &&
                  users.map((u) => (
                    <tr
                      key={u.id}
                      className="group border-t border-slate-100 transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-200 bg-gradient-to-br from-sky-100 to-emerald-100 shadow-inner">
                            {u.fotoUrl ? (
                              <Image
                                src={u.fotoUrl}
                                alt={`Foto ${u.name || u.username || "user"}`}
                                fill
                                sizes="48px"
                                className="object-cover"
                                priority={false}
                              />
                            ) : (
                              <span className="flex h-full w-full items-center justify-center text-sm font-semibold text-slate-600">
                                {getInitials(u.name, u.username)}
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-slate-900">
                              {u.name || "-"}
                            </p>
                            <p className="text-xs text-slate-500">
                              {u.id ? `ID: ${u.id}` : "Tanpa ID"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-slate-800">
                        {u.username || "-"}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-700">
                        {u.email || "-"}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/users/${u.id}`}
                          className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-700"
                        >
                          Edit
                          <span className="text-base leading-none">→</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
