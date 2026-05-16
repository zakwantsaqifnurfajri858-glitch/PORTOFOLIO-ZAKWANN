import Link from 'next/link';
import SectionHeading from '../../../components/SectionHeading';
import { getProjectBySlug, PROJECTS } from '../../../lib/projects';

export function generateStaticParams() {
  return Object.keys(PROJECTS).map((slug) => ({ slug }));
}

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24">
        <p className="text-center text-slate-400">Proyek tidak ditemukan.</p>
        <div className="mt-6 text-center">
          <Link href="/">Kembali ke beranda</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading title={project.title} subtitle="Studi kasus dan penjelasan teknis" />

      <section className="mt-8 space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">Ringkasan</h3>
          <p className="mt-2 text-slate-300">{project.overview}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
            <h4 className="text-sm uppercase text-slate-400">Tantangan</h4>
            <p className="mt-2 text-slate-300">{project.problem}</p>

            <h4 className="mt-4 text-sm uppercase text-slate-400">Pengguna target</h4>
            <ul className="mt-2 list-inside list-disc text-slate-300">
              {project.users.map((u: string) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
            <h4 className="text-sm uppercase text-slate-400">Arsitektur sistem</h4>
            <p className="mt-2 text-slate-300">{project.architecture.description}</p>

            <h4 className="mt-4 text-sm uppercase text-slate-400">Teknologi</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((s: string) => (
                <span key={s} className="rounded-full bg-slate-900/80 px-3 py-1 text-xs text-slate-300">{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h4 className="text-lg font-semibold text-white">Tantangan teknis & solusi</h4>
          <div className="mt-4 grid gap-4">
            {project.challenges.map((c: string, idx: number) => (
              <div key={c} className="rounded-2xl border border-white/6 bg-slate-950/80 p-4">
                <p className="text-sm font-semibold text-slate-200">Tantangan</p>
                <p className="mt-1 text-slate-300">{c}</p>
                <p className="mt-2 text-sm font-semibold text-slate-200">Solusi</p>
                <p className="mt-1 text-slate-300">{project.solutions[idx] || 'Applied standard engineering best practices.'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
          <h4 className="text-lg font-semibold text-white">Deployment & performa</h4>
          <p className="mt-2 text-slate-300">{project.deployment}</p>
          <p className="mt-2 text-slate-300">Catatan performa: {project.performance}</p>
        </div>

        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-slate-400">← Kembali ke portofolio</Link>
          <a href="#contact" className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white">Hubungi untuk diskusi proyek</a>
        </div>
      </section>
    </main>
  );
}
