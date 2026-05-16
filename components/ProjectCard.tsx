import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  features: string[];
  tags: string[];
  liveUrl: string;
  repoUrl: string;
}

export default function ProjectCard({ title, description, features, tags, liveUrl, repoUrl }: ProjectCardProps) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-2xl"
    >
      <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 shadow-inner shadow-slate-950/30">
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-5 text-slate-400">
          <div className="flex h-full w-full flex-col justify-between rounded-[1.75rem] bg-gradient-to-b from-slate-900/95 via-slate-850/90 to-slate-950/90 p-6 shadow-inner">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Tangkapan layar produksi</p>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <div>
                <p className="text-lg font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-500">Pengalaman web enterprise yang nyata</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800/80 text-slate-300 shadow-lg shadow-slate-950/50">
                ↗
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <div className="mt-5 grid gap-3 text-sm text-slate-300">
        {features.map((feature) => (
          <div key={feature} className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
            {feature}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-900/90 px-3 py-1 text-xs text-slate-300">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-6 grid gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-indigo-500/15 px-5 py-3 text-sm font-medium text-indigo-200 hover:border-indigo-400/50 hover:bg-indigo-500/20">
            Demo
          </a>
          <a href={repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
            GitHub
          </a>
          <a href={`/projects/${slug}`} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
            Studi kasus
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/6 bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Technical details</p>
            <div className="mt-3 grid gap-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Authentication</span>
                <span className="font-semibold text-slate-200">JWT + OAuth</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>API</span>
                <span className="font-semibold text-slate-200">REST + GraphQL</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Database</span>
                <span className="font-semibold text-slate-200">Postgres + Redis</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Realtime</span>
                <span className="font-semibold text-slate-200">WebSockets / Pusher</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/6 bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Live snapshot</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1">
                <div className="h-10 w-full rounded-lg bg-gradient-to-r from-rose-500/40 via-amber-400/30 to-cyan-400/20" />
                <p className="mt-2 text-xs text-slate-400">Active users · conversions · latency</p>
              </div>
              <div className="w-16 text-right">
                <p className="text-sm font-semibold text-white">1.2k</p>
                <p className="text-xs text-slate-400">users</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/6 bg-slate-950/80 p-4 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Transaksi terbaru</p>
          <table className="mt-3 w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400">
                <th className="py-2">User</th>
                <th className="py-2">Action</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Alex • <span className="text-slate-400">PM</span></td>
                <td className="py-2">Subscription</td>
                <td className="py-2">$49</td>
                <td className="py-2 text-emerald-400">Completed</td>
              </tr>
              <tr className="bg-slate-900/50">
                <td className="py-2">Chen • <span className="text-slate-400">Engineer</span></td>
                <td className="py-2">Payment</td>
                <td className="py-2">$199</td>
                <td className="py-2 text-amber-300">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.article>
  );
}
