export const MENU_ADMIN = [
  { key: 'dashboard', label: 'Tableau de bord', to: '/', match: ['/', '/notifications'] },
  { key: 'equipements', label: 'Équipements', to: '/equipements', match: ['/equipements', '/categories'] },
  { key: 'affectations', label: 'Affectations', to: '/affectations' },
  { key: 'pannes', label: 'Pannes', to: '/pannes' },
  { key: 'interventions', label: 'Interventions', to: '/interventions' },
  { key: 'utilisateurs', label: 'Utilisateurs', to: '/utilisateurs', match: ['/utilisateurs'] },
]

export const MENU_INTERVENTION = [
  { key: 'dashboard', label: 'Tableau de bord', to: '/' },
  { key: 'interventions', label: 'Interventions', to: '/interventions', match: ['/interventions'] },
  { key: 'mon-materiel', label: 'Mon matériel', to: '/mon-materiel' },
]

export const MENU_EMPLOYE = [
  { key: 'mon-materiel', label: 'Mon matériel', to: '/mon-materiel', match: ['/mon-materiel'] },
  { key: 'mes-pannes', label: 'Mes pannes', to: '/mon-materiel', match: ['/mes-pannes'] },
]

export const stats = [
  { label: 'Équipements', value: 128, tone: 'mint' },
  { label: 'Affectés', value: 96, tone: 'lavender' },
  { label: 'En stock', value: 25, tone: 'cream' },
  { label: 'En panne', value: 7, tone: 'pink', valueTone: 'red' },
]

export const pannesRecentes = [
  {
    code: 'PC-014',
    nom: 'HP ProBook 450',
    description: 'Écran noir',
    employe: 'Employé A',
    statut: 'En cours',
    tone: 'caramel',
  },
  {
    code: 'IMP-003',
    nom: 'Canon LBP',
    description: 'Bourrage papier',
    employe: 'Employé B',
    statut: 'Ouverte',
    tone: 'red',
  },
  {
    code: 'RTR-002',
    nom: 'Routeur MikroTik',
    description: 'Perte de connexion',
    employe: 'Employé C',
    statut: 'Résolue',
    tone: 'green',
  },
]

export const equipements = [
  { code: 'PC-014', nom: 'HP ProBook 450', meta: 'PC-014 · Employé A', statut: 'En panne', tone: 'red', tint: 'mint' },
  { code: 'PC-015', nom: 'Dell Latitude 5420', meta: 'PC-015 · Employé D', statut: 'En service', tone: 'caramel', tint: 'lavender' },
  { code: 'IMP-003', nom: 'Canon LBP', meta: 'IMP-003 · Comptabilité', statut: 'En panne', tone: 'red', tint: 'cream' },
  { code: 'RTR-002', nom: 'Routeur MikroTik', meta: 'RTR-002 · Salle serveur', statut: 'En service', tone: 'caramel', tint: 'pink' },
  { code: 'ECR-021', nom: "Écran Dell 24\"", meta: 'ECR-021 · Stock', statut: 'En stock', tone: 'caramel', tint: 'mint' },
  { code: 'PC-016', nom: 'Lenovo ThinkPad', meta: 'PC-016 · Employé E', statut: 'En service', tone: 'caramel', tint: 'lavender' },
  { code: 'SW-001', nom: 'Switch 24 ports', meta: 'SW-001 · Salle serveur', statut: 'En service', tone: 'caramel', tint: 'cream' },
  { code: 'IMP-004', nom: 'HP LaserJet', meta: 'IMP-004 · Accueil', statut: 'En service', tone: 'caramel', tint: 'pink' },
]

export const filtresEquipements = ['Tous', 'Ordinateurs', 'Imprimantes', 'Réseau', 'Écrans', 'État']

export const equipementDetail = {
  code: 'PC-014',
  nom: 'HP ProBook 450',
  categorie: 'Ordinateur portable',
  statut: 'En panne',
  informations: [
    { label: 'Numéro de série', value: 'SN-EXEMPLE-001' },
    { label: "Date d'achat", value: '12/03/2025' },
    { label: 'Fin de garantie', value: '12/03/2027' },
    { label: 'État', value: 'En panne' },
  ],
  affectation: {
    titulaire: 'Employé A',
    details: 'Comptabilité · depuis le 20/03/2025',
  },
  historique: [
    { titre: 'Panne déclarée', details: '28/12/2026 · Écran noir' },
    { titre: 'Affectation', details: '20/03/2025 · Remis à Employé A' },
    { titre: 'Enregistrement', details: '12/03/2025 · Entrée en stock' },
  ],
}

export const affectationsEnCours = [
  { code: 'PC-014', nom: 'HP ProBook 450', employe: 'Employé A', date: '20/03/2025' },
  { code: 'PC-015', nom: 'Dell Latitude 5420', employe: 'Employé D', date: '04/04/2025' },
  { code: 'PC-016', nom: 'Lenovo ThinkPad', employe: 'Employé E', date: '11/09/2025' },
]

export const interventions = {
  ouvertes: [
    { code: 'IMP-003', description: 'Bourrage papier' },
    { code: 'ECR-018', description: 'Câble défectueux' },
  ],
  enCours: [{ code: 'PC-014', description: 'Écran noir', technicien: 'Technicien A' }],
  resolues: [
    { code: 'RTR-002', description: 'Perte de connexion', technicien: 'Technicien A' },
    { code: 'PC-009', description: 'Disque remplacé', technicien: 'Technicien A' },
  ],
}

export const utilisateurs = [
  { initiale: 'E', nom: 'Employé A', role: 'Employé', service: 'Comptabilité' },
  { initiale: 'T', nom: 'Technicien A', role: 'Technicien', service: 'Informatique' },
  { initiale: 'G', nom: 'Gestionnaire A', role: 'Gestionnaire du parc', service: 'Informatique' },
  { initiale: 'A', nom: 'Admin A', role: 'Administrateur', service: 'Direction' },
  { initiale: 'E', nom: 'Employé F', role: 'Employé', service: 'Ressources humaines' },
]

export const categories = [
  { nom: 'Ordinateurs', nombre: 64 },
  { nom: 'Imprimantes', nombre: 18 },
  { nom: 'Réseau', nombre: 21 },
  { nom: 'Écrans', nombre: 25 },
]

export const notifications = [
  { tone: 'red', titre: 'Panne urgente déclarée', details: 'PC-014 · Écran noir' },
  { tone: 'green', titre: 'Technicien désigné', details: 'PC-014 · Technicien A' },
  { tone: 'amber', titre: 'Garantie bientôt expirée', details: 'PC-014 · 12/03/2027' },
  { tone: 'violet', titre: 'Équipement affecté', details: 'ECR-021 · Employé F' },
  { tone: 'teal', titre: 'Panne résolue', details: 'RTR-002 · Perte de connexion' },
]

export const monMateriel = [
  { code: 'PC-014', nom: 'HP ProBook 450', meta: 'PC-014 · depuis le 20/03/2025', statut: 'En panne', tone: 'red' },
  { code: 'ECR-022', nom: "Écran Dell 24\"", meta: 'ECR-022 · depuis le 20/03/2025', statut: 'En service', tone: 'caramel' },
]

export const mesDemandes = [{ texte: 'PC-014 · Écran noir · 28/12/2026', statut: 'En cours' }]
