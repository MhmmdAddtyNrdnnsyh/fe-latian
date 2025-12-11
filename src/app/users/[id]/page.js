"use client";

import UserForm from "@/components/UserForm";
import { api } from "@/lib/axios";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/api/users/${userId}`);
        setUser(res.data.data);
      } catch (err) {
        setError("Gagal memuat data user.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const updateUser = async (data) => {
    setError("");
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("username", data.username);
    formData.append("email", data.email);

    if (data.foto && data.foto.length > 0) {
      formData.append("foto", data.foto[0]); // upload foto baru
    }

    try {
      await api.put(`/api/users/${userId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      router.push("/users");
    } catch (err) {
      setError("Gagal memperbarui data. Coba lagi.");
      throw err;
    }
  };

  const deleteUser = async () => {
    setError("");
    setDeleteLoading(true);
    try {
      await api.delete(`/api/users/${userId}`);
      router.push("/users");
    } catch (err) {
      setError("Gagal menghapus data. Coba lagi.");
      setDeleteLoading(false);
    }
  };

  if (loading)
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-6 py-4 text-sm font-medium text-slate-700 shadow-sm">
          <span className="h-4 w-4 rounded-full border-2 border-slate-200 border-l-sky-500 animate-spin" />
          Memuat data pengguna...
        </div>
      </main>
    );

  if (error && !user)
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-4 text-sm font-medium text-red-700 shadow-sm">
          {error}
        </div>
      </main>
    );

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Form User
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Edit Pengguna
            </h1>
            <p className="text-sm text-slate-600">
              Perbarui data tanpa kehilangan foto yang tersimpan di S3.
            </p>
          </div>
          <Link
            href="/users"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
          >
            Kembali
          </Link>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          <UserForm
            defaultValues={user}
            onSubmit={updateUser}
            requirePhoto={false}
            submitText="Simpan Perubahan"
          />

          <div className="flex items-center justify-end">
            <button
              onClick={deleteUser}
              className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={deleteLoading}
            >
              {deleteLoading && (
                <span className="h-4 w-4 rounded-full border-2 border-red-200 border-l-red-600 animate-spin" />
              )}
              {deleteLoading ? "Menghapus..." : "Hapus User"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
