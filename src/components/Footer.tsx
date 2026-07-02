import { motion } from 'framer-motion';

const footerLinks = {
  plateforme: ['Fonctionnalites', 'Tarifs', 'Integrations', 'API'],
  ressources: ['Documentation', 'Blog', 'Tutoriels', 'Support'],
  legal: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
};

const socials = [
  { name: 'LinkedIn', href: '/', color: '#007BFF' },
  { name: 'Instagram', href: '/', color: '#7B1FA2' },
  { name: 'YouTube', href: '/', color: '#FF0000' },
  { name: 'Twitter', href: '/', color: '#40E0D0' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#007BFF]/5" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mb-4 flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]">
                <span className="text-xs font-black text-white">3C</span>
              </div>
              <span className="text-lg font-bold text-white">3C Studio</span>
            </motion.div>
            <p className="mb-4 max-w-xs text-sm leading-relaxed text-white/40">
              Plateforme SaaS audiovisuelle pour gerer vos prestations, collaborateurs et livrables en un seul endroit.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-bold text-white/60 transition-colors hover:border-white/20 hover:text-white"
                  style={{ ['--hover-color' as string]: social.color }}
                  aria-label={social.name}
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="/"
                      whileHover={{ x: 4, color: '#40E0D0' }}
                      className="inline-block text-sm text-white/40 transition-colors hover:text-[#40E0D0]"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
        >
          <p className="text-xs text-white/30 sm:text-sm">
            2026 3C Studio. Tous droits reserves. Propulse par Replit.
          </p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs text-white/40">Tous les systemes operationnels</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
