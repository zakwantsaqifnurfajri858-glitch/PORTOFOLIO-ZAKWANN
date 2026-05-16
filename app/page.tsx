'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import TechCard from '../components/TechCard';
import ProjectCard from '../components/ProjectCard';
import TimelineItem from '../components/TimelineItem';
import SocialLink from '../components/SocialLink';
import { LATEST_REPOS } from '../lib/projects';

const heroContacts = [
  {
    icon: '✉️',
    label: 'Email',
    detail: 'zakwantsaqifnurfajri858@gmail.com',
    href: 'mailto:zakwantsaqifnurfajri858@gmail.com',
  },
  {
    icon: '📞',
    label: 'Telepon',
    detail: '+62 858-0859-3153',
    href: 'tel:+6285808593153',
  },
];

const techs = [
  { label: 'HTML', accent: 'bg-orange-500' },
  { label: 'CSS', accent: 'bg-sky-500' },
  { label: 'JavaScript', accent: 'bg-amber-400' },
  { label: 'TypeScript', accent: 'bg-blue-500' },
  { label: 'React', accent: 'bg-sky-400' },
  { label: 'Next.js', accent: 'bg-slate-500' },
  { label: 'Tailwind CSS', accent: 'bg-cyan-500' },
  { label: 'Node.js', accent: 'bg-emerald-500' },
  { label: 'PostgreSQL', accent: 'bg-sky-700' },
  { label: 'Solidity', accent: 'bg-violet-500' },
  { label: 'GitHub', accent: 'bg-slate-700' },
];

const projects = [
  {
    title: 'AI SaaS Dashboard',
    description:
      'Dashboard SaaS modern dengan alur autentikasi, integrasi data realtime, dan modul insight untuk pengambilan keputusan bisnis.',
    features: ['Sistem autentikasi pengguna', 'Insight AI otomatis', 'Widget yang dapat disesuaikan', 'UI responsif untuk dashboard'],
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'AI'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
  },
  {
    title: 'Crypto Analytics Dashboard',
    description:
      'Platform analitik crypto profesional dengan integrasi wallet, data pasar realtime, dan ringkasan portofolio untuk investor.',
    features: ['Koneksi wallet aman', 'Grafik harga live', 'Analisis portofolio', 'Notifikasi pasar'],
    tags: ['React', 'Web3', 'Chart.js', 'Node.js'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
  },
  {
    title: 'Web3 Wallet Connect dApp',
    description:
      'Aplikasi Web3 untuk autentikasi wallet, interaksi smart contract, dan manajemen transaksi blockchain yang terjamin aman.',
    features: ['Autentikasi wallet', 'Panggilan smart contract', 'Riwayat transaksi', 'UX modern'],
    tags: ['Solidity', 'Web3', 'Next.js', 'Ethers.js'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
  },
  {
    title: 'Fullstack Task Management App',
    description:
      'Platform manajemen tugas tim lengkap dengan dashboard operasional, integrasi API, dan pembaruan realtime untuk kolaborasi efektif.',
    features: ['Akses berbasis peran', 'Pembaruan realtime', 'Integrasi API', 'Analitik dashboard'],
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/',
  },
];

const journey = [
  {
    date: '2024 - Sekarang',
    title: 'Membangun produk frontend dan Web3',
    description:
      'Menyelesaikan aplikasi dan dashboard berkelas enterprise dengan arsitektur yang mudah dipelihara dan pengalaman pengguna yang kuat.',
  },
  {
    date: '2023 - Freelance',
    title: 'Pengembangan produk jarak jauh untuk startup',
    description:
      'Merancang dan mengirimkan fitur SaaS, halaman landing, dan integrasi Web3 untuk klien internasional dan tim remote.',
  },
  {
    date: '2022 - Kontribusi Open Source',
    title: 'Kontribusi pada tooling developer',
    description:
      'Meningkatkan library UI dan alur kerja developer melalui kontribusi publik dan penyempurnaan sistem frontend.',
  },
  {
    date: '2021 - Pertumbuhan',
    title: 'Memperdalam pengembangan web modern',
    description:
      'Fokus pada performa, aksesibilitas, desain responsif, dan arsitektur frontend siap produksi.',
  },
];

const socials = [
  { label: 'Email', href: 'mailto:zakwantsaqifnurfajri858@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Twitter/X', href: 'https://twitter.com/' },
];

const credibilityItems = [
  {
    title: 'Aktivitas GitHub',
    value: 'Pengembangan aktif',
    detail:
      'Memelihara repositori, merilis fitur, dan kontribusi open-source dengan fokus pada kualitas kode produksi.',
    stats: [
      { label: 'Repositori', value: '45+' },
      { label: 'Commit', value: '1200+' },
    ],
  },
  {
    title: 'Open source',
    value: 'Kontribusi komunitas',
    detail:
      'Meningkatkan library, tooling, dan integrasi blockchain untuk proyek publik dengan standar kode profesional.',
    stats: [
      { label: 'PR', value: '30+' },
      { label: 'Bintang', value: '150+' },
    ],
  },
];

const currentlyLearning = ['UX berbasis AI', 'Keamanan Solidity', 'API serverless', 'Next.js App Router'];

export default function Home() {
  return (
    <main className="relative overflow-hidden pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-gradient opacity-80" />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-sm text-slate-300 sm:px-8">
          <div className="flex items-center gap-4">
            <a href="#home" className="text-lg font-semibold tracking-wide text-white">Zakwan Dev</a>
            <div className="hidden items-center gap-2 rounded-full bg-emerald-900/10 px-3 py-1 text-xs text-emerald-300 md:flex">
              <span className="text-emerald-400">🟢</span>
              <span>🟢 Siap Freelance</span>
              <span className="mx-2 text-emerald-400">•</span>
              <span>🟢 Siap Remote</span>
            </div>
          </div>
          <div className="hidden gap-8 md:flex">
            {[
              { label: 'Beranda', href: '#home' },
              { label: 'Proyek', href: '#projects' },
              { label: 'Keahlian', href: '#skills' },
              { label: 'Tentang', href: '#about' },
              { label: 'Perjalanan', href: '#journey' },
              { label: 'Kredibilitas', href: '#credibility' },
              { label: 'Kontak', href: '#contact' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="rounded-full border border-indigo-400/20 bg-white/5 px-4 py-2 text-sm text-indigo-200 transition hover:border-indigo-300/30 hover:bg-indigo-500/10">
            Ayo diskusi
          </a>
        </nav>
      </header>

      <section id="home" className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 pt-16 pb-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-300">
            Frontend & Web3 Developer
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl">
            Membangun aplikasi frontend, fullstack, dan Web3 yang siap production.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Saya mengembangkan aplikasi modern dan scalable dengan fokus pada performa, pengalaman pengguna, dan keamanan. Portofolio ini menampilkan solusi dashboard, integrasi API, arsitektur yang dapat diskalakan, dan alur autentikasi yang siap produksi.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {heroContacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="group rounded-3xl border border-white/10 bg-slate-950/90 p-5 transition hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-indigo-500/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-lg text-indigo-200">
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{contact.label}</p>
                    <p className="mt-2 text-sm font-semibold text-white group-hover:text-indigo-200">{contact.detail}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-glow shadow-indigo-500/30 transition hover:bg-indigo-400">
              Lihat Proyek
            </a>
            <a href="mailto:zakwantsaqifnurfajri858@gmail.com" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10">
              Diskusi Projek
            </a>
            <a href="tel:+6285808593153" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-indigo-400/30 hover:bg-indigo-500/10">
              Hubungi Saya
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/75 px-4 py-2 text-sm text-slate-300">
            <span className="text-indigo-300">⚡</span>
            Siap untuk freelance dan remote work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -left-10 top-[-14%] h-52 w-52 rounded-full bg-indigo-500/12 blur-3xl" />
          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/95 p-8 shadow-soft">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-400 via-cyan-300 to-slate-400 opacity-80" />
            <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/95 p-8 shadow-xl shadow-slate-950/30">
              <div className="mb-8 flex items-center justify-between gap-4 rounded-3xl bg-slate-950/80 p-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Profil unggulan</p>
                  <p className="mt-2 text-3xl font-semibold text-white">Zakwan</p>
                </div>
                <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-indigo-500 via-slate-700 to-slate-900 shadow-glow" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {['Sistem desain', 'Aplikasi responsif', 'Produk Web3', 'Performa tinggi'].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Teknologi" subtitle="Teknologi modern untuk aplikasi yang cepat, aman, dan scalable." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {techs.map((tech) => (
            <TechCard key={tech.label} label={tech.label} accent={tech.accent} />
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Proyek" subtitle="Solusi aplikasi yang dibuat untuk kebutuhan bisnis dan skala produksi." />
        <div className="mt-12 grid gap-8 xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Tentang" subtitle="Developer modern dengan pengalaman membangun aplikasi frontend, fullstack, dan Web3." />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.85fr] lg:items-start">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl">
            <p className="text-lg leading-8 text-slate-300">
              Saya membangun aplikasi yang scalable dan terstruktur dengan fokus pada performa, pengalaman pengguna, serta implementasi teknis yang dapat dipertanggungjawabkan.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Setiap proyek dirancang untuk menjadi solusi produksi, lengkap dengan autentikasi, API integration, dashboard responsif, dan arsitektur yang mudah dikelola.
            </p>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-slate-200 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Keahlian</p>
              <ul className="mt-5 space-y-3 text-slate-300">
                <li>Sistem frontend dan Web3 siap produksi</li>
                <li>Dashboard SaaS responsif dan data-driven</li>
                <li>Arsitektur produk API-driven yang terjaga</li>
                <li>Desain aksesibel dan responsif untuk pengguna</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-slate-200 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Nilai</p>
              <ul className="mt-5 space-y-3 text-slate-300">
                <li>Komunikasi teknis yang jelas dan proses yang dapat diandalkan</li>
                <li>Solusi digital yang mendukung tujuan bisnis nyata</li>
                <li>Bangunan aplikasi fokus pada performa dan stabilitas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Perjalanan" subtitle="Perkembangan karier dan kontribusi teknis nyata yang sedang berlangsung." />
        <div className="mt-12 grid gap-6">
          {journey.map((item) => (
            <TimelineItem key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section id="credibility" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Kredibilitas" subtitle="Aktivitas teknis, kontribusi GitHub, dan fokus pengembangan saat ini." />
        <div className="mt-12 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {credibilityItems.map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.title}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                <p className="mt-4 text-slate-300">{item.detail}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 text-slate-200">
                  {item.stats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl bg-slate-900/80 p-4">
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Sedang dipelajari</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {currentlyLearning.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/85 p-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-slate-950/85 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Kesiapan kerja</p>
              <p className="mt-4 text-slate-200">Terbuka untuk freelance dan remote work dengan fokus pada pengalaman web premium dan produk yang dapat tumbuh.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="engineering" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Engineering" subtitle="Pendekatan teknis, arsitektur, dan kesiapan produksi." />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-sm uppercase text-slate-400">Proses pengembangan</h4>
            <ul className="mt-4 list-inside list-disc text-slate-300">
              <li>Iterasi produk dengan fokus hasil dan metrik yang terukur</li>
              <li>Codebase TypeScript, linting, dan typing ketat untuk maintainability</li>
              <li>Otomatisasi tes dan pipeline CI untuk rilis yang lebih aman</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-sm uppercase text-slate-400">Performa & skalabilitas</h4>
            <ul className="mt-4 list-inside list-disc text-slate-300">
              <li>SSR untuk halaman utama, CDN untuk aset statis, dan code-splitting</li>
              <li>API caching dengan Redis dan worker background untuk beban berat</li>
              <li>Skalabilitas horizontal dengan kontainer dan autoscaling</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-sm uppercase text-slate-400">Autentikasi & API</h4>
            <ul className="mt-4 list-inside list-disc text-slate-300">
              <li>OAuth + JWT untuk keamanan sesi dan manajemen hak akses</li>
              <li>Endpoint REST dan GraphQL dengan rate-limiting dan monitoring</li>
              <li>Protected routes dan pengecekan otorisasi di server</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
            <h4 className="text-sm uppercase text-slate-400">Arsitektur API</h4>
            <p className="mt-2 text-slate-300">Mendesain API untuk keandalan: pemisahan read/write service, lapisan caching, dan background processing untuk pekerjaan panjang. Telemetri dan log terstruktur mempercepat diagnosa produksi.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
            <h4 className="text-sm uppercase text-slate-400">Alur deployment</h4>
            <p className="mt-2 text-slate-300">Docker, CI builds, canary deploy, dan infrastruktur sebagai kode. Observability dengan Prometheus, Grafana, dan Sentry untuk pemantauan error.</p>
          </div>
        </div>
      </section>

      <section id="github" className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <SectionHeading title="GitHub" subtitle="Aktivitas repositori dan kontribusi open-source yang nyata." />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase text-slate-400">Snapshot kontribusi</p>
            <div className="mt-4 grid gap-2">
              <div className="h-24 w-full rounded-lg bg-gradient-to-br from-slate-900 to-slate-800" />
              <p className="text-sm text-slate-300">Aktivitas terbaru pada repositori dan kontribusi open-source.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
            <p className="text-sm uppercase text-slate-400">Repo terbaru</p>
            <div className="mt-4 grid gap-3">
              {LATEST_REPOS.map((r) => (
                <a key={r.name} href={r.url} className="rounded-2xl border border-white/6 bg-slate-950/80 p-4 text-slate-300 hover:border-indigo-400/30" target="_blank" rel="noreferrer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{r.name}</p>
                      <p className="text-sm text-slate-400">{r.desc}</p>
                    </div>
                    <div className="text-xs text-slate-400">Terbaru</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <SectionHeading title="Kontak" subtitle="Membahas proyek yang siap diproduksi dan dikirim dengan cepat." />
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl">
            <p className="text-lg leading-8 text-slate-300">
              Saya terbuka untuk freelance, remote, dan peluang kerja sama jangka panjang. Jika Anda mencari developer yang memahami arsitektur modern dan pengalaman pengguna, mari diskusikan detail proyek Anda.
            </p>
            <div className="mt-10 space-y-4 text-sm text-slate-300">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-indigo-400/30 hover:bg-indigo-500/10">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Email</p>
                <a href="mailto:zakwantsaqifnurfajri858@gmail.com" className="mt-2 block text-sm font-semibold text-white">zakwantsaqifnurfajri858@gmail.com</a>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-indigo-400/30 hover:bg-indigo-500/10">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Telepon</p>
                <a href="tel:+6285808593153" className="mt-2 block text-sm font-semibold text-white">+62 858-0859-3153</a>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-indigo-400/30 hover:bg-indigo-500/10">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Sosial</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {socials.map((item) => (
                    <SocialLink key={item.label} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <form className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft backdrop-blur-xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Nama</span>
                <input type="text" placeholder="Nama Anda" className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/10" />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Email</span>
                <input type="email" placeholder="anda@domain.com" className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/10" />
              </label>
            </div>
            <label className="mt-6 flex flex-col gap-2 text-sm text-slate-300">
              <span>Pesan</span>
              <textarea rows={5} placeholder="Jelaskan proyek atau peluang Anda" className="min-h-[160px] rounded-[1.75rem] border border-white/10 bg-slate-900/90 px-4 py-4 text-slate-100 outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/10" />
            </label>
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-glow shadow-indigo-500/30 transition hover:bg-indigo-400">
              Kirim pesan
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/70 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-sm text-slate-500 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p>© 2026 Zakwan Dev. Portofolio ini dibuat untuk memberi kesan profesional dan kepercayaan kerja.</p>
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <a href="mailto:zakwantsaqifnurfajri858@gmail.com" className="transition hover:text-white">✉️ zakwantsaqifnurfajri858@gmail.com</a>
              <a href="tel:+6285808593153" className="transition hover:text-white">📞 +62 858-0859-3153</a>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            {socials.slice(1).map((item) => (
              <SocialLink key={item.label} {...item} />
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
