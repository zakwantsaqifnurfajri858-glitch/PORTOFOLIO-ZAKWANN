import { motion } from 'framer-motion';

interface TimelineItemProps {
  title: string;
  date: string;
  description: string;
}

export default function TimelineItem({ title, date, description }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl"
    >
      <div className="absolute left-0 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-indigo-400 shadow-glow" />
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{date}</p>
      <h4 className="mt-3 text-lg font-semibold text-slate-100">{title}</h4>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
    </motion.div>
  );
}
