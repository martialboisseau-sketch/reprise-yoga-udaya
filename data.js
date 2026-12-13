// Base de données vérifiée du catalogue Udaya.com (50 cours + 3 programmes post-semaine 8)

window.UDAYA_CLASSES = [
  // ==========================================
  // PASS 1 : COURS COURTS (20-30 min) — 20 cours
  // ==========================================
  {
    id: 'coming-back-to-yoga',
    title: 'Coming Back to Yoga',
    url: 'https://udaya.com/classes/coming-back-to-yoga/',
    teacher: 'Ana Maria Rodriguez',
    duration: 20,
    durationBucket: 'short',
    level: 1,
    style: 'Power, Vinyasa',
    energy: ['normal', 'tired'],
    focus: ['mobility', 'strength'],
    description: 'Séance pensée pour revenir sur le tapis après une pause tout en relançant la chaleur corporelle.'
  },
  {
    id: 'a-basic-practice',
    title: 'A Basic Practice',
    url: 'https://udaya.com/classes/a-basic-practice/',
    teacher: 'Vytas Baskauskas',
    duration: 30,
    durationBucket: 'short',
    level: 1,
    style: 'Vinyasa',
    energy: ['normal'],
    focus: ['mobility', 'strength'],
    description: 'Postures fondamentales pour retrouver tes repères et lever les raideurs accumulées.'
  },
  {
    id: 'down-to-the-core',
    title: 'Down to the Core',
    url: 'https://udaya.com/classes/down-to-the-core/',
    teacher: 'Anna Orbison',
    duration: 20,
    durationBucket: 'short',
    level: 1,
    style: 'Core',
    energy: ['normal', 'tired'],
    focus: ['core', 'mobility'],
    description: 'Mouvements lents et contrôlés pour réactiver le centre et protéger les lombaires.'
  },
  {
    id: 'simple-core-class',
    title: 'Simple Core Class',
    url: 'https://udaya.com/classes/simple-core-class/',
    teacher: 'Vytas Baskauskas',
    duration: 20,
    durationBucket: 'short',
    level: 1,
    style: 'Core',
    energy: ['normal'],
    focus: ['core'],
    description: 'Séquence abdominale complète et structurée pour ancrer les bases du gainage.'
  },
  {
    id: 'down-n-dirty',
    title: 'Down N Dirty',
    url: 'https://udaya.com/classes/down-n-dirty/',
    teacher: 'Rudy Mettia',
    duration: 30,
    durationBucket: 'short',
    level: 1,
    style: 'Hatha',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Pratique au sol ciblée sur la mobilité articulaire et les étirements profonds.'
  },
  {
    id: 'evening-hip-openers',
    title: 'Evening Hip Openers',
    url: 'https://udaya.com/classes/evening-hip-openers/',
    teacher: 'Anna Orbison',
    duration: 20,
    durationBucket: 'short',
    level: 1,
    style: 'Power',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Ouverture douce des hanches et relâchement des tensions du bas du dos.'
  },
  {
    id: '20-minute-abs',
    title: '20 Minute Abs',
    url: 'https://udaya.com/classes/20-minute-abs/',
    teacher: 'Jules Mitchell',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Core, Hatha',
    energy: ['normal', 'strong'],
    focus: ['core'],
    description: 'Travail abdominal associé à la mécanique respiratoire et à l’alignement postural.'
  },
  {
    id: '20-20-block-party',
    title: '20/20 : Block Party',
    url: 'https://udaya.com/classes/20-20-block-party/',
    teacher: 'Michael James Wong',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Power',
    energy: ['normal', 'strong'],
    focus: ['core', 'strength'],
    description: 'Séquence Power centrée sur l’activation du feu abdominal et l’engagement du core profond.'
  },
  {
    id: 'brick-and-mat',
    title: 'Brick and Mat',
    url: 'https://udaya.com/classes/brick-and-mat/',
    teacher: 'Jules Mitchell',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Power, Vinyasa',
    energy: ['normal', 'strong'],
    focus: ['strength', 'core'],
    description: 'Deux briques en chaîne fermée sur les salutations pour développer résistance et force.'
  },
  {
    id: 'build-your-body',
    title: 'Build Your Body',
    url: 'https://udaya.com/programs-classes/build-your-body/',
    teacher: 'Tony G',
    duration: 25,
    durationBucket: 'short',
    level: 2,
    style: 'Hatha',
    energy: ['normal', 'strong'],
    focus: ['strength', 'core'],
    description: 'Renforcement complet des jambes, bras et tronc via fentes, squats et planches.'
  },
  {
    id: 'come-on-baby-light-your-fire',
    title: 'Come on Baby Light Your Fire!',
    url: 'https://udaya.com/classes/come-on-baby-light-your-fire/',
    teacher: 'Cristi Christensen',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Core, Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['core', 'strength'],
    description: 'Flow intense sur le centre conçu pour relancer la chaleur et la tonicité.'
  },
  {
    id: 'core-flow',
    title: 'Core Flow',
    url: 'https://udaya.com/classes/core-flow/',
    teacher: 'Rudy Mettia',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Vinyasa',
    energy: ['normal', 'strong'],
    focus: ['core', 'strength'],
    description: 'Flow Vinyasa dynamique ciblant les abdominaux, les bras, la poitrine et le tronc.'
  },
  {
    id: 'armed-and-dangerous',
    title: 'Armed and Dangerous',
    url: 'https://udaya.com/classes/armed-and-dangerous/',
    teacher: 'Rudy Mettia',
    duration: 30,
    durationBucket: 'short',
    level: 2,
    style: 'Hatha, Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['strength', 'core'],
    description: 'Force du haut du corps travaillée à travers une série d’équilibres sur les bras adaptés.'
  },
  {
    id: 'dirty-30',
    title: 'Dirty 30',
    url: 'https://udaya.com/classes/dirty-30/',
    teacher: 'Michael James Wong',
    duration: 30,
    durationBucket: 'short',
    level: 2,
    style: 'Power',
    energy: ['strong', 'normal'],
    focus: ['strength'],
    description: 'Séquence Power soutenue de 30 minutes pour remettre du rythme et de la chaleur.'
  },
  {
    id: 'energize-with-salutations',
    title: 'Energize with Salutations',
    url: 'https://udaya.com/classes/energize-with-salutations/',
    teacher: 'Vytas Baskauskas',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Vinyasa',
    energy: ['normal', 'strong'],
    focus: ['strength', 'mobility'],
    description: 'Vinyasa rythmé autour des salutations pour relancer le souffle et l’endurance.'
  },
  {
    id: 'fast-flow',
    title: 'Fast Flow',
    url: 'https://udaya.com/classes/fast-flow/',
    teacher: 'Caley Alyssa',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Core, Power',
    energy: ['strong'],
    focus: ['core', 'strength'],
    description: 'Enchaînement vif synchronisé au souffle pour travailler intensité et réactivité.'
  },
  {
    id: 'abs-and-arms-sculpt',
    title: 'Abs and Arms Sculpt',
    url: 'https://udaya.com/classes/abs-and-arms-sculpt/',
    teacher: 'Koya Webb',
    duration: 20,
    durationBucket: 'short',
    level: 3,
    style: 'Core, Power',
    energy: ['strong'],
    focus: ['core', 'strength'],
    description: 'Séance ciblée sur la tonicité et le renforcement des abdominaux et des bras.'
  },
  {
    id: 'core-restore',
    title: 'Core & Restore',
    url: 'https://udaya.com/classes/core-restore/',
    teacher: 'Byron de Marse',
    duration: 20,
    durationBucket: 'short',
    level: 3,
    style: 'Core, Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['core', 'mobility'],
    description: '10 minutes de gainage au sol et torsions, suivies de 10 minutes en planches et extensions.'
  },
  {
    id: 'endurance-upper-body-strength',
    title: 'Endurance: Upper Body Strength',
    url: 'https://udaya.com/classes/endurance-upper-body-strength/',
    teacher: 'Caley Alyssa',
    duration: 30,
    durationBucket: 'short',
    level: 3,
    style: 'Core, Hatha',
    energy: ['strong'],
    focus: ['strength', 'core'],
    description: 'Endurance musculaire du haut du corps construite autour de variations de planches.'
  },
  {
    id: 'fierce-and-fast',
    title: 'Fierce And Fast',
    url: 'https://udaya.com/classes/fierce-and-fast/',
    teacher: 'Caley Alyssa',
    duration: 30,
    durationBucket: 'short',
    level: 3,
    style: 'Core, Vinyasa',
    energy: ['strong'],
    focus: ['strength', 'core'],
    description: 'Cardio Vinyasa complet pour consolider le retour au niveau intermédiaire.'
  },

  // ==========================================
  // PASS 1 : COURS LONGS (50-60 min) — 10 cours
  // ==========================================
  {
    id: 'all-levels-flow',
    title: 'All Levels Flow',
    url: 'https://udaya.com/classes/all-levels-flow/',
    teacher: 'Marisa Weppner',
    duration: 60,
    durationBucket: 'long',
    level: 1,
    style: 'Vinyasa',
    energy: ['normal', 'tired'],
    focus: ['mobility', 'core'],
    description: 'Flow actif mêlant gainage, étirements et respiration à ton rythme, avec relaxation finale.'
  },
  {
    id: 'align-1',
    title: 'Align 1',
    url: 'https://udaya.com/programs-classes/align-1/',
    teacher: 'Vytas Baskauskas',
    duration: 60,
    durationBucket: 'long',
    level: 1,
    style: 'Hatha',
    energy: ['normal', 'tired'],
    focus: ['mobility', 'strength'],
    description: 'Pose un cadre d’alignement propre pour créer de l’espace et du soutien sur les bases.'
  },
  {
    id: 'gentle-power-flow-2',
    title: 'Gentle Power Flow 2',
    url: 'https://udaya.com/classes/gentle-power-flow-2/',
    teacher: 'Michael Stebbins',
    duration: 60,
    durationBucket: 'long',
    level: 1,
    style: 'Power, Vinyasa',
    energy: ['normal'],
    focus: ['strength', 'mobility'],
    description: 'Flow doux et ancrant servant de passerelle vers une pratique Power régulière.'
  },
  {
    id: 'ayurveda-flow-grounding',
    title: 'Ayurveda Flow: Grounding',
    url: 'https://udaya.com/classes/ayurveda-flow-grounding/',
    teacher: 'Gigi Snyder',
    duration: 50,
    durationBucket: 'long',
    level: 2,
    style: 'Vinyasa',
    energy: ['normal'],
    focus: ['strength', 'mobility'],
    description: 'Vinyasa lent, stable et renforçant, axé sur l’alignement, la chaleur interne et l’ancrage.'
  },
  {
    id: 'ayurveda-flow-detoxifying',
    title: 'Ayurveda Flow: Detoxifying',
    url: 'https://udaya.com/classes/ayurveda-flow-detoxifying/',
    teacher: 'Gigi Snyder',
    duration: 55,
    durationBucket: 'long',
    level: 2,
    style: 'Power, Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['strength', 'mobility'],
    description: 'Flow actif et stimulant destiné aux pratiquants qui cherchent un vrai défi physique.'
  },
  {
    id: 'cross-check',
    title: 'Cross Check',
    url: 'https://udaya.com/classes/cross-check/',
    teacher: 'Dan Ward',
    duration: 50,
    durationBucket: 'long',
    level: 2,
    style: 'Core, Power',
    energy: ['normal', 'strong'],
    focus: ['core', 'strength'],
    description: 'Exploration globale de force et de gainage avec travail de coordination controlatérale.'
  },
  {
    id: 'ab-fab',
    title: 'Ab Fab',
    url: 'https://udaya.com/classes/ab-fab/',
    teacher: 'Jules Mitchell',
    duration: 60,
    durationBucket: 'long',
    level: 2,
    style: 'Core, Hatha',
    energy: ['normal', 'strong'],
    focus: ['core'],
    description: 'Renforcement profond du caisson abdominal par la mécanique des torsions.'
  },
  {
    id: 'manipura-your-own-being',
    title: '3: Manipura ~ Your Own Being',
    url: 'https://udaya.com/programs-classes/chakra-3-manipura-the-sun-of-your-own-being/',
    teacher: 'Cristi Christensen',
    duration: 60,
    durationBucket: 'long',
    level: 2,
    style: 'Core, Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['core', 'strength'],
    description: 'Pratique Core et Vinyasa axée sur la puissance du centre et la force globale.'
  },
  {
    id: 'boys-club-power-hour-1',
    title: 'BOYS Club: Power Hour 1',
    url: 'https://udaya.com/classes/boys-club-power-hour-1/',
    teacher: 'Michael James Wong',
    duration: 60,
    durationBucket: 'long',
    level: 3,
    style: 'Power',
    energy: ['strong'],
    focus: ['strength', 'core'],
    description: 'Power Hour intense orienté force, puissance, conscience corporelle et alignement.'
  },
  {
    id: 'arm-balances-step-by-step',
    title: 'Arm Balances, Step by Step',
    url: 'https://udaya.com/classes/arm-balances-step-by-step/',
    teacher: 'Lauren Peterson',
    duration: 60,
    durationBucket: 'long',
    level: 3,
    style: 'Power',
    energy: ['strong'],
    focus: ['strength', 'core'],
    description: 'Flow soutenu préparant pas à pas aux équilibres sur les bras avec options progressives.'
  },

  // ==========================================
  // PASS 2 : EXPRESS (10-15 min) — 10 cours
  // ==========================================
  {
    id: 'yin-yoga-2',
    title: 'Yin Yoga',
    url: 'https://udaya.com/programs-classes/yin-yoga-2/',
    teacher: 'Marisa Weppner',
    duration: 15,
    durationBucket: 'express',
    level: 1,
    style: 'Yin',
    energy: ['tired'],
    focus: ['mobility', 'recovery'],
    description: 'Pratique Yin avec postures tenues plus de deux minutes centrée sur le souffle.'
  },
  {
    id: 'yin-yoga-blooming-lotus',
    title: 'Yin Yoga: Blooming Lotus',
    url: 'https://udaya.com/programs-classes/yin-yoga-blooming-lotus/',
    teacher: 'Marisa Weppner',
    duration: 15,
    durationBucket: 'express',
    level: 1,
    style: 'Yin',
    energy: ['tired'],
    focus: ['mobility', 'recovery'],
    description: 'Tenues longues et étirements profonds des hanches pour préparer la posture du Lotus.'
  },
  {
    id: 'yoga-nidra-deep-relaxation',
    title: 'Yoga Nidra: Deep Relaxation',
    url: 'https://udaya.com/programs-classes/yoga-nidra-deep-relaxation/',
    teacher: 'Annie Carpenter',
    duration: 15,
    durationBucket: 'express',
    level: 1,
    style: 'SmartFlow',
    energy: ['tired'],
    focus: ['recovery'],
    description: 'Relaxation Yoga Nidra simple et soutenue par accessoires pour les jours de grande fatigue.'
  },
  {
    id: 'nadi-shodana-alternate-nostril-breathing',
    title: 'Alternate Nostril Breathing',
    url: 'https://udaya.com/programs-classes/nadi-shodana-alternate-nostril-breathing/',
    teacher: 'Annie Carpenter',
    duration: 15,
    durationBucket: 'express',
    level: 1,
    style: 'Pranayama',
    energy: ['tired', 'normal'],
    focus: ['recovery'],
    description: 'Respiration alternée Nadi Shodhana pour rééquilibrer le système nerveux.'
  },
  {
    id: 'dirga-the-three-part-breath',
    title: 'Dirga: The Three-part Breath',
    url: 'https://udaya.com/programs-classes/dirga-the-three-part-breath/',
    teacher: 'Annie Carpenter',
    duration: 10,
    durationBucket: 'express',
    level: 1,
    style: 'Pranayama',
    energy: ['tired', 'normal'],
    focus: ['recovery'],
    description: 'Technique respiratoire fondamentale en trois temps pour calmer et allonger le souffle.'
  },
  {
    id: 'plank-challenge',
    title: 'Plank Challenge',
    url: 'https://udaya.com/classes/plank-challenge/',
    teacher: 'Vytas Baskauskas',
    duration: 10,
    durationBucket: 'express',
    level: 3,
    style: 'Power',
    energy: ['strong'],
    focus: ['core', 'strength'],
    description: 'Dix minutes continues de planches et variations pour le haut du corps et le gainage.'
  },
  {
    id: 'hardcore-solo',
    title: 'Hardcore Solo',
    url: 'https://udaya.com/programs-classes/hardcore-solo/',
    teacher: 'Travis Eliot',
    duration: 15,
    durationBucket: 'express',
    level: 3,
    style: 'Core',
    energy: ['strong'],
    focus: ['core'],
    description: 'Séquence ciblée de conditionnement abdominal pour renforcer la sangle en 15 minutes.'
  },
  {
    id: 'belly-bonfire',
    title: 'Belly Bonfire',
    url: 'https://udaya.com/programs-classes/belly-bonfire/',
    teacher: 'Marisa Weppner',
    duration: 15,
    durationBucket: 'express',
    level: 1,
    style: 'Vinyasa',
    energy: ['normal', 'strong'],
    focus: ['core'],
    description: 'Travail du caisson profond (transverse, plancher pelvien, obliques) en format express.'
  },
  {
    id: 'honed',
    title: 'Honed',
    url: 'https://udaya.com/classes/honed/',
    teacher: 'Rudy Mettia',
    duration: 10,
    durationBucket: 'express',
    level: 2,
    style: 'Vinyasa',
    energy: ['strong', 'normal'],
    focus: ['strength'],
    description: 'Vinyasa express exigeant articulé en quatre séquences progressives de dix minutes.'
  },
  {
    id: 'yoga-booty-sculpt',
    title: 'Yoga Booty Sculpt',
    url: 'https://udaya.com/classes/yoga-booty-sculpt/',
    teacher: 'Koya Webb',
    duration: 15,
    durationBucket: 'express',
    level: 2,
    style: 'Vinyasa',
    energy: ['normal', 'strong'],
    focus: ['strength'],
    description: 'Flow express tonifiant axé sur le bas du corps et les fessiers.'
  },

  // ==========================================
  // PASS 2 : RÉCUPÉRATION (20-30 min & 45-60 min) — 10 cours
  // ==========================================
  {
    id: 'yoga-nidra',
    title: 'Yoga Nidra',
    url: 'https://udaya.com/programs-classes/yoga-nidra/',
    teacher: 'Marisa Weppner',
    duration: 25,
    durationBucket: 'short',
    level: 1,
    style: 'Meditation',
    energy: ['tired'],
    focus: ['recovery'],
    description: 'Méditation guidée Yoga Nidra pour une récupération nerveuse profonde.'
  },
  {
    id: 'yoga-for-sleep',
    title: 'Yoga for Sleep',
    url: 'https://udaya.com/classes/yoga-for-sleep/',
    teacher: 'Dan Ward',
    duration: 30,
    durationBucket: 'short',
    level: 1,
    style: 'Meditation',
    energy: ['tired'],
    focus: ['recovery'],
    description: 'Scan corporel Yoga Nidra conçu pour relâcher la pression et préparer le sommeil.'
  },
  {
    id: 'after-work-yoga',
    title: 'After Work Yoga',
    url: 'https://udaya.com/classes/after-work-yoga/',
    teacher: 'Ana Maria Rodriguez',
    duration: 20,
    durationBucket: 'short',
    level: 1,
    style: 'Restorative',
    energy: ['tired', 'normal'],
    focus: ['recovery', 'mobility'],
    description: 'Mouvements thérapeutiques et postures restauratives après une journée debout.'
  },
  {
    id: 'low-altitude',
    title: 'Low Altitude',
    url: 'https://udaya.com/classes/low-altitude/',
    teacher: 'Rudy Mettia',
    duration: 30,
    durationBucket: 'short',
    level: 2,
    style: 'Yin',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Étirements lents et profonds près du sol, parfaits après une grosse journée de travail.'
  },
  {
    id: 'cool-down-flow',
    title: 'Cool Down Flow',
    url: 'https://udaya.com/classes/cool-down-flow/',
    teacher: 'Ali Owens',
    duration: 20,
    durationBucket: 'short',
    level: 2,
    style: 'Vinyasa',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Flow doux et apaisant centré sur l’étirement et le retour au calme.'
  },
  {
    id: 'restore',
    title: 'Restore',
    url: 'https://udaya.com/classes/restore/',
    teacher: 'Liz Huntly',
    duration: 50,
    durationBucket: 'long',
    level: 1,
    style: 'Meditation, Restorative',
    energy: ['tired'],
    focus: ['recovery'],
    description: 'Repos conscient type Yoga Nidra sans mouvement actif pour relâcher tout le corps.'
  },
  {
    id: 'chilling',
    title: 'Chilling',
    url: 'https://udaya.com/programs-classes/chilling/',
    teacher: 'Adam Husler',
    duration: 45,
    durationBucket: 'long',
    level: 2,
    style: 'Restorative',
    energy: ['tired'],
    focus: ['recovery', 'mobility'],
    description: 'Postures restauratives, étirements légers et méditation guidée pour les jours de fatigue.'
  },
  {
    id: 'forty-winks',
    title: 'Forty Winks',
    url: 'https://udaya.com/classes/forty-winks/',
    teacher: 'Lolo Lam',
    duration: 45,
    durationBucket: 'long',
    level: 1,
    style: 'Restorative',
    energy: ['tired'],
    focus: ['recovery'],
    description: 'Flow restauratif très doux pour faire redescendre la tension de la journée.'
  },
  {
    id: 'functional-yin',
    title: 'Functional Yin',
    url: 'https://udaya.com/classes/functional-yin/',
    teacher: 'Rudy Mettia',
    duration: 60,
    durationBucket: 'long',
    level: 2,
    style: 'Yin',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Série Yin longue et fonctionnelle travaillant en profondeur la mobilité des tissus.'
  },
  {
    id: 'desk-job-remedy',
    title: 'Desk Job Remedy',
    url: 'https://udaya.com/classes/desk-job-remedy/',
    teacher: 'Jules Mitchell',
    duration: 60,
    durationBucket: 'long',
    level: 1,
    style: 'Restorative',
    energy: ['tired', 'normal'],
    focus: ['mobility', 'recovery'],
    description: 'Séquence ciblée pour défaire les raideurs liées à la posture assise et aux écrans.'
  }
];

window.PROGRAM_WEEKS = [
  {
    week: 1,
    phase: 'Phase 1 : Réveil et fondations',
    levelLabel: 'Level 1',
    tip: 'Priorité au réveil articulaire sans forcer. Sur les chaturangas, pose les genoux au sol dès que le gainage faiblit.',
    slots: [
      { key: 'w1-s1', label: 'Séance 1 (semaine)', classId: 'coming-back-to-yoga', optional: false },
      { key: 'w1-s2', label: 'Séance 2 (semaine)', classId: 'down-to-the-core', optional: false },
      { key: 'w1-opt', label: 'Optionnel mobilité', classId: 'evening-hip-openers', optional: true },
      { key: 'w1-we', label: 'Séance week-end', classId: 'all-levels-flow', optional: false }
    ]
  },
  {
    week: 2,
    phase: 'Phase 1 : Réveil et fondations',
    levelLabel: 'Level 1',
    tip: 'Stabilise la respiration et les appuis. Si tu préfères un travail plus analytique le week-end, remplace par Align 1.',
    slots: [
      { key: 'w2-s1', label: 'Séance 1 (semaine)', classId: 'a-basic-practice', optional: false },
      { key: 'w2-s2', label: 'Séance 2 (semaine)', classId: 'simple-core-class', optional: false },
      { key: 'w2-opt', label: 'Optionnel mobilité', classId: 'down-n-dirty', optional: true },
      { key: 'w2-we', label: 'Séance week-end', classId: 'gentle-power-flow-2', optional: false, note: 'Alternative pure alignement : Align 1 (Vytas Baskauskas).' }
    ]
  },
  {
    week: 3,
    phase: 'Phase 2 : Montée en charge et gainage',
    levelLabel: 'Level 2',
    tip: 'Passage au palier Moderate. Garde une marge sur le souffle et privilégie la qualité de placement à la vitesse.',
    slots: [
      { key: 'w3-s1', label: 'Séance 1 (semaine)', classId: 'energize-with-salutations', optional: false },
      { key: 'w3-s2', label: 'Séance 2 (semaine)', classId: '20-minute-abs', optional: false },
      { key: 'w3-we', label: 'Séance week-end', classId: 'ayurveda-flow-grounding', optional: false }
    ]
  },
  {
    week: 4,
    phase: 'Phase 2 : Montée en charge et gainage',
    levelLabel: 'Level 2',
    tip: 'Semaine axée force musculaire globale. Prévois une brique pour le cours optionnel 20/20 : Block Party.',
    slots: [
      { key: 'w4-s1', label: 'Séance 1 (semaine)', classId: 'build-your-body', optional: false },
      { key: 'w4-s2', label: 'Séance 2 (semaine)', classId: 'core-flow', optional: false },
      { key: 'w4-opt', label: 'Optionnel core', classId: '20-20-block-party', optional: true },
      { key: 'w4-we', label: 'Séance week-end', classId: 'cross-check', optional: false }
    ]
  },
  {
    week: 5,
    phase: 'Phase 2 : Montée en charge et gainage',
    levelLabel: 'Level 2',
    tip: 'Prépare deux briques de yoga pour Brick and Mat. Le travail de torsion dans Ab Fab sollicite fort les obliques.',
    slots: [
      { key: 'w5-s1', label: 'Séance 1 (semaine)', classId: 'brick-and-mat', optional: false },
      { key: 'w5-s2', label: 'Séance 2 (semaine)', classId: 'come-on-baby-light-your-fire', optional: false },
      { key: 'w5-we', label: 'Séance week-end', classId: 'ab-fab', optional: false }
    ]
  },
  {
    week: 6,
    phase: 'Phase 3 : Puissance et niveau intermédiaire',
    levelLabel: 'Level 2 vers 3',
    tip: 'Semaine charnière avant le Level 3. Si le week-end tu veux un flow plus fluide, opte pour Ayurveda Flow: Detoxifying.',
    slots: [
      { key: 'w6-s1', label: 'Séance 1 (semaine)', classId: 'dirty-30', optional: false },
      { key: 'w6-s2', label: 'Séance 2 (semaine)', classId: 'fast-flow', optional: false },
      { key: 'w6-opt', label: 'Optionnel haut du corps', classId: 'armed-and-dangerous', optional: true },
      { key: 'w6-we', label: 'Séance week-end', classId: 'manipura-your-own-being', optional: false, note: 'Alternative : Ayurveda Flow: Detoxifying (Gigi Snyder, 55 min).' }
    ]
  },
  {
    week: 7,
    phase: 'Phase 3 : Puissance et niveau intermédiaire',
    levelLabel: 'Level 3',
    tip: 'Entrée officielle en Level 3. Écoute la fatigue des poignets avant la Power Hour du week-end.',
    slots: [
      { key: 'w7-s1', label: 'Séance 1 (semaine)', classId: 'abs-and-arms-sculpt', optional: false },
      { key: 'w7-s2', label: 'Séance 2 (semaine)', classId: 'core-restore', optional: false },
      { key: 'w7-we', label: 'Séance week-end', classId: 'boys-club-power-hour-1', optional: false }
    ]
  },
  {
    week: 8,
    phase: 'Phase 3 : Puissance et niveau intermédiaire',
    levelLabel: 'Level 3',
    tip: 'Semaine de consolidation. Pour le week-end, tu peux choisir Ayurveda Flow: Detoxifying si tu veux éviter les appuis sur les mains.',
    slots: [
      { key: 'w8-s1', label: 'Séance 1 (semaine)', classId: 'endurance-upper-body-strength', optional: false },
      { key: 'w8-s2', label: 'Séance 2 (semaine)', classId: 'fierce-and-fast', optional: false },
      { key: 'w8-we', label: 'Séance week-end', classId: 'arm-balances-step-by-step', optional: false, note: 'Alternative sans équilibres sur les bras : Ayurveda Flow: Detoxifying (55 min).' }
    ]
  }
];

window.NEXT_PROGRAMS = [
  {
    title: 'Yoga Warrior 365',
    url: 'https://udaya.com/programs/yoga-warrior-365/',
    teacher: 'Rudy Mettia',
    level: 'Level 2 (Moderate)',
    style: 'Power',
    duration: '5 semaines, 14 cours de 60 min + 36 tutos + bonus 20 min',
    description: 'Programme structuré autour de l’alignement, du gainage et de la stabilité avec calendriers modulables.'
  },
  {
    title: 'The Ultimate Yogi',
    url: 'https://udaya.com/programs/the-ultimate-yogi/',
    teacher: 'Travis Eliot',
    level: 'Level 2 (Moderate)',
    style: 'Power',
    duration: '108 jours, 14 séances Power de 60 min + 7 bonus courts',
    description: 'Parcours complet Power Yoga incluant des formats courts (Short & Sweet, Core Class) pour les journées chargées.'
  },
  {
    title: 'Progressive Yoga Practice',
    url: 'https://udaya.com/programs/progressive-yoga-practice-intermediate/',
    teacher: 'Caley Alyssa',
    level: 'Level 2 vers 3',
    style: 'Vinyasa',
    duration: '12 cours de 60 min en 4 modules',
    description: 'Progression structurée en 4 paliers vers les équilibres sur les bras, inversions et extensions arrière.'
  }
];
