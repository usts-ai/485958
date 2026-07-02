import { motion } from 'framer-motion';
import type { ChartPoint } from '../data/mockData';

interface LineChartProps {
  data: ChartPoint[];
  title: string;
  subtitle: string;
}

export default function LineChart({ data, title, subtitle }: LineChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const width = 100;
  const height = 60;
  const padding = 4;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.value / max) * (height - padding * 2);
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-white/50">{subtitle}</p>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-40 w-full sm:h-48" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C9FF" />
              <stop offset="100%" stopColor="#92FE9D" />
            </linearGradient>
            <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#007BFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#007BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={areaPath}
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          {points.map((p, i) => (
            <motion.circle
              key={p.label}
              cx={p.x}
              cy={p.y}
              r="1.5"
              fill="#40E0D0"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            />
          ))}
        </svg>
        <div className="mt-2 flex justify-between">
          {data.map((d) => (
            <span key={d.label} className="text-[10px] text-white/40 sm:text-xs">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
