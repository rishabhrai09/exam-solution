export const EXAM_CATEGORIES = [
  {
    id: 'school', label: '🏫 School', exams: [
      { id: 'c6_8',   name: 'Class 6–8',   icon: '📗', color: '#22C55E', subjects: ['Maths', 'Science', 'Social Studies', 'English', 'Hindi'] },
      { id: 'c9_10',  name: 'Class 9–10',  icon: '📘', color: '#38BDF8', subjects: ['Maths', 'Science', 'Social Studies', 'English', 'Hindi', 'Sanskrit'] },
      { id: 'c11_12', name: 'Class 11–12', icon: '🎓', color: '#818CF8', subjects: ['Physics', 'Chemistry', 'Maths', 'Biology', 'English', 'Economics', 'Accountancy', 'CS'] },
    ]
  },
  {
    id: 'engg', label: '⚛️ Engineering', exams: [
      { id: 'jee_m',  name: 'JEE Main',     icon: '⚛️', color: '#A78BFA', subjects: ['Physics', 'Chemistry', 'Maths'] },
      { id: 'jee_a',  name: 'JEE Advanced', icon: '🔬', color: '#C084FC', subjects: ['Physics', 'Chemistry', 'Maths'] },
      { id: 'bitsat', name: 'BITSAT',        icon: '🧮', color: '#818CF8', subjects: ['Physics', 'Chemistry', 'Maths', 'English', 'Logical Reasoning'] },
      { id: 'mhtcet', name: 'MHT-CET',      icon: '🎯', color: '#38BDF8', subjects: ['Physics', 'Chemistry', 'Maths', 'Biology'] },
      { id: 'viteee', name: 'VITEEE',        icon: '🏫', color: '#60A5FA', subjects: ['Physics', 'Chemistry', 'Maths', 'Biology'] },
      { id: 'wbjee',  name: 'WBJEE',        icon: '📐', color: '#818CF8', subjects: ['Physics', 'Chemistry', 'Maths'] },
      { id: 'kcet',   name: 'KCET',         icon: '🔭', color: '#34D399', subjects: ['Physics', 'Chemistry', 'Maths', 'Biology'] },
    ]
  },
  {
    id: 'medical', label: '🧬 Medical', exams: [
      { id: 'neet',    name: 'NEET UG',  icon: '🧬', color: '#F97316', subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology'] },
      { id: 'neet_pg', name: 'NEET PG',  icon: '🏥', color: '#FB923C', subjects: ['Medicine', 'Surgery', 'Anatomy', 'Pharmacology', 'Pathology'] },
      { id: 'aiims',   name: 'AIIMS PG', icon: '💊', color: '#F97316', subjects: ['Medicine', 'Surgery', 'OBG', 'Paediatrics'] },
      { id: 'jipmer',  name: 'JIPMER',   icon: '🔬', color: '#EA580C', subjects: ['Biology', 'Physics', 'Chemistry', 'English'] },
    ]
  },
  {
    id: 'govt', label: '🏛️ Govt/Civil', exams: [
      { id: 'upsc',  name: 'UPSC CSE',  icon: '🏛️', color: '#FBBF24', subjects: ['History', 'Geography', 'Polity', 'Economy', 'Sci & Tech', 'Environment', 'Current Affairs'] },
      { id: 'uppsc', name: 'UPPSC',     icon: '🗺️', color: '#F59E0B', subjects: ['History', 'Geography', 'Polity', 'Hindi'] },
      { id: 'bpsc',  name: 'BPSC',     icon: '🌾', color: '#CA8A04', subjects: ['History', 'Geography', 'Polity', 'Hindi'] },
      { id: 'mpsc',  name: 'MPSC',     icon: '🌊', color: '#D97706', subjects: ['Polity', 'History', 'Economy', 'Marathi'] },
      { id: 'rpsc',  name: 'RPSC RAS', icon: '🏜️', color: '#B45309', subjects: ['History', 'Geography', 'Polity', 'Hindi'] },
      { id: 'capf',  name: 'UPSC CAPF',icon: '🪖', color: '#92400E', subjects: ['GS', 'Maths', 'English'] },
      { id: 'kpsc',  name: 'KPSC',     icon: '🗺️', color: '#FBBF24', subjects: ['GS', 'Kannada', 'Polity', 'History'] },
    ]
  },
  {
    id: 'railway', label: '🚆 Railway', exams: [
      { id: 'rrb_ntpc', name: 'RRB NTPC',    icon: '🚆', color: '#22C55E', subjects: ['Maths', 'Reasoning', 'GK', 'English'] },
      { id: 'rrb_je',   name: 'RRB JE',      icon: '🔧', color: '#16A34A', subjects: ['Maths', 'Physics', 'Chemistry', 'Technical'] },
      { id: 'rrb_alp',  name: 'RRB ALP',     icon: '🚇', color: '#15803D', subjects: ['Maths', 'Reasoning', 'GK', 'Technical'] },
      { id: 'rrb_gd',   name: 'RRB Group D', icon: '🛤️', color: '#166534', subjects: ['Maths', 'Reasoning', 'Science', 'GK'] },
    ]
  },
  {
    id: 'banking', label: '🏦 Banking', exams: [
      { id: 'sbi_po',  name: 'SBI PO',     icon: '🏦', color: '#38BDF8', subjects: ['Quant', 'Reasoning', 'English', 'GK', 'Banking'] },
      { id: 'ibps_po', name: 'IBPS PO',    icon: '💼', color: '#0EA5E9', subjects: ['Quant', 'Reasoning', 'English', 'GK', 'Computer'] },
      { id: 'ibps_cl', name: 'IBPS Clerk', icon: '📋', color: '#0284C7', subjects: ['Quant', 'Reasoning', 'English', 'GK'] },
      { id: 'sbi_cl',  name: 'SBI Clerk',  icon: '🗂️', color: '#0369A1', subjects: ['Quant', 'Reasoning', 'English', 'GK'] },
      { id: 'rbi_b',   name: 'RBI Grade B',icon: '🏛️', color: '#075985', subjects: ['Economy', 'Finance', 'Management', 'English'] },
      { id: 'nabard',  name: 'NABARD',     icon: '🌾', color: '#0C4A6E', subjects: ['Agriculture', 'Rural Dev', 'Economy', 'English'] },
    ]
  },
  {
    id: 'ssc', label: '📋 SSC', exams: [
      { id: 'ssc_cgl',  name: 'SSC CGL',  icon: '📋', color: '#F472B6', subjects: ['Quant', 'Reasoning', 'English', 'GK'] },
      { id: 'ssc_chsl', name: 'SSC CHSL', icon: '📄', color: '#EC4899', subjects: ['Quant', 'Reasoning', 'English', 'GK'] },
      { id: 'ssc_mts',  name: 'SSC MTS',  icon: '🗃️', color: '#DB2777', subjects: ['Maths', 'Reasoning', 'English', 'GK'] },
      { id: 'ssc_gd',   name: 'SSC GD',   icon: '🛡️', color: '#BE185D', subjects: ['Maths', 'Reasoning', 'English', 'GK'] },
      { id: 'ssc_cpo',  name: 'SSC CPO',  icon: '👮', color: '#9D174D', subjects: ['Quant', 'Reasoning', 'English', 'GK'] },
    ]
  },
  {
    id: 'mba', label: '📊 MBA/CAT', exams: [
      { id: 'cat',  name: 'CAT',  icon: '📊', color: '#FB7185', subjects: ['VARC', 'DILR', 'Quant'] },
      { id: 'xat',  name: 'XAT',  icon: '🎯', color: '#F43F5E', subjects: ['VARC', 'DM', 'Quant', 'GK'] },
      { id: 'mat',  name: 'MAT',  icon: '📈', color: '#E11D48', subjects: ['Maths', 'Intelligence', 'Language', 'GK'] },
      { id: 'snap', name: 'SNAP', icon: '⚡', color: '#BE123C', subjects: ['Quant', 'English', 'Reasoning', 'GK'] },
      { id: 'cmat', name: 'CMAT', icon: '🧠', color: '#9F1239', subjects: ['Quant', 'Logic', 'Language', 'GK'] },
    ]
  },
  {
    id: 'other', label: '⚖️ Law / NDA / Other', exams: [
      { id: 'clat',  name: 'CLAT',    icon: '⚖️', color: '#A3E635', subjects: ['English', 'Current Affairs', 'Legal Reasoning', 'Logic', 'Quant'] },
      { id: 'ailet', name: 'AILET',   icon: '🏛️', color: '#84CC16', subjects: ['English', 'GK', 'Legal Aptitude', 'Logic', 'Maths'] },
      { id: 'nda',   name: 'NDA',     icon: '🎖️', color: '#65A30D', subjects: ['Maths', 'GAT', 'English', 'Physics', 'Chemistry'] },
      { id: 'cds',   name: 'CDS',     icon: '🪖', color: '#4D7C0F', subjects: ['English', 'GK', 'Maths'] },
      { id: 'cuet',  name: 'CUET UG', icon: '🎓', color: '#3F6212', subjects: ['Domain Subjects', 'Language', 'General Test'] },
      { id: 'gate',  name: 'GATE',    icon: '🔩', color: '#F97316', subjects: ['Engg Maths', 'GS', 'Core Subject'] },
    ]
  },
];

export const ALL_EXAMS = EXAM_CATEGORIES.flatMap(c => c.exams);

export const MODES = ['Explain', 'Step-by-step', 'MCQ Solve', 'Formula Sheet', 'Exam Tips'];

export const EXAMPLES = {
  jee_m:   ['Derive escape velocity formula', 'Explain SN2 reaction mechanism', 'Integrate x²·sin(x)dx'],
  jee_a:   ['Prove that √2 is irrational', 'Explain photoelectric effect', 'Solve definite integral of ln(x)'],
  neet:    ['Explain meiosis I vs II', 'Bohr model of hydrogen atom', 'Calvin cycle steps in detail'],
  upsc:    ['Explain Article 356 President\'s Rule', 'What was Non-Cooperation Movement?', 'Explain MGNREGA scheme'],
  sbi_po:  ['What is Repo Rate vs Reverse Repo?', 'Simplification tricks for banking exam', 'Explain blood relation problems'],
  rrb_ntpc:['Speed-time-distance shortcut formula', 'Crack number series in 30 seconds', 'Percentage profit and loss tricks'],
  ssc_cgl: ['Idioms and phrases — top 20 tricks', 'SI and CI formula differences', 'Analogy reasoning approach'],
  cat:     ['Permutation & combination shortcuts', 'Reading comprehension strategy for CAT', 'Data interpretation tips'],
  c11_12:  ['Derive lens maker\'s equation', 'Integration by parts explained', 'SN1 vs SN2 organic reactions'],
  c9_10:   ['Quadratic formula derivation', 'Photosynthesis light and dark reactions', 'Causes of French Revolution'],
};
