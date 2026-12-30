export type Category = "Machine Learning & AI" | "Data Science" | "Data & BI" | "Web";
export interface Project { id: string; title: string; period: string; category: Category; summary: string; problem: string; solution: string; metrics: string[]; techStack: string[]; image: string; githubUrl: string; demoUrl?: string; paperUrl?: string; gallery?: string[] }
export const profile = {
  name: "Davi Sulaiman", tagline: "Machine Learning & Data Science",
  bio: "Lulusan Informatika Universitas Bengkulu. Aku mengolah data, membangun model machine learning, membuat dashboard Power BI, dan mewujudkannya jadi website.",
  email: "davisulaiman1@gmail.com", wa: "https://wa.me/6281373709252",
  linkedin: "https://www.linkedin.com/in/davi-sulaiman/", github: "https://github.com/Davisulaiman",
};
export const highlights = [["S1 Informatika UNIB","Pendidikan"],["ICITCOM 2026","Paper diterima"],["Top 4 YELP 9","Bank Indonesia Institute"],["Distinction Graduate","Coding Camp DBS"]];
const gh = (r: string) => `https://github.com/Davisulaiman/${r}`;
const p = (id: string, title: string, category: Category, period: string, summary: string, problem: string, solution: string, metrics: string[], tech: string, githubUrl: string): Project =>
  ({ id, title, category, period, summary, problem, solution, metrics, techStack: tech.split(", "), image: `/images/projects/${id}.webp`, githubUrl });
export const projects: Project[] = [
  { ...p("indobert-qwen3","Hybrid IndoBERT-QWEN3 Mental Health Dialogue","Machine Learning & AI","Feb–Apr 2026","Sistem dialog kesehatan mental berbahasa Indonesia yang sadar konteks.","LLM generatif murni berisiko berhalusinasi dan memberi respons tidak aman.","IndoBERT mengklasifikasi topik sebagai semantic gatekeeper, QWEN3 menghasilkan respons empatik.",["F1-Micro IndoBERT 0.7834","BERTScore F1 QWEN3 0.7825"],"Python, PyTorch, IndoBERT, QWEN3, LoRA",gh("Skripsi_MentalChat-ChatBOT-")), demoUrl: "https://huggingface.co/spaces/davisulaiman/chatbot-model-qwen" },
  p("triptaktik","TripTaktik: Rekomendasi Wisata Yogyakarta","Machine Learning & AI","Mei–Jun 2025","Rekomendasi destinasi sesuai preferensi pengguna.","Wisatawan sulit memilih destinasi yang cocok.","Siamese Network dengan cosine similarity, dijalankan di web lewat TensorFlow.js.",["Inferensi di sisi klien"],"TensorFlow, TensorFlow.js, TF-IDF","https://github.com/Afrian0110/TripTaktikJogja-main"),
  p("bandung-recsys","Rekomendasi Wisata Kota Bandung","Data Science","Mei–Jun 2025","Sistem rekomendasi hibrida.","Banyaknya pilihan wisata menyulitkan wisatawan.","Content-Based dan Collaborative Filtering pada 437 destinasi dan 10.000 rating.",["Precision@10 (CBF) 100%","RMSE (CF) 0.3544"],"Python, TensorFlow, scikit-learn",gh("Rekomendasi_Pariwisata_Bandung_-ML_Terapan_Dicoding-")),
  p("lung-cancer","Prediksi Risiko Kanker Paru","Data Science","Mei–Jun 2025","Komparasi 7 algoritma untuk deteksi dini.","Deteksi dini dari data non-invasif.","Tujuh model diuji pada data simulasi dan data klinis; performa turun tajam pada data klinis.",["Random Forest 98.17% (simulasi)","Gradient Boosting 55.50% (klinis)"],"Python, scikit-learn, XGBoost",gh("Predicitve_Analytics_Machine_Learning_Terapan_Dicoding")),
  p("gojek-sentiment","Analisis Sentimen Ulasan Gojek","Machine Learning & AI","Mei–Jun 2025","NLP pada 30.000 ulasan pengguna.","Memahami persepsi pengguna dari ulasan.","Scraping, normalisasi slang, pelabelan leksikon, lalu perbandingan SVM dan LSTM.",["Akurasi LSTM 93.92%"],"Python, Keras, LSTM",gh("Analisis_Sentimen_Dicoding")),
  p("student-dropout","Prediksi Dropout Mahasiswa","Data Science","Mei–Jun 2025","Early warning system retensi mahasiswa.","Mengenali mahasiswa berisiko sejak dini.","CRISP-DM pada 285 mahasiswa dan 25 fitur.",["Random Forest hingga 100%"],"Python, scikit-learn, XGBoost",gh("Prediksi_DO_Mahasiswa_UAS_Data_Mining")),
  p("tomato-leaf","Klasifikasi Daun Tomat","Machine Learning & AI","Mei–Jun 2025","CNN untuk empat kondisi daun.","Mendeteksi penyakit daun dari citra.","CNN pada 18.160 citra PlantVillage, dikonversi ke TFLite dan TF.js.",["Akurasi uji 98.70%"],"TensorFlow, Keras, CNN",gh("Klasifikasi_Gambar_CodingCamp")),
  p("sim-praktikum","SIM Praktikum Laboratorium SI UNIB","Web","Sept–Des 2024","Manajemen jadwal, presensi, dan penilaian praktikum.","Administrasi praktikum masih manual.","Aplikasi web Laravel dengan Blade dan Tailwind CSS.",["Proyek mata kuliah PPL"],"Laravel, PHP, Tailwind CSS",gh("PBKKxPPL")),
  { ...p("ews","Analisis EWS: Dashboard Harga Pangan","Data & BI","2026","Dashboard Early Warning System (EWS) harga pangan menggunakan Power BI, dengan pengolahan data di Stata.","Pergerakan harga pangan perlu dipantau agar kenaikan atau penurunan tajam cepat terdeteksi.","Data harga diambil dengan Python, diolah di Stata memakai rumus perhitungan dari tim Kantor Perwakilan Bank Indonesia Provinsi Bengkulu, lalu disajikan di Power BI sebagai tren, proyeksi, dan peringatan.",["10 komoditas pangan","Proyeksi harga 1 minggu"],"Python, Stata, Excel, Power BI",""), image: "", gallery: ["/images/projects/ews-1.webp","/images/projects/ews-2.webp"] },
  { ...p("findit","Find It: Aplikasi Disposisi Internal","Data & BI","2026","Find It (File Indexing and Document Input Tracker): aplikasi internal untuk disposisi memorandum dan pencatatan dokumen masuk.","Disposisi dan dokumen masuk perlu tercatat, mudah dicari, dan mudah dilacak statusnya.","Dibuat dengan Microsoft Power Apps: data disimpan di SharePoint List, alur dan notifikasi dijalankan Power Automate, dan akses memakai akun Microsoft 365.",["Aplikasi internal"],"Power Apps, Power Automate, SharePoint",""), image: "", gallery: ["/images/projects/findit-1.webp","/images/projects/findit-2.webp"] },
];
export const experience: Record<string, string[][]> = {
  Organisasi: [["GenBI Wilayah Bengkulu, Staff IT","Jan 2026 – sekarang","Mengembangkan sistem internal organisasi (RUBI)."],["GenBI Komisariat UNIB, Publikasi & Humas","Jan 2026 – sekarang","Komunikasi publik dan publikasi kegiatan."],["KIP-PA, Partner in Academic","Apr 2026 – sekarang","Pendampingan akademik mahasiswa KIP-K."],["ERCOM, Staff Kominfo","2023 – 2024","Media informasi kegiatan riset."],["Mostaneer, Head of Economics, Finance & Investment","2023 – 2024","Memimpin program literasi keuangan dan investasi."]],
  Sertifikasi: [["Coding Camp DBS Foundation x Dicoding","Feb – Jul 2025","Distinction Graduate, Machine Learning Engineer."],["VSGA Digitalent Kominfo","2024","Associate Data Scientist."],["ASEAN Data Science Explorers","2024","SAP Analytics Cloud dan SAP Build Apps."]],
  "Business Case": [["BRIGAMA IBCC 2026, Team Leader","Top 20 Semi-Finalist","BRI GreenStep: pembiayaan hijau untuk UMKM."],["Billions 2026 IBCC, anggota tim","Preliminary Round","Strategi digital commerce Pepsodent."],["BCA Business Case Competition 2026","Peserta","BCA-MedSCF: pembiayaan rantai pasok medis."],["YELP, Bank Indonesia Institute","Top 4","Youth Economic Leadership Program."]],
  Penghargaan: [["Awardee Beasiswa Bank Indonesia","2026",""],["Top 4 YELP 9, Bank Indonesia Institute","2025",""],["Juara 3 PIM, Bidang Inovasi PKM-KC","2025",""],["Juara 3 Duta Kampus Fakultas Teknik","2024",""],["Juara 3 PIM, Artikel Ilmiah","2023",""]],
};
export const publications = [
  ["ICITCOM 2026 (accepted, camera ready submitted)","Hybrid IndoBERT-QWEN3 Architecture for Context-Aware Indonesian Mental Health Dialogue System",""],
  ["Jurnal Rekursif Vol. 12 No. 2, November 2024","Analisis Klaster Negara Berdasarkan Indikator Sosial-Ekonomi Menggunakan Fuzzy C-Means dan K-Means","https://ejournal.unib.ac.id/rekursif/article/view/38116/16069"],
  ["TRIBUTE Vol. 6 No. 2, Oktober 2025","Penerapan Pendekatan Adaptive Teaching untuk Meningkatkan Literasi Dasar Anak","https://ejournal.unib.ac.id/tribute/article/view/43808/17775"],
];
export const stack = "Python, PyTorch, TensorFlow, Keras, scikit-learn, Pandas, NumPy, FastAPI, Power BI, Power Apps, Power Automate, SharePoint, Excel, Stata, PHP, Laravel, Next.js, Tailwind CSS, Canva, Figma".split(", ");

// [repo, nama tampil, deskripsi ID, deskripsi EN]
export const archive = [
  ["Credit_Card_Fraud-UTS_ANN_Kelompok_7-","Credit Card Fraud Detection","Deteksi fraud transaksi kartu kredit menggunakan ANN","Credit card transaction fraud detection using ANN"],
  ["Fundamental_Pemrosesan_Data_Dicoding","ETL Fashion Studio","ETL (Extract, Transform, Load) Fashion Studio, Dicoding","ETL (Extract, Transform, Load) pipeline for Fashion Studio, Dicoding"],
  ["BMLP_Revisi","Data Science Job Analysis","Clustering dan klasifikasi data lowongan data science","Clustering and classification of data science jobs"],
  ["Final_Project_UAS_AI","Aircraft Engine Predictive Maintenance","Predictive maintenance mesin pesawat menggunakan GRU","Aircraft engine predictive maintenance using GRU"],
  ["Tubes-PBKK-Sistem-Kelola-Pengaduan-Pemerintah-Sederhana-","Sistem Kelola Pengaduan Pemerintah","Sistem sederhana untuk mengelola pengaduan masyarakat","A simple system for managing public complaints"],
  ["SI-SURAT","SI-SURAT","Sistem informasi surat menyurat","Correspondence information system"],
  ["Laprak-5","SIM Praktikum (Filament)","Sistem informasi manajemen praktikum menggunakan Filament","Practicum management information system built with Filament"],
  ["Tugas-Coding-Camp","Bike Sharing Dashboard","Dashboard bike sharing dengan Streamlit","Bike sharing dashboard with Streamlit"],
];

export const icons: Record<string, string> = {"Excel": "microsoftexcel", "SharePoint": "microsoftsharepoint", "Power Automate": "powerautomate", "Power Apps": "powerapps", 'Python': 'python', 'PyTorch': 'pytorch', 'TensorFlow': 'tensorflow', 'Keras': 'keras', 'scikit-learn': 'scikitlearn', 'Pandas': 'pandas', 'NumPy': 'numpy', 'FastAPI': 'fastapi', 'PHP': 'php', 'Laravel': 'laravel', 'Next.js': 'nextjs', 'Tailwind CSS': 'tailwindcss', 'Canva': 'canva', 'Figma': 'figma', 'Power BI': 'powerbi'};
