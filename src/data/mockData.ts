export type UserRole = 'client' | 'chef' | 'agence' | 'admin';

export interface RoleInfo {
  id: UserRole;
  label: string;
  description: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  trend: number;
  trendLabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  status: 'en_cours' | 'revision' | 'livre' | 'planifie';
  progress: number;
  deadline: string;
  budget: string;
  image: string;
  type: string;
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  project: string;
  time: string;
  avatar: string;
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface TimelineItem {
  id: string;
  title: string;
  date: string;
  status: 'done' | 'active' | 'upcoming';
  description: string;
}

export const roles: RoleInfo[] = [
  {
    id: 'client',
    label: 'Client',
    description: 'Projets, documents et retours',
  },
  {
    id: 'chef',
    label: 'Chef de projet',
    description: 'Taches, timeline et ressources',
  },
  {
    id: 'agence',
    label: 'Agence',
    description: 'Collaboration et echanges',
  },
  {
    id: 'admin',
    label: 'Administrateur',
    description: 'Utilisateurs et statistiques',
  },
];

export const statsByRole: Record<UserRole, StatItem[]> = {
  client: [
    { id: '1', label: 'Projets actifs', value: 4, trend: 12, trendLabel: 'ce mois' },
    { id: '2', label: 'Documents recus', value: 28, trend: 8, trendLabel: 'cette semaine' },
    { id: '3', label: 'Retours en attente', value: 3, trend: -2, trendLabel: 'vs semaine derniere' },
    { id: '4', label: 'Taux de satisfaction', value: 96, suffix: '%', trend: 4, trendLabel: 'global' },
  ],
  chef: [
    { id: '1', label: 'Taches en cours', value: 18, trend: 5, trendLabel: 'aujourd hui' },
    { id: '2', label: 'Projets supervises', value: 7, trend: 2, trendLabel: 'ce trimestre' },
    { id: '3', label: 'Ressources assignees', value: 24, trend: 0, trendLabel: 'equipe' },
    { id: '4', label: 'Respect des delais', value: 89, suffix: '%', trend: 6, trendLabel: 'moyenne' },
  ],
  agence: [
    { id: '1', label: 'Clients actifs', value: 32, trend: 15, trendLabel: 'ce mois' },
    { id: '2', label: 'Projets en collaboration', value: 14, trend: 3, trendLabel: 'en cours' },
    { id: '3', label: 'Echanges ce mois', value: 156, trend: 22, trendLabel: 'messages' },
    { id: '4', label: 'Taux de conversion', value: 34, suffix: '%', trend: 7, trendLabel: 'pipeline' },
  ],
  admin: [
    { id: '1', label: 'Utilisateurs actifs', value: 248, trend: 18, trendLabel: 'ce mois' },
    { id: '2', label: 'Projets totaux', value: 89, trend: 11, trendLabel: 'plateforme' },
    { id: '3', label: 'Sessions actives', value: 42, trend: 9, trendLabel: 'maintenant' },
    { id: '4', label: 'Disponibilite', value: 99.8, suffix: '%', trend: 0.2, trendLabel: 'uptime' },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: '1',
    title: 'Campagne publicitaire Luxe Mode',
    client: 'Maison Celeste',
    status: 'en_cours',
    progress: 72,
    deadline: '15 Juil. 2026',
    budget: '45 000 EUR',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9badae65?w=600&h=400&fit=crop',
    type: 'Video',
  },
  {
    id: '2',
    title: 'Documentaire Corporate Tech',
    client: 'Nova Industries',
    status: 'revision',
    progress: 88,
    deadline: '28 Juil. 2026',
    budget: '32 000 EUR',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b9?w=600&h=400&fit=crop',
    type: 'Documentaire',
  },
  {
    id: '3',
    title: 'Clip musical Artiste Emergent',
    client: 'SoundWave Records',
    status: 'planifie',
    progress: 15,
    deadline: '10 Aout 2026',
    budget: '18 500 EUR',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231d04a?w=600&h=400&fit=crop',
    type: 'Clip',
  },
  {
    id: '4',
    title: 'Reportage Evenementiel Summit',
    client: 'EventPro Global',
    status: 'livre',
    progress: 100,
    deadline: '20 Juin 2026',
    budget: '12 000 EUR',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop',
    type: 'Reportage',
  },
];

export const monthlyRevenue: ChartPoint[] = [
  { label: 'Jan', value: 42 },
  { label: 'Fev', value: 58 },
  { label: 'Mar', value: 51 },
  { label: 'Avr', value: 67 },
  { label: 'Mai', value: 74 },
  { label: 'Juin', value: 89 },
];

export const projectTypes: ChartPoint[] = [
  { label: 'Video', value: 38 },
  { label: 'Photo', value: 22 },
  { label: 'Motion', value: 18 },
  { label: 'Son', value: 12 },
  { label: 'Live', value: 10 },
];

export const activities: ActivityItem[] = [
  {
    id: '1',
    user: 'Sophie Martin',
    action: 'a valide le montage final',
    project: 'Campagne Luxe Mode',
    time: 'Il y a 12 min',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  },
  {
    id: '2',
    user: 'Thomas Leroy',
    action: 'a uploade 3 fichiers sources',
    project: 'Documentaire Tech',
    time: 'Il y a 45 min',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
  },
  {
    id: '3',
    user: 'Emma Dubois',
    action: 'a laisse un retour client',
    project: 'Clip musical',
    time: 'Il y a 2 h',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
  },
  {
    id: '4',
    user: 'Lucas Bernard',
    action: 'a planifie une session LiveKit',
    project: 'Reportage Summit',
    time: 'Il y a 4 h',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
  },
];

export const timeline: TimelineItem[] = [
  {
    id: '1',
    title: 'Brief creatif valide',
    date: '2 Juil.',
    status: 'done',
    description: 'Direction artistique approuvee par le client',
  },
  {
    id: '2',
    title: 'Tournage principal',
    date: '8 Juil.',
    status: 'active',
    description: 'Equipe de 12 personnes sur le plateau',
  },
  {
    id: '3',
    title: 'Post-production',
    date: '18 Juil.',
    status: 'upcoming',
    description: 'Montage, etalonnage et mixage son',
  },
  {
    id: '4',
    title: 'Livraison finale',
    date: '28 Juil.',
    status: 'upcoming',
    description: 'Export 4K et signature electronique',
  },
];

export const statusLabels: Record<ProjectItem['status'], string> = {
  en_cours: 'En cours',
  revision: 'En revision',
  livre: 'Livre',
  planifie: 'Planifie',
};

export const statusColors: Record<ProjectItem['status'], string> = {
  en_cours: '#007BFF',
  revision: '#FF6600',
  livre: '#4CAF50',
  planifie: '#7B1FA2',
};
