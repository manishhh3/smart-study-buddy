

import { Flashcard, QuizQuestion, StudyGuide, DailyChallenge, Department } from './types';

// ============ CSE Demo Data ============
export const cseFlashcards: Flashcard[] = [
  {
    id: 'cse-1',
    question: 'What is the time complexity of Binary Search?',
    answer: 'O(log n) - halves the search space in each iteration',
    department: 'CSE',
    topic: 'Algorithms',
  },
  {
    id: 'cse-2',
    question: 'What does REST API stand for?',
    answer: 'Representational State Transfer - architectural style for APIs',
    department: 'CSE',
    topic: 'Web Development',
  },
  {
    id: 'cse-3',
    question: 'Explain polymorphism in OOP',
    answer: 'Ability of objects to take multiple forms - achieved through method overloading and overriding',
    department: 'CSE',
    topic: 'Object-Oriented Programming',
  },
];

export const cseQuizzes: QuizQuestion[] = [
  {
    id: 'cse-q1',
    question: 'What is the space complexity of Merge Sort?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    correctAnswer: 1,
    explanation: 'Merge Sort requires O(n) extra space for merging arrays during the sorting process.',
    department: 'CSE',
    difficulty: 'medium',
  },
  {
    id: 'cse-q2',
    question: 'Which data structure uses LIFO principle?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctAnswer: 1,
    explanation: 'Stack uses Last In First Out (LIFO) - last element added is first to be removed.',
    department: 'CSE',
    difficulty: 'easy',
  },
  {
    id: 'cse-q3',
    question: 'What is the difference between Stack and Queue?',
    options: ['Stack is FIFO, Queue is LIFO', 'Stack is LIFO, Queue is FIFO', 'No difference', 'Stack is faster'],
    correctAnswer: 1,
    explanation: 'Stack = LIFO (Last In First Out), Queue = FIFO (First In First Out). This is the fundamental difference.',
    department: 'CSE',
    difficulty: 'medium',
  },
  {
    id: 'cse-q4',
    question: 'Which sorting algorithm is stable?',
    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
    correctAnswer: 2,
    explanation: 'Merge Sort maintains relative order of equal elements. Quick Sort and Heap Sort are not stable.',
    department: 'CSE',
    difficulty: 'hard',
  },
  {
    id: 'cse-q5',
    question: 'What does SQL JOIN do?',
    options: ['Combines tables', 'Deletes data', 'Creates backup', 'Encrypts data'],
    correctAnswer: 0,
    explanation: 'JOIN combines rows from two or more tables based on a related column between them.',
    department: 'CSE',
    difficulty: 'easy',
  },
];

export const cseStudyGuide: StudyGuide = {
  id: 'cse-guide-1',
  topic: 'Data Structures & Algorithms',
  summary: 'Comprehensive overview of essential data structures (arrays, linked lists, trees, graphs) and key algorithms (sorting, searching, dynamic programming) used in computer science.',
  keyDefinitions: [
    { term: 'Algorithm', definition: 'Step-by-step procedure for solving a problem' },
    { term: 'Data Structure', definition: 'Organized format for storing and accessing data efficiently' },
    { term: 'Time Complexity', definition: 'Measure of how runtime grows with input size' },
    { term: 'Space Complexity', definition: 'Measure of how memory usage grows with input size' },
  ],
  formulas: [
    { concept: 'Big O Notation', formula: 'O(n), O(n log n), O(n²)', application: 'Expressing algorithm efficiency' },
    { concept: 'Binary Search', formula: 'Compare middle element, eliminate half', application: 'Finding elements in sorted arrays O(log n)' },
    { concept: 'Fibonacci', formula: 'F(n) = F(n-1) + F(n-2)', application: 'Dynamic programming problems' },
  ],
  processes: [
    'Array operations: insertion O(n), deletion O(n), access O(1)',
    'Linked list: insertion O(1), deletion O(n), access O(n)',
    'Tree traversal: inorder, preorder, postorder with DFS/BFS',
  ],
  department: 'CSE',
};

export const cseChallenge: DailyChallenge = {
  id: 'cse-challenge-1',
  question: 'Implement a solution that finds the longest common subsequence (LCS) of two strings. What is the time complexity?',
  options: ['O(n)', 'O(n log n)', 'O(n*m)', 'O(2^n)'],
  correctAnswer: 2,
  explanation: 'LCS requires dynamic programming with O(n*m) time complexity where n and m are string lengths. Each cell depends on previous cells.',
  difficulty: 'hard',
  department: 'CSE',
  examTip: '🎯 For DP problems, always think: subproblems + memoization. Time is usually product of dimensions.',
};

// ============ ECE Demo Data ============
export const eceFlashcards: Flashcard[] = [
  {
    id: 'ece-1',
    question: "What is Ohm's Law?",
    answer: 'V = IR - Voltage equals current times resistance',
    department: 'ECE',
    topic: 'Circuit Analysis',
  },
  {
    id: 'ece-2',
    question: 'Define impedance',
    answer: 'Z = R + jX - Total opposition to AC current (resistance + reactance)',
    department: 'ECE',
    topic: 'AC Circuits',
  },
  {
    id: 'ece-3',
    question: 'What is resonance in circuits?',
    answer: 'Condition where inductive and capacitive reactances cancel, Z = R minimum',
    department: 'ECE',
    topic: 'AC Circuits',
  },
];

export const eceQuizzes: QuizQuestion[] = [
  {
    id: 'ece-q1',
    question: "In an RLC series circuit at resonance, what is the power factor?",
    options: ['0', '0.5', '1', '0.707'],
    correctAnswer: 2,
    explanation: 'At resonance XL = XC, so impedance Z = R, and power factor = cos(0°) = 1 (purely resistive)',
    department: 'ECE',
    difficulty: 'medium',
  },
  {
    id: 'ece-q2',
    question: 'Which device stores electrical energy as charge?',
    options: ['Resistor', 'Inductor', 'Capacitor', 'Diode'],
    correctAnswer: 2,
    explanation: 'Capacitor stores energy in electric field between plates. Q = CV formula shows charge storage.',
    department: 'ECE',
    difficulty: 'easy',
  },
  {
    id: 'ece-q3',
    question: "What is the frequency response of a first-order low-pass filter at cutoff frequency?",
    options: ['-3dB', '-6dB', '0dB', '-12dB'],
    correctAnswer: 0,
    explanation: 'At cutoff frequency, gain = 1/√2 ≈ 0.707, which equals -3dB. This is the half-power point.',
    department: 'ECE',
    difficulty: 'hard',
  },
  {
    id: 'ece-q4',
    question: 'What does MOSFET stand for?',
    options: ['Metal Oxide Semiconductor Field Effect Transistor', 'Modified Output Semi-conductor Frequency Equalization Terminal', 'Metal Oxygen Sensor Field Electron Terminal', 'None'],
    correctAnswer: 0,
    explanation: 'MOSFET is a voltage-controlled semiconductor device used in digital and analog circuits.',
    department: 'ECE',
    difficulty: 'easy',
  },
  {
    id: 'ece-q5',
    question: 'In a transformer, if turns ratio Np:Ns = 1:2, voltage ratio Vp:Vs = ?',
    options: ['1:2', '2:1', '1:1', '1:4'],
    correctAnswer: 1,
    explanation: 'For ideal transformer: Vp/Vs = Np/Ns. If Np:Ns = 1:2, then Vp:Vs = 1:2, so Vp:Vs = 2:1 when comparing primary to secondary.',
    department: 'ECE',
    difficulty: 'medium',
  },
];

export const eceStudyGuide: StudyGuide = {
  id: 'ece-guide-1',
  topic: 'Circuit Analysis & Electromagnetic Theory',
  summary: 'Fundamentals of DC and AC circuits, circuit laws, resonance, filters, transformers, and electromagnetic field theory.',
  keyDefinitions: [
    { term: 'Impedance', definition: 'Complex opposition to AC current: Z = √(R² + (XL - XC)²)' },
    { term: 'Resonance', definition: 'Frequency where XL = XC, power factor = 1' },
    { term: 'Bandwidth', definition: 'Range of frequencies where circuit response is significant' },
    { term: 'Power Factor', definition: 'cos(φ) = ratio of real power to apparent power' },
  ],
  formulas: [
    { concept: "Ohm's Law", formula: 'V = IR', application: 'Finding voltage, current, or resistance' },
    { concept: 'Reactance', formula: 'XL = ωL, XC = 1/(ωC)', application: 'Finding inductive and capacitive opposition' },
    { concept: 'Resonant Frequency', formula: 'f₀ = 1/(2π√LC)', application: 'Finding resonance point in RLC circuits' },
  ],
  processes: [
    'Apply Kirchhoff Voltage Law (KVL): ΣV around loop = 0',
    'Apply Kirchhoff Current Law (KCL): ΣI at node = 0',
    'Use mesh/nodal analysis for complex circuits',
  ],
  department: 'ECE',
};

export const eceChallenge: DailyChallenge = {
  id: 'ece-challenge-1',
  question: 'A parallel RLC circuit has R=100Ω, L=10mH, C=1μF. Find the resonant frequency and Q-factor.',
  options: ['f₀≈1.59kHz, Q≈10', 'f₀≈2.5kHz, Q≈15.9', 'f₀≈5kHz, Q≈20', 'Cannot be calculated'],
  correctAnswer: 0,
  explanation: 'f₀ = 1/(2π√LC) ≈ 1.59kHz. For parallel RLC: Q = ωₒRC ≈ 10. Remember Q relates to bandwidth.',
  difficulty: 'hard',
  department: 'ECE',
  examTip: '💡 Always check if circuit is series or parallel - formulas for Q-factor differ! Q = ωL/R (series) vs Q = R/(ωL) (parallel).',
};

// ============ Mechanical Demo Data ============
export const mechanicalFlashcards: Flashcard[] = [
  {
    id: 'mech-1',
    question: 'What is the first law of thermodynamics?',
    answer: 'Energy cannot be created or destroyed, only converted: ΔU = Q - W',
    department: 'Mechanical',
    topic: 'Thermodynamics',
  },
  {
    id: 'mech-2',
    question: 'Define stress and strain',
    answer: 'Stress = Force/Area (internal resistance), Strain = ΔL/L (deformation ratio)',
    department: 'Mechanical',
    topic: 'Mechanics of Materials',
  },
];

export const mechanicalQuizzes: QuizQuestion[] = [
  {
    id: 'mech-q1',
    question: 'A material has Young\'s modulus E = 200 GPa. If stress = 100 MPa, what is strain?',
    options: ['0.0005', '0.5', '0.0005 (0.05%)', '0.005'],
    correctAnswer: 0,
    explanation: 'Strain = Stress/E = 100 MPa / 200 GPa = 100 × 10⁶ / 200 × 10⁹ = 0.0005 = 0.05%',
    department: 'Mechanical',
    difficulty: 'medium',
  },
  {
    id: 'mech-q2',
    question: 'What is entropy in the context of the second law of thermodynamics?',
    options: ['Heat energy', 'Disorder/randomness measure', 'Work done', 'Temperature change'],
    correctAnswer: 1,
    explanation: 'Entropy (S) measures disorder. Second law: entropy of isolated system always increases. dS ≥ 0',
    department: 'Mechanical',
    difficulty: 'hard',
  },
  {
    id: 'mech-q3',
    question: 'In a heat engine, efficiency = W/Qh. For Carnot engine, max efficiency = ?',
    options: ['100%', '1 - (Tc/Th)', 'W/Qc', 'Th - Tc'],
    correctAnswer: 1,
    explanation: 'Carnot efficiency ηmax = 1 - (Tc/Th) where T is absolute temperature. Most efficient theoretical engine.',
    department: 'Mechanical',
    difficulty: 'hard',
  },
  {
    id: 'mech-q4',
    question: 'What is the SI unit of power?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctAnswer: 1,
    explanation: 'Watt (W) is the SI unit of power. 1 W = 1 J/s. Power = Work/Time',
    department: 'Mechanical',
    difficulty: 'easy',
  },
  {
    id: 'mech-q5',
    question: 'A shaft experiences torsional shear stress. The formula is τ = ?',
    options: ['F/A', 'Tr/J', 'EΔL/L', 'σ/E'],
    correctAnswer: 1,
    explanation: 'Torsional stress τ = (T × r) / J where T is torque, r is radius, J is polar moment of inertia.',
    department: 'Mechanical',
    difficulty: 'hard',
  },
];

export const mechanicalStudyGuide: StudyGuide = {
  id: 'mech-guide-1',
  topic: 'Thermodynamics & Mechanics of Materials',
  summary: 'Study of heat transfer, energy conversion, mechanical properties of materials, stress-strain relationships, and machine design principles.',
  keyDefinitions: [
    { term: 'Stress', definition: 'Internal force per unit area: σ = F/A (Pa or MPa)' },
    { term: 'Strain', definition: 'Deformation per unit original length: ε = ΔL/L (dimensionless)' },
    { term: 'Young\'s Modulus', definition: 'Stiffness measure: E = Stress/Strain (GPa)' },
    { term: 'Entropy', definition: 'Measure of disorder: ΔS_universe > 0 for irreversible processes' },
  ],
  formulas: [
    { concept: 'First Law of Thermodynamics', formula: 'ΔU = Q - W', application: 'Energy balance in systems' },
    { concept: 'Youngs Modulus', formula: 'E = σ/ε = (F/A)/(ΔL/L)', application: 'Determining material stiffness' },
    { concept: 'Carnot Efficiency', formula: 'ηmax = 1 - (Tc/Th)', application: 'Maximum theoretical engine efficiency' },
  ],
  processes: [
    'Isobaric process: constant pressure, W = PΔV',
    'Isochoric process: constant volume, W = 0',
    'Isothermal process: constant temperature, ΔU = 0',
  ],
  department: 'Mechanical',
};

export const mechanicalChallenge: DailyChallenge = {
  id: 'mech-challenge-1',
  question: 'A steel rod (E = 200 GPa) of length 2m and cross-section 50 mm² is subjected to 10 kN tensile force. Calculate the extension.',
  options: ['0.2 mm', '0.5 mm', '1 mm', '2 mm'],
  correctAnswer: 1,
  explanation: 'Extension = (F × L) / (E × A) = (10000 × 2) / (200×10⁹ × 50×10⁻⁶) = 0.5 mm. Always check units!',
  difficulty: 'hard',
  department: 'Mechanical',
  examTip: '🔧 Remember: Stress-Strain analysis depends on units. Convert all to SI (Pa, N, m, mm²). Mistake in unit conversion = wrong answer.',
};

// ============ Civil Demo Data ============
export const civilFlashcards: Flashcard[] = [
  {
    id: 'civil-1',
    question: 'What is the main component of concrete?',
    answer: 'Cement (binder), sand (fine aggregate), coarse aggregate, water, additives',
    department: 'Civil',
    topic: 'Materials',
  },
  {
    id: 'civil-2',
    question: 'Define bearing capacity of soil',
    answer: 'Maximum stress that soil can bear without failure - influenced by soil properties and depth',
    department: 'Civil',
    topic: 'Geotechnical Engineering',
  },
];

export const civilQuizzes: QuizQuestion[] = [
  {
    id: 'civil-q1',
    question: 'What is the water-cement ratio for standard concrete?',
    options: ['0.25', '0.35-0.50', '0.75', '1.0'],
    correctAnswer: 1,
    explanation: 'W/C ratio of 0.35-0.50 is standard. Lower ratio = stronger concrete but harder to work with. Excess water weakens concrete.',
    department: 'Civil',
    difficulty: 'medium',
  },
  {
    id: 'civil-q2',
    question: 'Which soil type has the highest bearing capacity?',
    options: ['Clay', 'Sand and gravel', 'Silt', 'Loam'],
    correctAnswer: 1,
    explanation: 'Sand and gravel provide high bearing capacity (dense, stable). Clay is compressible, silt is intermediate.',
    department: 'Civil',
    difficulty: 'medium',
  },
  {
    id: 'civil-q3',
    question: 'What is the main purpose of reinforcement in concrete?',
    options: ['Reduce cost', 'Provide tensile strength', 'Change color', 'Increase density'],
    correctAnswer: 1,
    explanation: 'Concrete is strong in compression but weak in tension. Steel reinforcement provides tensile strength.',
    department: 'Civil',
    difficulty: 'easy',
  },
  {
    id: 'civil-q4',
    question: 'For a simply supported beam with point load at center, bending moment at center = ?',
    options: ['0', 'WL/8', 'WL/4', 'WL/2'],
    correctAnswer: 2,
    explanation: 'For SSB with central load W: Mmax = WL/4 (at center). Shear force = W/2 on each side.',
    department: 'Civil',
    difficulty: 'hard',
  },
  {
    id: 'civil-q5',
    question: 'What is the compressive strength of M30 concrete?',
    options: ['20 MPa', '25 MPa', '30 MPa', '35 MPa'],
    correctAnswer: 2,
    explanation: 'M30 denotes 30 MPa compressive strength at 28 days. Naming: M = Mix grade, number = strength in MPa.',
    department: 'Civil',
    difficulty: 'easy',
  },
];

export const civilStudyGuide: StudyGuide = {
  id: 'civil-guide-1',
  topic: 'Concrete Design & Structural Analysis',
  summary: 'Properties of concrete, reinforced concrete design, structural analysis of beams and columns, soil mechanics fundamentals.',
  keyDefinitions: [
    { term: 'Bearing Capacity', definition: 'Maximum load per unit area soil can support safely' },
    { term: 'W/C Ratio', definition: 'Water-to-cement ratio affecting concrete strength and workability' },
    { term: 'Grade of Concrete', definition: 'Denoted as M20, M30, M40 (strength in MPa at 28 days)' },
    { term: 'Bending Moment', definition: 'Internal moment causing beam to bend: M = F × distance' },
  ],
  formulas: [
    { concept: 'Bending Moment (SSB)', formula: 'Mmax = WL/4 (central load)', application: 'Beam design and deflection' },
    { concept: 'Shear Force', formula: 'V = dM/dx', application: 'Finding internal shear stresses' },
    { concept: 'Bearing Capacity', formula: 'qult = cNc + γDfNq + 0.5γBNγ', application: 'Foundation design' },
  ],
  processes: [
    'Draw shear and bending moment diagrams',
    'Identify point of maximum stress',
    'Calculate reinforcement required',
  ],
  department: 'Civil',
};

export const civilChallenge: DailyChallenge = {
  id: 'civil-challenge-1',
  question: 'A cantilever beam of length 4m with UDL of 5 kN/m. Maximum bending moment at support = ?',
  options: ['10 kN⋅m', '20 kN⋅m', '40 kN⋅m', '80 kN⋅m'],
  correctAnswer: 2,
  explanation: 'For cantilever with UDL: Mmax = (w × L²)/2 = (5 × 16)/2 = 40 kN⋅m at fixed support.',
  difficulty: 'hard',
  department: 'Civil',
  examTip: '🏗️ Cantilever formulas differ from simply supported beams! Mmax = wL²/2 (cantilever) vs Mmax = wL²/8 (SSB). Always identify support conditions.',
};

// ============ Chemistry Demo Data ============
export const chemistryFlashcards: Flashcard[] = [
  {
    id: 'chem-1',
    question: 'What is polymerization?',
    answer: 'Process where monomers link to form long polymer chains through covalent bonds',
    department: 'Chemistry',
    topic: 'Polymer Chemistry',
  },
  {
    id: 'chem-2',
    question: 'Define pH',
    answer: 'pH = -log[H⁺], measures acidity/basicity. pH < 7 (acidic), pH = 7 (neutral), pH > 7 (basic)',
    department: 'Chemistry',
    topic: 'Acid-Base Chemistry',
  },
];

export const chemistryQuizzes: QuizQuestion[] = [
  {
    id: 'chem-q1',
    question: 'In free radical polymerization, what is the first step?',
    options: ['Propagation', 'Initiation', 'Termination', 'Chain transfer'],
    correctAnswer: 1,
    explanation: 'Initiation creates free radicals from initiator. Propagation adds monomers. Termination ends chain. This is the correct sequence.',
    department: 'Chemistry',
    difficulty: 'medium',
  },
  {
    id: 'chem-q2',
    question: 'Calculate pH of 0.1 M HCl solution?',
    options: ['0.1', '1', '2', '3'],
    correctAnswer: 1,
    explanation: 'HCl is strong acid, fully ionized. [H⁺] = 0.1 M. pH = -log(0.1) = -log(10⁻¹) = 1',
    department: 'Chemistry',
    difficulty: 'easy',
  },
  {
    id: 'chem-q3',
    question: 'What is the oxidation state of sulfur in H2SO4?',
    options: ['+2', '+4', '+6', '-2'],
    correctAnswer: 2,
    explanation: 'In H₂SO₄: H is +1 (2×), O is -2 (4×). S + 2(+1) + 4(-2) = 0, so S = +6 (highly oxidized)',
    department: 'Chemistry',
    difficulty: 'medium',
  },
  {
    id: 'chem-q4',
    question: 'Which factors increase the rate of chemical reaction?',
    options: ['Decrease temperature', 'Decrease concentration', 'Increase surface area', 'All of above'],
    correctAnswer: 2,
    explanation: 'Increased surface area, temperature, concentration, and catalyst all increase reaction rate by increasing collision frequency/energy.',
    department: 'Chemistry',
    difficulty: 'medium',
  },
  {
    id: 'chem-q5',
    question: 'What is the difference between isotopes?',
    options: ['Different atomic number', 'Different neutron number', 'Different electron number', 'None'],
    correctAnswer: 1,
    explanation: 'Isotopes are atoms of same element (same atomic number) with different mass numbers (different neutrons). Example: ¹²C vs ¹⁴C',
    department: 'Chemistry',
    difficulty: 'easy',
  },
];

export const chemistryStudyGuide: StudyGuide = {
  id: 'chem-guide-1',
  topic: 'Organic Chemistry & Reactions',
  summary: 'Polymerization mechanisms, organic reactions, acid-base chemistry, oxidation-reduction, kinetics and equilibrium.',
  keyDefinitions: [
    { term: 'Monomer', definition: 'Small molecule that links to form polymers' },
    { term: 'Polymer', definition: 'Large molecule made of repeating monomer units' },
    { term: 'Free Radical', definition: 'Atom/molecule with unpaired electron, highly reactive' },
    { term: 'Catalyst', definition: 'Substance that speeds reaction without being consumed' },
  ],
  formulas: [
    { concept: 'pH Formula', formula: 'pH = -log[H⁺], pOH = -log[OH⁻]', application: 'Measuring acidity/basicity' },
    { concept: 'Reaction Rate', formula: 'rate = k[A]ᵐ[B]ⁿ (Rate law)', application: 'Predicting reaction speed' },
    { concept: 'Equilibrium Constant', formula: 'Kc = [Products]/[Reactants]', application: 'Determining reaction extent' },
  ],
  processes: [
    'Free radical polymerization: Initiation → Propagation → Termination',
    'Addition reactions: π bonds break, atoms add across',
    'Redox reactions: Oxidation and reduction occur together',
  ],
  department: 'Chemistry',
};

export const chemistryChallenge: DailyChallenge = {
  id: 'chem-challenge-1',
  question: 'A solution has [OH⁻] = 1×10⁻⁵ M. Calculate pOH and pH at 25°C.',
  options: ['pOH=5, pH=9', 'pOH=9, pH=5', 'pOH=10, pH=4', 'Cannot determine'],
  correctAnswer: 0,
  explanation: 'pOH = -log(1×10⁻⁵) = 5. Using pH + pOH = 14: pH = 14 - 5 = 9. Solution is basic.',
  difficulty: 'hard',
  department: 'Chemistry',
  examTip: '⚗️ Always remember: pH + pOH = 14 (at 25°C). pH < 7 = acidic, pH > 7 = basic. [H⁺] × [OH⁻] = Kw = 10⁻¹⁴',
};

// ============ Export Demo Data by Department ============
export const demoDataByDepartment = {
  CSE: {
    flashcards: cseFlashcards,
    quizzes: cseQuizzes,
    guide: cseStudyGuide,
    challenge: cseChallenge,
  },
  ECE: {
    flashcards: eceFlashcards,
    quizzes: eceQuizzes,
    guide: eceStudyGuide,
    challenge: eceChallenge,
  },
  Mechanical: {
    flashcards: mechanicalFlashcards,
    quizzes: mechanicalQuizzes,
    guide: mechanicalStudyGuide,
    challenge: mechanicalChallenge,
  },
  Civil: {
    flashcards: civilFlashcards,
    quizzes: civilQuizzes,
    guide: civilStudyGuide,
    challenge: civilChallenge,
  },
  Chemistry: {
    flashcards: chemistryFlashcards,
    quizzes: chemistryQuizzes,
    guide: chemistryStudyGuide,
    challenge: chemistryChallenge,
  },
};

export const getDemoData = (department: Department) => {
  return demoDataByDepartment[department] || demoDataByDepartment['CSE'];
};