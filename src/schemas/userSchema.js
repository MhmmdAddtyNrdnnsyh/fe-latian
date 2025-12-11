import { z } from "zod";

const fotoRequired = z
  .any()
  .refine((files) => files?.length === 1, "Foto wajib di-upload")
  .refine(
    (files) => files?.[0]?.size <= 2 * 1024 * 1024,
    "Ukuran foto max 2MB"
  )
  .refine(
    (files) => ["image/jpeg", "image/png"].includes(files?.[0]?.type),
    "Format harus JPG/PNG"
  );

const fotoOptional = z
  .any()
  .refine(
    (files) => !files || files.length <= 1,
    "Unggah maksimal 1 file"
  )
  .refine(
    (files) =>
      !files ||
      files.length === 0 ||
      files?.[0]?.size <= 2 * 1024 * 1024,
    "Ukuran foto max 2MB"
  )
  .refine(
    (files) =>
      !files ||
      files.length === 0 ||
      ["image/jpeg", "image/png"].includes(files?.[0]?.type),
    "Format harus JPG/PNG"
  )
  .optional();

const baseFields = {
  name: z.string().min(1, "Name Is Required"),
  username: z.string().min(1, "Username Is Required"),
  email: z.string().email("Invalid Email Format"),
};

export const userSchema = z.object({
  ...baseFields,
  foto: fotoRequired,
});

export const userUpdateSchema = z.object({
  ...baseFields,
  foto: fotoOptional,
});
