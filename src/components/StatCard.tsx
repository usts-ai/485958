import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import type { StatItem } from '../data/mockData';

interface StatCardProps {
  stat: StatItem;
  index: number;
}

export default function StatCard({ stat, index }: StatCardProps) {
  const isPositive = stat.trend >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#007BFF]/20 to-[#7B1FA2]/20 blur-2xl transition-all duration-500 group-hover:scale-150" />
      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50 sm:text-sm">
        {stat.label}
      </p>
      <p className="mb-3 text-3xl font-bold text-white sm:text-4xl">
        <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.suffix === '%' && stat.value < 100 && stat.value % 1 !== 0 ? 1 : 0} />
      </p>
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
            isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
          }`}
        >
          {isPositive ? '+' : ''}
          {stat.trend}
          {stat.suffix === '%' ? ' pts' : '%'}
        </span>
        <span className="text-xs text-white/40">{stat.trendLabel}</span>
      </div>
    </motion.div>
  );
}
