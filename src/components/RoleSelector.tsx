import { motion } from 'framer-motion';
import type { UserRole } from '../data/mockData';
import { roles } from '../data/mockData';

interface RoleSelectorProps {
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export default function RoleSelector({ activeRole, onRoleChange }: RoleSelectorProps) {
  return (
    <div className="relative">
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl scrollbar-hide sm:gap-1.5">
        {roles.map((role) => {
          const isActive = activeRole === role.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => onRoleChange(role.id)}
              className="relative shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {isActive && (
                <motion.div
                  layoutId="role-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className={`relative z-10 ${isActive ? 'text-white' : 'text-white/50 hover:text-white/80'}`}>
                {role.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
