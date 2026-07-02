import { motion } from 'framer-motion';
import type { TimelineItem } from '../data/mockData';

interface TimelineProps {
  items: TimelineItem[];
}

const statusStyles = {
  done: { dot: 'bg-emerald-400', line: 'bg-emerald-400/30', text: 'text-emerald-400' },
  active: { dot: 'bg-[#007BFF]', line: 'bg-[#007BFF]/30', text: 'text-[#007BFF]' },
  upcoming: { dot: 'bg-white/20', line: 'bg-white/10', text: 'text-white/40' },
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <h3 className="mb-1 text-lg font-semibold text-white">Timeline du projet</h3>
      <p className="mb-6 text-sm text-white/50">Etapes cles et jalons</p>
      <div className="relative space-y-0">
        {items.map((item, i) => {
          const style = statusStyles[item.status];
          const isLast = i === items.length - 1;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="relative flex gap-4 pb-6"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  className={`relative z-10 h-3.5 w-3.5 rounded-full ${style.dot}`}
                  animate={item.status === 'active' ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {item.status === 'active' && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#007BFF]/40" />
                  )}
                </motion.div>
                {!isLast && <div className={`mt-1 w-0.5 flex-1 ${style.line}`} />}
              </div>
              <div className="min-w-0 flex-1 -mt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-semibold text-white sm:text-base">{item.title}</h4>
                  <span className={`text-xs font-medium ${style.text}`}>{item.date}</span>
                </div>
                <p className="mt-1 text-xs text-white/50 sm:text-sm">{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
