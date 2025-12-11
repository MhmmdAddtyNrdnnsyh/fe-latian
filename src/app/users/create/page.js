"use client";

import UserForm from "@/components/UserForm";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function CreateUserPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const createUser = async (data) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("foto", data.foto[0]);
    setSubmitError("");
    try {
      await api.post("/api/users", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      router.push("/users");
    } catch (error) {
      setSubmitError("Gagal menyimpan data. Coba lagi.");
      throw error;
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Form User
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Tambah Pengguna Baru
            </h1>
            <p className="text-sm text-slate-600">
              Lengkapi data berikut, foto otomatis disimpan di AWS S3.
            </p>
          </div>
          <Link
            href="/users"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700"
          >
            Kembali
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur">
          {submitError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </div>
          )}
          <UserForm onSubmit={createUser} submitText="Simpan User" />
        </div>
      </div>
    </main>
  );
}
