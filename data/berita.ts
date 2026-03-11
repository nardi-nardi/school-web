import { Trophy, Megaphone, BookOpen, Calendar, LucideIcon } from "lucide-react";

export type Berita = {
  slug: string;
  judul: string;
  ringkasan: string;
  konten: string;
  kategori: string;
  tanggal: string;
  readTime: string;
  penulis: string;
  icon: LucideIcon;
  gradientBg: string;
  badgeBg: string;
};

export const beritaList: Berita[] = [
  {
    slug: "juara-1-osn-provinsi-2025",
    judul: "Tim SMAN 1 Raih Juara 1 Olimpiade Sains Nasional Tingkat Provinsi 2025",
    ringkasan: "Tiga siswa SMAN 1 berhasil meraih juara pertama dalam ajang OSN tingkat provinsi pada bidang Matematika, Fisika, dan Kimia.",
    konten: `Tim SMAN 1 kembali mengharumkan nama sekolah dengan meraih Juara 1 pada Olimpiade Sains Nasional (OSN) Tingkat Provinsi 2025. Tiga siswa terpilih, yakni Ahmad Fauzi (Matematika), Rina Sari (Fisika), dan Budi Santoso (Kimia), berhasil mengungguli ratusan peserta dari berbagai sekolah se-provinsi.

Keberhasilan ini merupakan hasil dari persiapan intensif selama enam bulan di bawah bimbingan guru-guru terbaik SMAN 1. Kepala Sekolah menyampaikan rasa bangga dan terima kasih kepada seluruh tim yang telah berjuang keras.

"Ini adalah bukti nyata bahwa dedikasi dan kerja keras tidak pernah mengkhianati hasil," ujar Kepala Sekolah dalam sambutan resminya.

Ketiga siswa akan mewakili provinsi pada ajang OSN Nasional yang akan diselenggarakan bulan depan di Jakarta.`,
    kategori: "Prestasi",
    tanggal: "10 Mar 2025",
    readTime: "3 menit",
    penulis: "Tim Humas SMAN 1",
    icon: Trophy,
    gradientBg: "bg-gradient-to-br from-amber-400 to-orange-500",
    badgeBg: "bg-amber-500",
  },
  {
    slug: "ppdb-2025-resmi-dibuka",
    judul: "PPDB 2025/2026 Resmi Dibuka, Ini Jalur dan Syaratnya",
    ringkasan: "Penerimaan Peserta Didik Baru tahun ajaran 2025/2026 telah resmi dibuka dengan empat jalur pendaftaran tersedia untuk calon siswa.",
    konten: `SMAN 1 resmi membuka Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2025/2026 mulai tanggal 1 Maret 2025. Pendaftaran dapat dilakukan secara online melalui website resmi sekolah maupun langsung datang ke kantor tata usaha.

Tersedia empat jalur pendaftaran yaitu Jalur Zonasi (50%), Jalur Prestasi (30%), Jalur Afirmasi (15%), dan Jalur Mutasi (5%). Calon siswa diharapkan mempersiapkan dokumen yang diperlukan sebelum mendaftar.

Batas akhir pendaftaran adalah 30 Juni 2025. Pengumuman hasil seleksi akan diumumkan pada 10 Juli 2025 melalui website resmi sekolah.`,
    kategori: "Pengumuman",
    tanggal: "1 Mar 2025",
    readTime: "4 menit",
    penulis: "Tim Humas SMAN 1",
    icon: Megaphone,
    gradientBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
    badgeBg: "bg-blue-600",
  },
  {
    slug: "seminar-merdeka-belajar",
    judul: "SMAN 1 Gelar Seminar Merdeka Belajar Bersama Kemendikbud",
    ringkasan: "Seminar nasional bertema implementasi Kurikulum Merdeka dihadiri ratusan guru dan kepala sekolah se-kabupaten.",
    konten: `SMAN 1 sukses menyelenggarakan Seminar Nasional bertema "Implementasi Kurikulum Merdeka di Era Digital" yang dihadiri oleh lebih dari 200 guru dan kepala sekolah se-kabupaten pada Sabtu, 22 Februari 2025.

Narasumber utama dari Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi hadir langsung untuk berbagi pengalaman dan best practice dalam penerapan Kurikulum Merdeka di sekolah-sekolah seluruh Indonesia.

Kegiatan ini merupakan bagian dari komitmen SMAN 1 untuk terus meningkatkan kualitas pendidikan dan menjadi sekolah percontohan dalam implementasi kebijakan pendidikan nasional.`,
    kategori: "Kegiatan",
    tanggal: "22 Feb 2025",
    readTime: "5 menit",
    penulis: "Tim Humas SMAN 1",
    icon: BookOpen,
    gradientBg: "bg-gradient-to-br from-emerald-400 to-teal-600",
    badgeBg: "bg-emerald-600",
  },
  {
    slug: "ujian-akhir-semester-2025",
    judul: "Jadwal Ujian Akhir Semester Genap 2024/2025 Telah Ditetapkan",
    ringkasan: "Ujian Akhir Semester Genap akan dilaksanakan mulai 2 Juni hingga 14 Juni 2025. Siswa diimbau mempersiapkan diri.",
    konten: `Jadwal Ujian Akhir Semester (UAS) Genap tahun ajaran 2024/2025 telah resmi ditetapkan. UAS akan dilaksanakan mulai Senin, 2 Juni 2025 hingga Sabtu, 14 Juni 2025.

Seluruh siswa diharapkan hadir tepat waktu dan membawa kartu ujian yang telah ditandatangani oleh wali kelas masing-masing. Siswa yang tidak membawa kartu ujian tidak diperkenankan mengikuti ujian.

Bagi siswa yang berhalangan hadir karena sakit atau keperluan mendesak, harap segera menghubungi wali kelas dan menyerahkan surat keterangan yang sah paling lambat satu hari sebelum pelaksanaan ujian.`,
    kategori: "Akademik",
    tanggal: "15 Feb 2025",
    readTime: "2 menit",
    penulis: "Bagian Kurikulum",
    icon: Calendar,
    gradientBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    badgeBg: "bg-violet-600",
  },
  {
    slug: "juara-lomba-debat-nasional",
    judul: "Siswa SMAN 1 Raih Juara 2 Lomba Debat Bahasa Inggris Nasional",
    ringkasan: "Dua siswa SMAN 1 berhasil meraih posisi runner-up dalam ajang National English Debate Competition yang diikuti 150 sekolah.",
    konten: `Dua siswa SMAN 1, Anisa Putri dan Reza Maulana, berhasil meraih Juara 2 dalam National English Debate Competition 2025 yang diselenggarakan di Universitas Indonesia, Jakarta pada 10-12 Februari 2025.

Kompetisi ini diikuti oleh 150 tim dari seluruh Indonesia. SMAN 1 berhasil melaju hingga babak final dan hanya kalah tipis dari tim unggulan asal DKI Jakarta.

Pembimbing tim debat, Ibu Dewi Rahayu, mengungkapkan kebanggaannya atas pencapaian luar biasa kedua siswanya. "Mereka telah berlatih sangat keras selama tiga bulan. Hasil ini adalah cerminan dedikasi mereka," ungkapnya.`,
    kategori: "Prestasi",
    tanggal: "12 Feb 2025",
    readTime: "3 menit",
    penulis: "Tim Humas SMAN 1",
    icon: Trophy,
    gradientBg: "bg-gradient-to-br from-amber-400 to-orange-500",
    badgeBg: "bg-amber-500",
  },
  {
    slug: "class-meeting-2025",
    judul: "Class Meeting Semester Ganjil 2025 Digelar Meriah Selama 3 Hari",
    ringkasan: "Berbagai perlombaan antar kelas digelar dalam rangka Class Meeting pasca Ujian Akhir Semester Ganjil 2024/2025.",
    konten: `SMAN 1 menggelar Class Meeting Semester Ganjil 2024/2025 selama tiga hari mulai 20-22 Januari 2025. Berbagai cabang perlombaan dipertandingkan, mulai dari olahraga seperti futsal, basket, voli, hingga seni seperti pentas seni dan lomba mading.

Kegiatan ini bertujuan untuk mempererat tali persaudaraan antar siswa dan mengembangkan bakat-bakat yang dimiliki di luar bidang akademik.

Kelas XII IPA 3 keluar sebagai juara umum dengan poin terbanyak, disusul kelas XI IPS 1 dan X IBB 2 di posisi kedua dan ketiga.`,
    kategori: "Kegiatan",
    tanggal: "22 Jan 2025",
    readTime: "3 menit",
    penulis: "Tim Humas SMAN 1",
    icon: BookOpen,
    gradientBg: "bg-gradient-to-br from-emerald-400 to-teal-600",
    badgeBg: "bg-emerald-600",
  },
];