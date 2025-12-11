"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, userUpdateSchema } from "@/schemas/userSchema";

export default function UserForm({
  onSubmit,
  defaultValues,
  requirePhoto = true,
  submitText = "Simpan",
}) {
  const schema = requirePhoto ? userSchema : userUpdateSchema;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Nama</label>
        <input
          {...register("name")}
          placeholder="Masukkan nama lengkap"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-slate-900 shadow-inner shadow-slate-100 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-100"
        />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Username</label>
        <input
          {...register("username")}
          placeholder="username tanpa spasi"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-slate-900 shadow-inner shadow-slate-100 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-100"
        />
        <p className="text-red-500 text-sm">{errors.username?.message}</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          {...register("email")}
          placeholder="email aktif"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-slate-900 shadow-inner shadow-slate-100 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-100"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Foto</label>
        <input
          type="file"
          accept="image/png, image/jpeg"
          {...register("foto")}
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-slate-900 shadow-inner shadow-slate-100 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-sky-700"
        />
        <p className="text-xs text-slate-500">
          {requirePhoto
            ? "Format JPG/PNG, ukuran maks 2MB."
            : "Format JPG/PNG, ukuran maks 2MB. Kosongkan jika tidak ingin mengganti."}
        </p>
        <p className="text-red-500 text-sm">{errors.foto?.message}</p>
      </div>

      <button className="w-full rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-700">
        <span className="flex items-center justify-center gap-2">
          {isSubmitting && (
            <span className="h-4 w-4 rounded-full border-2 border-white/60 border-l-white animate-spin" />
          )}
          {isSubmitting ? "Menyimpan..." : submitText}
        </span>
      </button>
    </form>
  );
}
