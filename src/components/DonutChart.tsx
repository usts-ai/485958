import { motion } from 'framer-motion';
import type { ChartPoint } from '../data/mockData';

interface DonutChartProps {
  data: ChartPoint[];
  title: string;
  subtitle: string;
}

const COLORS = ['#007BFF', '#7B1FA2', '#40E0D0', '#00C9FF', '#92FE9D'];

export default function DonutChart({ data, title, subtitle }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = data.map((d, i) => {
    const pct = d.value / total;
    const dash = pct * circumference;
    const segment = {
      ...d,
      color: COLORS[i % COLORS.length],
      dash,
      offset: -offset,
      pct: Math.round(pct * 100),
    };
    offset += dash;
    return segment;
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-white/50">{subtitle}</p>
      </div>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative h-36 w-36 shrink-0 sm:h-40 sm:w-40">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
            {segments.map((seg, i) => (
              <motion.circle
                key={seg.label}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${seg.dash} ${circumference}`}
                strokeDashoffset={seg.offset}
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={{ strokeDasharray: `${seg.dash} ${circumference}` }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.8, ease: 'easeOut' }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{total}</span>
            <span className="text-xs text-white/40">projets</span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-[140px]">
          {segments.map((seg) => (
            <motion.div
              key={seg.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                <span className="text-sm text-white/70">{seg.label}</span>
              </div>
              <span className="text-sm font-semibold text-white">{seg.pct}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
