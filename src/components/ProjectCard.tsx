import { motion } from 'framer-motion';
import type { ProjectItem } from '../data/mockData';
import { statusColors, statusLabels } from '../data/mockData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <div className="relative h-40 overflow-hidden sm:h-44">
        <motion.img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent" />
        <span
          className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white backdrop-blur-md"
          style={{ backgroundColor: `${statusColors[project.status]}33`, border: `1px solid ${statusColors[project.status]}66` }}
        >
          {statusLabels[project.status]}
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-md">
          {project.type}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <h4 className="mb-1 line-clamp-1 text-base font-semibold text-white sm:text-lg">{project.title}</h4>
        <p className="mb-4 text-sm text-white/50">{project.client}</p>
        <div className="mb-3">
          <div className="mb-1.5 flex justify-between text-xs text-white/50">
            <span>Progression</span>
            <span className="font-semibold text-[#40E0D0]">{project.progress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
              initial={{ width: 0 }}
              animate={{ width: `${project.progress}%` }}
              transition={{ delay: 0.4 + index * 0.1, duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-white/40 sm:text-sm">
          <span>{project.deadline}</span>
          <span className="font-medium text-white/60">{project.budget}</span>
        </div>
      </div>
    </motion.article>
  );
}
