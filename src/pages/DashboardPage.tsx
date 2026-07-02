import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ProjectCard from '../components/ProjectCard';
import LineChart from '../components/LineChart';
import DonutChart from '../components/DonutChart';
import ActivityFeed from '../components/ActivityFeed';
import Timeline from '../components/Timeline';
import RoleSelector from '../components/RoleSelector';
import {
  statsByRole,
  projects,
  monthlyRevenue,
  projectTypes,
  activities,
  timeline,
  roles,
  type UserRole,
} from '../data/mockData';

const roleHeadlines: Record<UserRole, { title: string; subtitle: string }> = {
  client: {
    title: 'Vos projets audiovisuels',
    subtitle: 'Suivez l avancement, consultez vos documents et partagez vos retours en temps reel.',
  },
  chef: {
    title: 'Pilotage de production',
    subtitle: 'Gerez les taches, la timeline et les ressources de vos projets en cours.',
  },
  agence: {
    title: 'Hub de collaboration',
    subtitle: 'Coordonnez les echanges entre clients, chefs de projet et equipes creatives.',
  },
  admin: {
    title: 'Centre de controle',
    subtitle: 'Supervisez les utilisateurs, les performances et l acces a la plateforme.',
  },
};

export default function DashboardPage() {
  const [activeRole, setActiveRole] = useState<UserRole>('chef');
  const [menuOpen, setMenuOpen] = useState(false);

  const currentRole = roles.find((r) => r.id === activeRole);
  const stats = statsByRole[activeRole];
  const headline = roleHeadlines[activeRole];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0e1a] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-[#007BFF]/15 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-32 top-1/4 h-[600px] w-[600px] rounded-full bg-[#7B1FA2]/15 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[#40E0D0]/10 blur-[100px]"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <Header
        activeRole={activeRole}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((prev) => !prev)}
      />

      <main className="relative mx-auto max-w-7xl px-4 pb-8 pt-24 sm:px-6 sm:pt-28">
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 sm:mb-12"
        >
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-[#00C9FF]/20 to-[#92FE9D]/20 px-3 py-1 text-xs font-semibold text-[#40E0D0]">
              Plateforme SaaS Audiovisuelle
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
              MVP en developpement
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="mb-3 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
                {headline.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
                {headline.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 sm:mt-8">
            <RoleSelector activeRole={activeRole} onRoleChange={setActiveRole} />
          </div>
          {currentRole && (
            <motion.p
              key={`desc-${activeRole}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-xs text-white/30 sm:text-sm"
            >
              {currentRole.description}
            </motion.p>
          )}
        </motion.section>

        <AnimatePresence mode="wait">
          <motion.section
            key={`stats-${activeRole}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8 grid grid-cols-2 gap-3 sm:mb-10 sm:gap-4 lg:grid-cols-4"
          >
            {stats.map((stat, i) => (
              <StatCard key={stat.id} stat={stat} index={i} />
            ))}
          </motion.section>
        </AnimatePresence>

        <section className="mb-8 grid gap-4 sm:mb-10 sm:gap-6 lg:grid-cols-2">
          <LineChart
            data={monthlyRevenue}
            title="Chiffre d affaires mensuel"
            subtitle="Evolution des prestations sur 6 mois (k EUR)"
          />
          <DonutChart
            data={projectTypes}
            title="Repartition par type"
            subtitle="Distribution des projets actifs"
          />
        </section>

        <section className="mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">Projets en cours</h3>
              <p className="text-sm text-white/50">Vos productions audiovisuelles actives</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              className="self-start rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#007BFF]/25 sm:self-auto"
            >
              Nouveau projet
            </motion.button>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </section>

        <section className="mb-8 grid gap-4 sm:mb-10 sm:gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Timeline items={timeline} />
          </div>
          <div className="lg:col-span-2">
            <ActivityFeed items={activities} />
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#007BFF]/10 via-[#7B1FA2]/10 to-[#40E0D0]/10 p-6 backdrop-blur-xl sm:p-8"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#007BFF]/20 blur-3xl" />
          <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                Pret a finaliser votre MVP ?
              </h3>
              <p className="max-w-md text-sm text-white/50">
                Authentification JWT, dashboards personnalises, Supabase, LiveKit et signature electronique — tout est pret a etre deploye.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,123,255,0.4)' }}
              whileTap={{ scale: 0.95 }}
              type="button"
              className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0a0e1a]"
            >
              Demarrer maintenant
            </motion.button>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
