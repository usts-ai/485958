import { motion } from 'framer-motion';
import type { ActivityItem } from '../data/mockData';

interface ActivityFeedProps {
  items: ActivityItem[];
}

export default function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <h3 className="mb-1 text-lg font-semibold text-white">Activite recente</h3>
      <p className="mb-5 text-sm text-white/50">Dernieres actions sur la plateforme</p>
      <div className="space-y-4">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4 }}
            className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/5"
          >
            <div className="relative shrink-0">
              <img
                src={item.avatar}
                alt={item.user}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0a0e1a] bg-emerald-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white/80">
                <span className="font-semibold text-white">{item.user}</span>{' '}
                {item.action}
              </p>
              <p className="mt-0.5 truncate text-xs text-[#40E0D0]">{item.project}</p>
              <p className="mt-1 text-xs text-white/30">{item.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
