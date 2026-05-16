interface ProjectData {
  title: string;
  overview: string;
  problem: string;
  users: string[];
  stack: string[];
  architecture: {
    description: string;
  };
  challenges: string[];
  solutions: string[];
  deployment: string;
  performance: string;
}

export const PROJECTS: Record<string, ProjectData> = {
  'ai-saas-dashboard': {
    title: 'AI SaaS Dashboard',
    overview:
      'Dashboard SaaS modern yang membantu tim mengelola workflow, menghasilkan insight otomatis, dan membuat keputusan berdasarkan data dengan autentikasi yang aman.',
    problem: 'Tim membutuhkan dashboard yang dapat menampilkan data besar secara cepat, tetap aman untuk beberapa tenant, dan mendukung laporan yang dapat dikustom.',
    users: ['Manajer produk', 'Analis data', 'Tim operasi'],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Postgres', 'Redis', 'GraphQL', 'Framer Motion'],
    architecture: {
      description: 'Aplikasi Next.js SSR dengan API Node.js, PostgreSQL sebagai penyimpanan utama, Redis caching, dan antrean worker untuk inference ML.',
    },
    challenges: [
      'Mengoptimalkan rendering dashboard untuk dataset besar',
      'Mengamankan data multi-tenant dan akses berbasis peran',
      'Mengintegrasikan inferensi ML realtime tanpa memblokir UI',
    ],
    solutions: [
      'Menerapkan paginasi server-side, virtualisasi, dan komponen memoized',
      'Membangun lapisan auth dengan JWT + role claims, dan row-level security di Postgres',
      'Menggunakan worker background dan WebSocket untuk hasil ML asynchronous',
    ],
    deployment: 'Layanan dikontainerkan di Kubernetes dengan autoscaling, worker inference terpisah, dan observability melalui Prometheus + Grafana.',
    performance: 'Caching API, CDN untuk aset statis, SSR untuk halaman penting, dan code-splitting untuk distribusi komponen.',
  },
  'crypto-analytics-dashboard': {
    title: 'Crypto Analytics Dashboard',
    overview: 'Platform analitik crypto dengan integrasi wallet, pelacakan pasar realtime, dan wawasan portofolio untuk investor profesional.',
    problem: 'Investor memerlukan tampilan portofolio realtime yang terpusat dan interaksi wallet yang aman.',
    users: ['Trader', 'Manajer portofolio', 'Developer blockchain'],
    stack: ['React', 'Next.js', 'Ethers.js', 'Postgres', 'Socket.io'],
    architecture: {
      description: 'Klien tersambung ke Socket.io untuk harga live, backend menggabungkan data on-chain dan off-chain, Postgres menyimpan portofolio pengguna.',
    },
    challenges: ['Menangani pembaruan harga yang sering', 'Interaksi wallet yang aman', 'Skalabilitas untuk banyak pengguna simultan'],
    solutions: ['Pembaruan batch, debouncing, dan diff update efisien di UI', 'Menggunakan EIP-712 dan nonce untuk penandatanganan aman', 'Skala horizontal untuk agregator harga dan cache dataset panas'],
    deployment: 'Fungsi serverless untuk ingestion harga, frontend kontainer di belakang CDN, dan node API autoscaled.',
    performance: 'Delta update via websockets, normalisasi state yang rapi, dan selector memoized.',
  },
  'web3-wallet-connect-dapp': {
    title: 'Web3 Wallet Connect dApp',
    overview:
      'Aplikasi Web3 untuk autentikasi wallet, interaksi smart contract, dan manajemen transaksi blockchain yang terjamin aman.',
    problem: 'Pengguna membutuhkan dApp yang mudah dipakai, terkoneksi dengan wallet, dan aman untuk transaksi on-chain.',
    users: ['Pengguna crypto', 'Pengembang dApp', 'Tim produk blockchain'],
    stack: ['Solidity', 'Web3', 'Next.js', 'Ethers.js'],
    architecture: {
      description: 'Frontend Next.js terhubung ke wallet provider, backend ringan untuk validasi transaksi, dan smart contract untuk logika on-chain.',
    },
    challenges: ['Menyederhanakan flow wallet connect', 'Menjaga keamanan kunci dan sign request', 'Memberikan feedback real-time ke pengguna'],
    solutions: ['Integrasi wallet connect responsif', 'Validasi transaksi di backend dan client', 'UI feedback yang jelas untuk proses sign dan konfirmasi'],
    deployment: 'Dijalankan sebagai aplikasi statis/SSR dengan backend API ringan, memanfaatkan CDN untuk aset dan provider wallet yang handal.',
    performance: 'Render cepat dengan caching resource dan prefetch data wallet untuk pengalaman pengguna tinggi.',
  },
  'fullstack-task-management-app': {
    title: 'Fullstack Task Management App',
    overview:
      'Platform manajemen tugas tim lengkap dengan dashboard operasional, integrasi API, dan pembaruan realtime untuk kolaborasi efektif.',
    problem: 'Tim membutuhkan sistem terpusat untuk tugas, prioritas, dan pelacakan progres dengan update real-time.',
    users: ['Tim proyek', 'Manajer produk', 'Pengembang'],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    architecture: {
      description: 'Aplikasi fullstack dengan frontend React, API Node.js, dan database Postgres untuk sinkronisasi tugas dan status real-time.',
    },
    challenges: ['Sinkronisasi state tim', 'Penyimpanan data tugas yang konsisten', 'Notifikasi update real-time'],
    solutions: ['API terstruktur untuk operasi tugas', 'Penggunaan transaksi DB dan cache ringan', 'WebSocket / polling untuk status terkini'],
    deployment: 'Dijalankan di platform container dengan database Postgres, API autoscaled, dan CDN untuk frontend.',
    performance: 'Optimisasi query database, code-splitting, dan caching UI untuk dashboard yang responsif.',
  },
};

export const LATEST_REPOS = [
  { name: 'ai-saas-dashboard', desc: 'Dashboard SaaS lengkap dengan pipeline inferensi ML', url: 'https://github.com/' },
  { name: 'crypto-analytics', desc: 'Mesin analitik crypto realtime dan dashboard bisnis', url: 'https://github.com/' },
  { name: 'wallet-connect-dapp', desc: 'Aplikasi Web3 dengan koneksi wallet aman', url: 'https://github.com/' },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS[slug] || null;
}
