/**
 * Profil owner yang tampil di /profil.
 * Teks "about" masih DRAFT dari data yang ada (bio di ruangfisio.id/about, run log,
 * data event). Koreksi oleh Harist sebelum dianggap final. Jangan menambah
 * pengalaman yang tidak pernah diceritakan Harist.
 */
export type OwnerLink = {
  label: string;
  handle: string;
  href: string;
  kind: "instagram" | "tiktok" | "linkedin" | "web" | "medium";
};

export const ownerProfile = {
  name: "Muhammad Harist Nazili",
  nickname: "Harist",
  role: "Founder Ruang Fisio · Pelari & hiker",
  location: "Tangerang, Banten",
  photoSrc: "/profile.webp",
  about: [
    "Aku Harist, founder Ruang Fisio. Sehari-hari aku bekerja di bidang SEO dan digital marketing, sudah lebih dari 4 tahun.",
    "Ruang Fisio Run adalah catatan terbuka latihanku. Setiap sesi lari, trail, dan hiking tercatat di sini lengkap dengan angkanya, termasuk saat hasilnya tidak sesuai rencana.",
    "Pengalamanku sebagai pelari jadi bahan nyata untuk artikel di ruangfisio.id, dan setiap keluhan atau cedera diasesmen oleh Awalin, fisioterapis Ruang Fisio.",
    "Target terdekatku: finis full marathon di Jakarta International Marathon 2027, di bawah batas waktu 7 jam.",
  ],
  links: [
    { label: "Instagram", handle: "@harist_nazili", href: "https://www.instagram.com/harist_nazili/", kind: "instagram" },
    { label: "TikTok", handle: "@domba_mavis", href: "https://www.tiktok.com/@domba_mavis", kind: "tiktok" },
    { label: "LinkedIn", handle: "harist-nazili", href: "https://www.linkedin.com/in/harist-nazili/", kind: "linkedin" },
    { label: "Laycation", handle: "laycation.id", href: "https://www.laycation.id/about-harist/", kind: "web" },
    { label: "Medium", handle: "@haristnazili", href: "https://medium.com/@haristnazili", kind: "medium" },
  ] satisfies OwnerLink[],
  work: [
    {
      name: "Ruang Fisio",
      role: "Founder & pengelola konten",
      detail: "Fisioterapi ke rumah di Tangerang dan artikel edukasi cedera, nyeri, dan latihan untuk pelari.",
      href: "https://www.ruangfisio.id/",
      cta: "ruangfisio.id",
    },
    {
      name: "SEO & digital marketing",
      role: "Lebih dari 4 tahun",
      detail: "Menyusun strategi supaya edukasi kesehatan yang tepat menjangkau orang yang membutuhkannya.",
      href: "https://www.linkedin.com/in/harist-nazili/",
      cta: "LinkedIn",
    },
    {
      name: "Laycation",
      role: "Website pribadi",
      detail: "Tulisan soal travel, gadget, dan gaya hidup aktif.",
      href: "https://www.laycation.id/about-harist/",
      cta: "laycation.id",
    },
  ],
} as const;
