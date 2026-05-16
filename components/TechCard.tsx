import { motion } from 'framer-motion';

interface TechCardProps {
  label: string;
  accent: string;
}

export default function TechCard({ label, accent }: TechCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft backdrop-blur-xl"
    >
      <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${accent} text-lg font-semibold text-white shadow-glow`}> 
        {label[0]}
      </div>
      <p className="text-sm font-semibold text-slate-100">{label}</p>
    </motion.div>
  );
}
