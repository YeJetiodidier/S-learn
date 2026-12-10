// Complete Official Cameroon GCE Board Syllabus Catalog
// Broadly expanded across ALL Ordinary Level (O-Level) & Advanced Level (A-Level) subjects
// covering Science, Arts, and Commercial streams.

export const ACADEMIC_LEVELS = [
  { id: "O-Level", label: "Ordinary Level (O-Level)", short: "O-Level" },
  { id: "A-Level", label: "Advanced Level (A-Level)", short: "A-Level" },
];

export const GCE_STREAMS = [
  { id: "All", label: "All Streams" },
  { id: "Science", label: "Science" },
  { id: "Arts", label: "Arts" },
  { id: "Commercial", label: "Commercial" },
];

const makeModule = (id, title, sectionTitle, topics) => ({
  id,
  title,
  sections: [{ title: sectionTitle, topics }],
});

export const SYLLABUS_CATALOG = {
  "O-Level": [
    /* ═══════════════════ COMMERCIAL (O-LEVEL) ═══════════════════ */
    {
      id: "ol-accounting",
      name: "Accounting",
      code: "0505",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & OHADA Accounts)"],
      accent: "#2563eb",
      icon: "📊",
      modules: [
        {
          id: "ol-acc-m1",
          title: "MODULE 1: Accounting Environment and the OHADA System",
          sections: [
            {
              title: "ACCOUNTING ENVIRONMENT",
              topics: [
                {
                  id: "ol-acc-t1",
                  number: "1",
                  title: "Accounting Environment",
                  periods: "4p",
                  concepts: ["accounting defined", "forms of business organisation", "types of business activities", "role of enterprise in the economy", "role of accounting in business"],
                  objectives: ["Define accounting and explain its purpose", "Identify forms of business organisation (sole trader, partnership, company)", "Classify types of business activities", "Explain the role of accounting in business decision-making"],
                },
              ],
            },
            {
              title: "RECORDING PROCESS AND INTRODUCTION TO OHADA",
              topics: [
                {
                  id: "ol-acc-t2",
                  number: "2-3",
                  title: "Recording Process and Introduction to OHADA Accounting System",
                  periods: "8p",
                  concepts: ["the accounts", "classification of accounts", "double entry principle", "journals (books of original entry)", "the ledger", "trial balance", "accounting equation", "capital and revenue expenditure"],
                  objectives: ["Apply the double entry principle to business transactions", "Classify accounts under the OHADA chart of accounts (Classes 1–8)", "Record transactions in journals, post to ledgers, and extract a trial balance", "Distinguish between capital and revenue expenditure"],
                },
              ],
            },
          ],
        },
        makeModule("ol-acc-m2", "MODULE 2: Cash Controls, Credit & Corrections", "CASH BOOK, RECONCILIATION & ERRORS", [
          {
            id: "ol-acc-t3",
            number: "4",
            title: "Cash Book, Petty Cash and Bank Reconciliation",
            periods: "6p",
            concepts: ["three-column cash book", "contra entries", "imprest system", "unpresented cheques", "bank reconciliation"],
            objectives: ["Prepare two-column, three-column, and analytical petty cash books", "Update the cash book and prepare bank reconciliation statements"],
          },
          {
            id: "ol-acc-t4",
            number: "5",
            title: "Control Accounts, Suspense Account & Correction of Errors",
            periods: "6p",
            concepts: ["sales ledger control", "purchases ledger control", "suspense account", "errors of principle & commission"],
            objectives: ["Prepare receivables and payables control accounts", "Locate and correct errors using journal entries and a suspense account"],
          },
        ]),
        makeModule("ol-acc-m3", "MODULE 3: Financial Statements & Adjustments", "FINAL ACCOUNTS", [
          {
            id: "ol-acc-t5",
            number: "6",
            title: "Final Accounts, Depreciation & Year-End Adjustments",
            periods: "8p",
            concepts: ["income statement", "balance sheet", "accruals & prepayments", "straight-line & reducing depreciation", "bad debts provision"],
            objectives: ["Prepare sole-trader income statements and balance sheets under OHADA", "Calculate depreciation, accruals, prepayments, and bad debt provisions"],
          },
          {
            id: "ol-acc-t6",
            number: "7",
            title: "Partnership & Non-Profit Organisation Accounts",
            periods: "6p",
            concepts: ["appropriation account", "capital & current accounts", "receipts & payments", "income & expenditure"],
            objectives: ["Prepare partnership profit appropriation and current accounts", "Prepare accounts of clubs and non-profit associations"],
          },
        ]),
      ],
    },
    {
      id: "ol-commerce",
      name: "Commerce",
      code: "0520",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Essay & Case Study)"],
      accent: "#0d9488",
      icon: "🏪",
      modules: [
        makeModule("ol-com-m1", "MODULE 1: Production, Trade & Distribution", "HOME & FOREIGN TRADE", [
          {
            id: "ol-com-t1",
            number: "1",
            title: "Nature of Commerce, Production & Specialisation",
            periods: "5p",
            concepts: ["direct vs indirect production", "division of labour", "chain of distribution", "retail & wholesale trade"],
            objectives: ["Explain branches of commerce and aids to trade", "Compare wholesalers, supermarkets, and e-commerce channels"],
          },
          {
            id: "ol-com-t2",
            number: "2",
            title: "International Trade, Customs & Trade Documents",
            periods: "5p",
            concepts: ["exports & imports", "bill of lading", "letter of credit", "CEMAC customs union", "balance of trade"],
            objectives: ["Explain documents used in home and foreign trade", "Describe customs duties and regional trade blocs"],
          },
        ]),
        makeModule("ol-com-m2", "MODULE 2: Aids to Trade & Consumer Protection", "BANKING, INSURANCE & MARKETING", [
          {
            id: "ol-com-t3",
            number: "3",
            title: "Banking, Insurance, Transport & Communication",
            periods: "6p",
            concepts: ["commercial banks", "BEAC central bank", "principles of insurance", "warehousing", "mobile money"],
            objectives: ["Distinguish functions of commercial banks and central banking", "Apply utmost good faith, indemnity, subrogation, and insurable interest"],
          },
          {
            id: "ol-com-t4",
            number: "4",
            title: "Advertising, Sales Promotion & Consumer Protection",
            periods: "5p",
            concepts: ["informative vs persuasive ads", "marketing mix", "consumer rights", "hire purchase"],
            objectives: ["Evaluate advertising media and sales promotion techniques", "Explain consumer protection laws and credit buying"],
          },
        ]),
      ],
    },
    {
      id: "ol-economics",
      name: "Economics",
      code: "0525",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Data Response & Essay)"],
      accent: "#ec4899",
      icon: "📈",
      modules: [
        makeModule("ol-eco-m1", "MODULE 1: Scarcity, Price Theory & Production", "MICROECONOMICS", [
          {
            id: "ol-eco-t1",
            number: "1",
            title: "Scarcity, Choice and Opportunity Cost",
            periods: "4p",
            concepts: ["economic problem", "opportunity cost", "production possibility curve", "economic systems"],
            objectives: ["Explain scarcity, choice, and opportunity cost using PPC diagrams", "Compare market, planned, and mixed economic systems"],
          },
          {
            id: "ol-eco-t2",
            number: "2",
            title: "Demand, Supply and Price Elasticity",
            periods: "6p",
            concepts: ["law of demand", "shifts vs movements", "market equilibrium", "PED & PES calculations", "price controls"],
            objectives: ["Analyse equilibrium price shifts using demand and supply curves", "Calculate and interpret price elasticity of demand and supply"],
          },
          {
            id: "ol-eco-t3",
            number: "3",
            title: "Production, Costs, Revenue & Economies of Scale",
            periods: "6p",
            concepts: ["factors of production", "law of diminishing returns", "fixed & variable costs", "internal & external economies"],
            objectives: ["Calculate total, average, and marginal costs and revenues", "Explain internal and external economies and diseconomies of scale"],
          },
        ]),
        makeModule("ol-eco-m2", "MODULE 2: Money, Public Finance & International Economy", "MACROECONOMICS", [
          {
            id: "ol-eco-t4",
            number: "4",
            title: "Money, Banking, Inflation & Unemployment",
            periods: "6p",
            concepts: ["functions of money", "demand-pull & cost-push inflation", "types of unemployment", "BEAC monetary tools"],
            objectives: ["Explain causes and effects of inflation and unemployment", "Evaluate fiscal and monetary policies"],
          },
          {
            id: "ol-eco-t5",
            number: "5",
            title: "National Income, Public Finance & International Trade",
            periods: "6p",
            concepts: ["GDP & GNP", "direct & indirect taxes", "comparative advantage", "balance of payments", "exchange rates"],
            objectives: ["Distinguish GDP, GNP, and per capita income", "Explain comparative advantage, protectionism, and balance of payments"],
          },
        ]),
      ],
    },

    /* ═══════════════════ SCIENCE (O-LEVEL) ═══════════════════ */
    {
      id: "ol-biology",
      name: "Biology",
      code: "0510",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Essay)"],
      accent: "#10b981",
      icon: "🧬",
      modules: [
        makeModule("ol-bio-m1", "MODULE 1: Cell Biology, Nutrition & Transport", "CELLS & PHYSIOLOGY", [
          {
            id: "ol-bio-t1",
            number: "1",
            title: "Cell Structure, Diffusion and Osmosis",
            periods: "5p",
            concepts: ["plant vs animal cells", "cell organelles", "diffusion", "osmosis", "active transport"],
            objectives: ["Compare structures and functions of plant and animal cells", "Explain movement of substances across selectively permeable membranes"],
          },
          {
            id: "ol-bio-t2",
            number: "2",
            title: "Photosynthesis, Respiration & Human Nutrition",
            periods: "6p",
            concepts: ["chloroplasts", "limiting factors", "digestive enzymes", "villi absorption", "aerobic vs anaerobic respiration"],
            objectives: ["Write balanced equations for photosynthesis and cellular respiration", "Trace mechanical and chemical digestion along the alimentary canal"],
          },
          {
            id: "ol-bio-t3",
            number: "3",
            title: "Transport, Excretion & Coordination in Organisms",
            periods: "6p",
            concepts: ["xylem & phloem", "transpiration", "double circulation", "nephron ultrafiltration", "reflex arc & hormones"],
            objectives: ["Explain transport of water, minerals, sugars, and mammalian blood", "Describe kidney excretion, nervous reflexes, and hormonal control"],
          },
        ]),
        makeModule("ol-bio-m2", "MODULE 2: Genetics, Reproduction & Ecology", "INHERITANCE & ECOSYSTEMS", [
          {
            id: "ol-bio-t4",
            number: "4",
            title: "Cell Division, Mendelian Genetics & Variation",
            periods: "6p",
            concepts: ["mitosis vs meiosis", "alleles & genotypes", "Punnett squares", "sex determination", "mutations"],
            objectives: ["Contrast mitosis and meiosis in growth and gamete formation", "Predict phenotypic and genotypic ratios from monohybrid crosses"],
          },
          {
            id: "ol-bio-t5",
            number: "5",
            title: "Ecology, Food Webs, Nutrient Cycles & Conservation",
            periods: "5p",
            concepts: ["trophic levels", "energy pyramid", "carbon & nitrogen cycles", "pollution", "biodiversity conservation"],
            objectives: ["Explain energy flow and 10% trophic transfer in food chains", "Describe the carbon and nitrogen cycles and human ecological impacts"],
          },
        ]),
      ],
    },
    {
      id: "ol-chemistry",
      name: "Chemistry",
      code: "0515",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#0ea5e9",
      icon: "🧪",
      modules: [
        makeModule("ol-chem-m1", "MODULE 1: Atomic Structure, Bonding & Periodicity", "FOUNDATIONS OF CHEMISTRY", [
          {
            id: "ol-chem-t1",
            number: "1",
            title: "Atomic Structure, Isotopes and Chemical Bonding",
            periods: "6p",
            concepts: ["sub-atomic particles", "isotopes", "electronic configuration", "ionic & covalent bonding", "periodic trends"],
            objectives: ["Determine protons, neutrons, electrons, and electronic structures", "Relate ionic, covalent, and metallic structures to physical properties"],
          },
          {
            id: "ol-chem-t2",
            number: "2",
            title: "The Mole Concept, Stoichiometry, Acids, Bases & Salts",
            periods: "8p",
            concepts: ["molar mass", "molar gas volume", "titration", "pH scale", "salt preparation", "ion tests"],
            objectives: ["Solve stoichiometry and volumetric titration problems", "Select laboratory methods for soluble and insoluble salts"],
          },
        ]),
        makeModule("ol-chem-m2", "MODULE 2: Electrochemistry, Energetics & Metals", "REACTIVITY & ELECTROLYSIS", [
          {
            id: "ol-chem-t3",
            number: "3",
            title: "Electrolysis, Redox, Energetics & Reaction Rates",
            periods: "7p",
            concepts: ["electrolysis", "Faraday's laws", "exothermic & endothermic", "collision theory", "catalysts", "reversible reactions"],
            objectives: ["Predict electrode products during electrolysis of molten and aqueous electrolytes", "Explain factors affecting reaction rate and dynamic equilibrium"],
          },
          {
            id: "ol-chem-t4",
            number: "4",
            title: "Reactivity Series, Extraction of Metals & Non-Metals",
            periods: "6p",
            concepts: ["blast furnace (iron)", "Hall-Heroult (aluminium)", "Haber process", "Contact process", "rusting prevention"],
            objectives: ["Explain industrial extraction of iron, aluminium, ammonia, and sulphuric acid", "Relate metal extraction method to position in the reactivity series"],
          },
        ]),
        makeModule("ol-chem-m3", "MODULE 3: Organic Chemistry & Polymers", "HYDROCARBONS", [
          {
            id: "ol-chem-t5",
            number: "5",
            title: "Alkanes, Alkenes, Alcohols, Carboxylic Acids & Polymers",
            periods: "7p",
            concepts: ["homologous series", "isomerism", "cracking", "addition & substitution", "esterification", "polymers"],
            objectives: ["Name and draw structural isomers of organic compounds", "Explain fractional distillation, cracking, fermentation, and polymerisation"],
          },
        ]),
      ],
    },
    {
      id: "ol-food-nutrition",
      name: "Food and Nutrition",
      code: "0540",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)", "Paper 3 (Practical)"],
      accent: "#f97316",
      icon: "🥗",
      modules: [
        makeModule("ol-fn-m1", "MODULE 1: Nutrients, Meal Planning & Food Science", "HUMAN NUTRITION", [
          {
            id: "ol-fn-t1",
            number: "1",
            title: "Macronutrients, Micronutrients & Balanced Diets",
            periods: "6p",
            concepts: ["carbohydrates & proteins", "lipids", "vitamins & minerals", "deficiency diseases", "dietary needs"],
            objectives: ["Classify nutrients by chemical composition, biological role, and food sources", "Plan balanced meals for infants, adolescents, pregnant women, and elders"],
          },
          {
            id: "ol-fn-t2",
            number: "2",
            title: "Food Preservation, Hygiene & Cooking Methods",
            periods: "5p",
            concepts: ["food spoilage", "pasteurisation & drying", "kitchen hygiene", "moist & dry heat methods", "raising agents"],
            objectives: ["Explain microbial causes of food poisoning and preservation methods", "Compare heat transfer and nutrient retention across cooking methods"],
          },
        ]),
      ],
    },
    {
      id: "ol-geography",
      name: "Geography",
      code: "0550",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ & Map Reading)", "Paper 2 (Structured & Essay)"],
      accent: "#16a34a",
      icon: "🌍",
      modules: [
        makeModule("ol-geo-m1", "MODULE 1: Physical Geography & Map Work", "GEOMORPHOLOGY & CLIMATOLOGY", [
          {
            id: "ol-geo-t1",
            number: "1",
            title: "Map Reading, Plate Tectonics, Weathering & Rivers",
            periods: "6p",
            concepts: ["contour lines & scale", "plate boundaries", "volcanism & earthquakes", "fluvial landforms", "coastal erosion"],
            objectives: ["Interpret topographic maps, bearings, gradients, and cross-sections", "Explain landforms created by tectonics, rivers, and waves"],
          },
          {
            id: "ol-geo-t2",
            number: "2",
            title: "Weather, Climate, Vegetation & Soils",
            periods: "5p",
            concepts: ["rainfall types", "Stevenson screen", "equatorial vs tropical climate", "soil profile", "deforestation"],
            objectives: ["Explain convectional, relief, and frontal rainfall mechanisms", "Relate Cameroon's climate zones to natural vegetation and agriculture"],
          },
        ]),
        makeModule("ol-geo-m2", "MODULE 2: Human & Cameroon Geography", "POPULATION & DEVELOPMENT", [
          {
            id: "ol-geo-t3",
            number: "3",
            title: "Population, Settlement & Economic Geography of Cameroon",
            periods: "6p",
            concepts: ["population pyramid", "demographic transition", "urbanisation", "cash & food crops", "industrialisation"],
            objectives: ["Analyse demographic transition and rural-urban migration in Cameroon", "Evaluate Cameroon's agricultural, energy, and transport infrastructure"],
          },
        ]),
      ],
    },
    {
      id: "ol-geology",
      name: "Geology",
      code: "0555",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Map Work)"],
      accent: "#b45309",
      icon: "🪨",
      modules: [
        makeModule("ol-geol-m1", "MODULE 1: Earth Structure, Minerals & Rocks", "PETROLOGY & STRATIGRAPHY", [
          {
            id: "ol-geol-t1",
            number: "1",
            title: "Earth's Interior, Mineralogy and the Rock Cycle",
            periods: "6p",
            concepts: ["crust mantle core", "Mohs hardness scale", "igneous rocks", "sedimentary rocks", "metamorphism"],
            objectives: ["Identify common rock-forming minerals using physical properties", "Classify igneous, sedimentary, and metamorphic rocks by texture and origin"],
          },
          {
            id: "ol-geol-t2",
            number: "2",
            title: "Structural Geology, Fossils & Cameroon Volcanic Line",
            periods: "6p",
            concepts: ["folds and faults", "unconformities", "index fossils", "Cameroon Volcanic Line", "Mount Cameroon"],
            objectives: ["Interpret geological cross-sections, dip, strike, and stratigraphic order", "Describe the geology and hazards of the Cameroon Volcanic Line"],
          },
        ]),
      ],
    },
    {
      id: "ol-human-biology",
      name: "Human Biology",
      code: "0565",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#e11d48",
      icon: "🫀",
      modules: [
        makeModule("ol-hb-m1", "MODULE 1: Human Organ Systems & Homeostasis", "ANATOMY & PHYSIOLOGY", [
          {
            id: "ol-hb-t1",
            number: "1",
            title: "Circulatory, Respiratory, Skeletal & Nervous Systems",
            periods: "7p",
            concepts: ["heart & blood vessels", "alveoli gas exchange", "synapses & reflexes", "homeostasis", "kidney nephron"],
            objectives: ["Explain double circulation, blood clotting, and gaseous exchange", "Describe reflex arcs, endocrine coordination, and osmoregulation"],
          },
          {
            id: "ol-hb-t2",
            number: "2",
            title: "Human Reproduction, Immunity & Infectious Diseases",
            periods: "6p",
            concepts: ["menstrual cycle", "placenta", "malaria & cholera", "vaccination", "antibodies & sanitation"],
            objectives: ["Explain hormonal regulation of reproduction and foetal development", "Distinguish active and passive immunity and disease control measures"],
          },
        ]),
      ],
    },
    {
      id: "ol-mathematics",
      name: "Mathematics",
      code: "0570",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#6366f1",
      icon: "📐",
      modules: [
        makeModule("ol-math-m1", "MODULE 1: Number Systems, Sets & Algebra", "NUMBERS & ALGEBRA", [
          {
            id: "ol-math-t1",
            number: "1",
            title: "Sets, Venn Diagrams, Logic & Quadratic Equations",
            periods: "6p",
            concepts: ["Venn diagrams", "truth tables", "indices & surds", "factorisation", "quadratic formula"],
            objectives: ["Solve three-set cardinality and logical truth-table problems", "Solve linear, simultaneous, and quadratic equations accurately"],
          },
          {
            id: "ol-math-t2",
            number: "2",
            title: "Functions, Inequalities, Variation & Sequences",
            periods: "5p",
            concepts: ["composite & inverse functions", "linear programming", "direct & inverse variation", "arithmetic sequences"],
            objectives: ["Evaluate composite and inverse functions", "Graph feasible regions for linear inequalities"],
          },
        ]),
        makeModule("ol-math-m2", "MODULE 2: Geometry, Trigonometry, Vectors & Statistics", "GEOMETRY & DATA", [
          {
            id: "ol-math-t3",
            number: "3",
            title: "Trigonometry, Circle Theorems, Vectors & Matrices",
            periods: "7p",
            concepts: ["SOHCAHTOA", "sine & cosine rules", "bearings", "circle theorems", "2x2 matrices", "transformations"],
            objectives: ["Apply sine and cosine rules to triangles and three-figure bearings", "Use matrices and vectors to represent geometric transformations"],
          },
          {
            id: "ol-math-t4",
            number: "4",
            title: "Mensuration, Statistics & Probability",
            periods: "5p",
            concepts: ["surface area & volume", "mean median mode", "cumulative frequency", "probability trees"],
            objectives: ["Calculate areas and volumes of prisms, cylinders, cones, and spheres", "Compute grouped-data averages, quartiles, and compound probabilities"],
          },
        ]),
      ],
    },
    {
      id: "ol-add-math",
      name: "Additional Mathematics",
      code: "0575",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#4f46e5",
      icon: "∑",
      modules: [
        makeModule("ol-am-m1", "MODULE 1: Polynomials, Series, Permutations & Calculus", "ADVANCED O-LEVEL MATH", [
          {
            id: "ol-am-t1",
            number: "1",
            title: "Remainder & Factor Theorems, Series, Permutations & Logarithms",
            periods: "6p",
            concepts: ["polynomial division", "AP & GP series", "binomial expansion", "nPr & nCr", "logarithmic equations"],
            objectives: ["Factorise cubic polynomials using factor and remainder theorems", "Compute sums of AP/GP series and binomial expansions"],
          },
          {
            id: "ol-am-t2",
            number: "2",
            title: "Introductory Differentiation, Integration & Coordinate Geometry",
            periods: "7p",
            concepts: ["gradient of a curve", "stationary points", "area under a curve", "equation of a circle", "trig identities"],
            objectives: ["Differentiate and integrate polynomial and trig expressions", "Solve tangent, normal, optimisation, and kinematics problems"],
          },
        ]),
      ],
    },
    {
      id: "ol-physics",
      name: "Physics",
      code: "0580",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#f59e0b",
      icon: "⚡",
      modules: [
        makeModule("ol-phy-m1", "MODULE 1: Mechanics, Energy & Thermal Physics", "FORCES, MOTION & HEAT", [
          {
            id: "ol-phy-t1",
            number: "1",
            title: "Motion, Forces, Newton's Laws & Energy",
            periods: "6p",
            concepts: ["velocity-time graphs", "Newton's laws", "momentum", "work & power", "efficiency", "pressure & Archimedes"],
            objectives: ["Apply kinematics equations and conservation of momentum", "Calculate work, energy transfers, pressure, and machine efficiency"],
          },
          {
            id: "ol-phy-t2",
            number: "2",
            title: "Thermal Physics, Specific Heat & Gas Laws",
            periods: "5p",
            concepts: ["conduction convection radiation", "specific heat capacity", "latent heat", "Boyle's & Charles's laws"],
            objectives: ["Solve Q = mcΔT and Q = mL thermal energy problems", "Apply ideal gas relationships between pressure, volume, and Kelvin temperature"],
          },
        ]),
        makeModule("ol-phy-m2", "MODULE 2: Waves, Optics, Electricity & Nuclear Physics", "WAVES & ELECTRICITY", [
          {
            id: "ol-phy-t3",
            number: "3",
            title: "Waves, Optics, Electricity, Magnetism & Radioactivity",
            periods: "7p",
            concepts: ["v = fλ", "Snell's law & lenses", "Ohm's law", "series & parallel circuits", "transformers", "half-life"],
            objectives: ["Solve ray optics, Ohm's law, circuit resistance, and power problems", "Compare alpha, beta, and gamma emissions and compute half-life"],
          },
        ]),
      ],
    },
    {
      id: "ol-cs",
      name: "Computer Science",
      code: "0595",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)"],
      accent: "#8b5cf6",
      icon: "💻",
      modules: [
        makeModule("ol-cs-m1", "MODULE 1: Architecture, Logic & Data Representation", "COMPUTING FOUNDATIONS", [
          {
            id: "ol-cs-t1",
            number: "1",
            title: "Binary, Hexadecimal, Logic Gates & Computer Hardware",
            periods: "6p",
            concepts: ["binary & hex", "two's complement", "AND OR NOT XOR gates", "truth tables", "CPU fetch-execute cycle"],
            objectives: ["Convert numbers between denary, binary, and hexadecimal", "Construct truth tables and explain the von Neumann architecture"],
          },
          {
            id: "ol-cs-t2",
            number: "2",
            title: "Algorithms, Pseudocode, Flowcharts & Relational Databases",
            periods: "7p",
            concepts: ["flowcharts", "pseudocode", "loops & arrays", "trace tables", "primary & foreign keys"],
            objectives: ["Write structured pseudocode and dry-run algorithms with trace tables", "Design normalised database tables and SQL SELECT queries"],
          },
        ]),
      ],
    },
    {
      id: "ol-ict",
      name: "Information and Communication Technology (ICT)",
      code: "0596",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)", "Paper 3 (Practical)"],
      accent: "#06b6d4",
      icon: "🌐",
      modules: [
        makeModule("ol-ict-m1", "MODULE 1: Networks, Productivity & Digital Security", "ICT SYSTEMS", [
          {
            id: "ol-ict-t1",
            number: "1",
            title: "Computer Networks, Internet Protocols & Cybersecurity",
            periods: "6p",
            concepts: ["LAN & WAN", "star/bus/ring topologies", "TCP/IP & HTTP", "malware & firewalls", "encryption"],
            objectives: ["Compare network topologies, transmission media, and internet protocols", "Explain encryption, authentication, and network security"],
          },
          {
            id: "ol-ict-t2",
            number: "2",
            title: "Spreadsheets, Databases & System Development Life Cycle",
            periods: "6p",
            concepts: ["IF/SUMIF/VLOOKUP", "relational databases", "SDLC phases", "digital ethics & copyright"],
            objectives: ["Apply spreadsheet functions and queries to data problems", "Explain analysis, design, implementation, testing, and maintenance in SDLC"],
          },
        ]),
      ],
    },

    /* ═══════════════════ ARTS (O-LEVEL) ═══════════════════ */
    {
      id: "ol-english",
      name: "English Language",
      code: "0530",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Grammar)", "Paper 2 (Directed Writing, Essay & Summary)"],
      accent: "#14b8a6",
      icon: "✍️",
      modules: [
        makeModule("ol-eng-m1", "MODULE 1: Composition, Directed Writing & Comprehension", "COMMUNICATION SKILLS", [
          {
            id: "ol-eng-t1",
            number: "1",
            title: "Directed Writing, Formal Letters, Speeches & Essays",
            periods: "6p",
            concepts: ["formal letter format", "speech & report writing", "argumentative essays", "register & tone"],
            objectives: ["Write structured formal letters, reports, speeches, and essays", "Adapt tone, vocabulary, and cohesion to audience and purpose"],
          },
          {
            id: "ol-eng-t2",
            number: "2",
            title: "Comprehension, Summary & Grammar Mastery",
            periods: "5p",
            concepts: ["inference", "paraphrasing", "concise summary", "subject-verb concord", "reported speech & clauses"],
            objectives: ["Answer inferential comprehension questions and produce concise summaries", "Apply grammatical accuracy in tense, concord, and sentence transformation"],
          },
        ]),
      ],
    },
    {
      id: "ol-literature",
      name: "Literature in English",
      code: "0535",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Unseen)", "Paper 2 (Drama, Prose & Poetry)"],
      accent: "#a855f7",
      icon: "📖",
      modules: [
        makeModule("ol-lit-m1", "MODULE 1: Literary Appreciation, Drama, Prose & Poetry", "GENRES & CRITICISM", [
          {
            id: "ol-lit-t1",
            number: "1",
            title: "Literary Devices, Poetic Forms & Unseen Appreciation",
            periods: "6p",
            concepts: ["imagery & metaphor", "irony & satire", "tone & mood", "rhyme & metre", "characterisation"],
            objectives: ["Identify and analyse figures of speech and structural techniques", "Evaluate theme, tone, and speaker attitude in unseen poems and passages"],
          },
          {
            id: "ol-lit-t2",
            number: "2",
            title: "African & Shakespearean Drama and Prose Analysis",
            periods: "6p",
            concepts: ["plot arc", "tragic hero", "conflict & setting", "narrative point of view", "textual evidence"],
            objectives: ["Construct thesis-driven literary essays supported by textual references", "Analyse socio-cultural themes in Cameroon, African, and Shakespearean works"],
          },
        ]),
      ],
    },
    {
      id: "ol-french",
      name: "French",
      code: "0545",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Grammar)", "Paper 2 (Composition & Translation)"],
      accent: "#3b82f6",
      icon: "🇫🇷",
      modules: [
        makeModule("ol-fr-m1", "MODULE 1: Grammaire, Compréhension & Expression Écrite", "LANGUE FRANÇAISE", [
          {
            id: "ol-fr-t1",
            number: "1",
            title: "Temps Verbaux, Pronoms & Accords Grammaticaux",
            periods: "6p",
            concepts: ["passé composé vs imparfait", "futur & conditionnel", "subjonctif", "pronoms COD/COI", "discours indirect"],
            objectives: ["Conjugate regular and irregular verbs accurately across GCE tenses", "Apply pronoun replacement and past participle agreement rules"],
          },
          {
            id: "ol-fr-t2",
            number: "2",
            title: "Traduction (Version & Thème) et Rédaction",
            periods: "5p",
            concepts: ["translation idioms", "faux amis", "letter & essay writing", "reading comprehension"],
            objectives: ["Translate passages idiomatically between English and French", "Write coherent descriptive, narrative, and argumentative essays in French"],
          },
        ]),
      ],
    },
    {
      id: "ol-sbe-french",
      name: "Special Bilingual Education French",
      code: "0546",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Bilingual Essay & Literature)"],
      accent: "#2563eb",
      icon: "🗣️",
      modules: [
        makeModule("ol-sbe-m1", "MODULE 1: Bilingual Expression & Francophone Culture", "EDUCATION BILINGUE", [
          {
            id: "ol-sbe-t1",
            number: "1",
            title: "Advanced Bilingual Comprehension, Summary & Translation",
            periods: "6p",
            concepts: ["résumé de texte", "commentaire dirigé", "traduction avancée", "registres de langue"],
            objectives: ["Produce accurate French summaries and bilingual analyses", "Demonstrate stylistic command across formal and literary registers"],
          },
        ]),
      ],
    },
    {
      id: "ol-history",
      name: "History",
      code: "0560",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Essay)"],
      accent: "#d97706",
      icon: "🏛️",
      modules: [
        makeModule("ol-hist-m1", "MODULE 1: Cameroon, African & World History", "MODERN HISTORY", [
          {
            id: "ol-hist-t1",
            number: "1",
            title: "Cameroon History: Pre-Colonial, German, Mandate & Reunification",
            periods: "7p",
            concepts: ["Germano-Douala Treaty 1884", "Mandate & Trusteeship", "UPC & nationalism", "1961 Plebiscite", "1972 Unitary State"],
            objectives: ["Trace Cameroon's political evolution from 1884 to the 1972 Unitary State", "Evaluate causes and outcomes of the 1961 Southern Cameroons plebiscite"],
          },
          {
            id: "ol-hist-t2",
            number: "2",
            title: "African Decolonisation & 20th Century World Events",
            periods: "6p",
            concepts: ["Berlin Conference 1884-85", "World Wars I & II", "League of Nations & UNO", "Cold War", "OAU / AU"],
            objectives: ["Analyse causes and consequences of World Wars I and II", "Assess the role of the United Nations and African Union"],
          },
        ]),
      ],
    },
    {
      id: "ol-citizenship",
      name: "Citizenship Education",
      code: "0562",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Essay)"],
      accent: "#059669",
      icon: "⚖️",
      modules: [
        makeModule("ol-cit-m1", "MODULE 1: Civic Rights, Governance & Global Citizenship", "CIVICS & LAW", [
          {
            id: "ol-cit-t1",
            number: "1",
            title: "The State, Constitution, Human Rights & Democracy",
            periods: "5p",
            concepts: ["separation of powers", "rule of law", "UDHR human rights", "electoral process", "national symbols"],
            objectives: ["Explain the executive, legislative, and judicial arms of government in Cameroon", "Identify fundamental human rights and civic duties"],
          },
          {
            id: "ol-cit-t2",
            number: "2",
            title: "Social Cohesion, Environment & International Organisations",
            periods: "5p",
            concepts: ["national integration", "anti-corruption", "peace resolution", "CEMAC, AU, UN & Commonwealth"],
            objectives: ["Discuss mechanisms for national unity and ethical governance", "Explain Cameroon's participation in CEMAC, AU, UN, and Commonwealth"],
          },
        ]),
      ],
    },
    {
      id: "ol-religious",
      name: "Religious Studies",
      code: "0585",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Essay)"],
      accent: "#7c3aed",
      icon: "🕊️",
      modules: [
        makeModule("ol-rel-m1", "MODULE 1: Sacred Texts, Ethics & Comparative Religion", "RELIGIOUS THOUGHT", [
          {
            id: "ol-rel-t1",
            number: "1",
            title: "Old & New Testament Themes, Islam & African Traditional Religion",
            periods: "6p",
            concepts: ["covenant & prophecy", "Gospel parables", "Five Pillars of Islam", "African Traditional Religion", "moral ethics"],
            objectives: ["Explain core teachings, parables, and historical contexts of sacred texts", "Apply religious ethical principles to family, justice, and peace"],
          },
        ]),
      ],
    },
    {
      id: "ol-logic",
      name: "Logic",
      code: "0590",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Proofs)"],
      accent: "#475569",
      icon: "🧠",
      modules: [
        makeModule("ol-log-m1", "MODULE 1: Deductive Reasoning, Syllogisms & Fallacies", "FORMAL & INFORMAL LOGIC", [
          {
            id: "ol-log-t1",
            number: "1",
            title: "Arguments, Categorical Syllogisms & Square of Opposition",
            periods: "6p",
            concepts: ["premises & conclusions", "validity vs soundness", "A E I O propositions", "mood & figure", "Venn validity tests"],
            objectives: ["Distinguish deductive from inductive arguments and validity from soundness", "Test categorical syllogisms using rules and Venn diagrams"],
          },
          {
            id: "ol-log-t2",
            number: "2",
            title: "Symbolic Logic, Truth Tables & Informal Fallacies",
            periods: "6p",
            concepts: ["propositional connectives", "truth tables", "tautology & contradiction", "ad hominem & straw man"],
            objectives: ["Evaluate compound propositions using truth tables and natural deduction", "Identify and correct informal fallacies in arguments"],
          },
        ]),
      ],
    },
  ],

  "A-Level": [
    /* ═══════════════════ COMMERCIAL (A-LEVEL) ═══════════════════ */
    {
      id: "al-accounting",
      name: "Accounting",
      code: "0705",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Financial & OHADA Accounting)", "Paper 3 (Cost & Management Accounting)"],
      accent: "#2563eb",
      icon: "📊",
      modules: [
        makeModule("al-acc-m1", "MODULE 1: Revised OHADA Framework & Company Accounts", "FINANCIAL REPORTING", [
          {
            id: "al-acc-t1",
            number: "1",
            title: "OHADA Accounting Principles, Conventions & Classes 1–8",
            periods: "6p",
            concepts: ["going concern", "accrual basis", "prudence", "OHADA chart of accounts", "financial statements"],
            objectives: ["Apply Revised OHADA conventions to complex corporate transactions", "Prepare income statements, balance sheets, and cash flow statements"],
          },
          {
            id: "al-acc-t2",
            number: "2",
            title: "Company Accounts, Share Issues & Ratio Analysis",
            periods: "8p",
            concepts: ["share capital", "legal reserves (10%)", "profit appropriation", "debentures", "liquidity & profitability ratios"],
            objectives: ["Account for share issues, calls in arrears, and profit appropriation", "Interpret financial performance using accounting ratios"],
          },
        ]),
        makeModule("al-acc-m2", "MODULE 2: Cost & Management Accounting", "COSTING & BUDGETS", [
          {
            id: "al-acc-t3",
            number: "3",
            title: "Marginal Costing, Break-Even, Budgeting & Variance Analysis",
            periods: "8p",
            concepts: ["contribution margin", "break-even point", "flexible budgets", "material & labour variances", "NPV & IRR"],
            objectives: ["Use marginal costing and CVP analysis for short-term decisions", "Calculate and interpret standard costing variances and NPV/IRR"],
          },
        ]),
      ],
    },
    {
      id: "al-economics",
      name: "Economics",
      code: "0725",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Data Response & Essay)", "Paper 3 (Applied Economics)"],
      accent: "#ec4899",
      icon: "🏛️",
      modules: [
        makeModule("al-eco-m1", "MODULE 1: Price Theory, Market Structures & Welfare", "MICROECONOMICS", [
          {
            id: "al-eco-t1",
            number: "1",
            title: "Consumer Behaviour, Theory of the Firm & Market Structures",
            periods: "8p",
            concepts: ["indifference curves", "MC = MR equilibrium", "perfect competition", "monopoly & oligopoly", "market failure"],
            objectives: ["Compare short-run and long-run equilibrium across market structures", "Evaluate externalities, public goods, and government intervention"],
          },
        ]),
        makeModule("al-eco-m2", "MODULE 2: Macroeconomics, Money & International Trade", "MACROECONOMICS", [
          {
            id: "al-eco-t2",
            number: "2",
            title: "National Income, AD-AS Model, Policy & Balance of Payments",
            periods: "8p",
            concepts: ["GDP & multiplier", "AD-AS curves", "Phillips curve", "fiscal & monetary policy", "exchange rates"],
            objectives: ["Analyse macroeconomic shocks and multiplier effects using AD-AS diagrams", "Evaluate monetary, fiscal, and supply-side policies"],
          },
        ]),
      ],
    },
    {
      id: "al-commerce",
      name: "Commerce",
      code: "0720",
      stream: "Commercial",
      category: "Commercial",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Business & Trade Strategy)"],
      accent: "#0d9488",
      icon: "💼",
      modules: [
        makeModule("al-com-m1", "MODULE 1: Corporate Management, Marketing & Trade Finance", "BUSINESS & COMMERCE", [
          {
            id: "al-com-t1",
            number: "1",
            title: "Business Organisation, Marketing Mix & Strategic Management",
            periods: "6p",
            concepts: ["corporate governance", "4Ps marketing mix", "market segmentation", "capital markets", "international trade finance"],
            objectives: ["Evaluate corporate financing options, stock exchanges, and trade credit", "Design effective marketing and distribution strategies"],
          },
        ]),
      ],
    },

    /* ═══════════════════ SCIENCE (A-LEVEL) ═══════════════════ */
    {
      id: "al-biology",
      name: "Biology",
      code: "0710",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured & Essay)", "Paper 3 (Practical)"],
      accent: "#10b981",
      icon: "🔬",
      modules: [
        makeModule("al-bio-m1", "MODULE 1: Biochemistry, Bioenergetics & Molecular Genetics", "CELLULAR & MOLECULAR BIOLOGY", [
          {
            id: "al-bio-t1",
            number: "1",
            title: "Enzyme Kinetics, Cellular Respiration & Photosynthesis",
            periods: "8p",
            concepts: ["Michaelis-Menten", "glycolysis & Krebs cycle", "oxidative phosphorylation", "Calvin cycle", "chemiosmosis"],
            objectives: ["Explain competitive and non-competitive inhibition of enzymes", "Trace ATP yields across aerobic respiration and photosynthesis"],
          },
          {
            id: "al-bio-t2",
            number: "2",
            title: "DNA Replication, Gene Expression, Immunity & Homeostasis",
            periods: "8p",
            concepts: ["transcription & translation", "lac operon", "biotechnology & PCR", "humoral immunity", "action potential"],
            objectives: ["Describe molecular mechanisms of DNA replication and protein synthesis", "Explain action potentials, nephron counter-current exchange, and PCR"],
          },
        ]),
      ],
    },
    {
      id: "al-chemistry",
      name: "Chemistry",
      code: "0715",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Physical, Inorganic & Organic)", "Paper 3 (Practical)"],
      accent: "#0ea5e9",
      icon: "🧪",
      modules: [
        makeModule("al-chem-m1", "MODULE 1: Physical Chemistry — Energetics, Kinetics & Equilibria", "PHYSICAL CHEMISTRY", [
          {
            id: "al-chem-t1",
            number: "1",
            title: "Hess's Law, Born-Haber Cycles, Kinetics & Equilibria",
            periods: "8p",
            concepts: ["lattice energy", "rate equations", "Arrhenius equation", "Kc & Kp", "buffer solutions", "electrode potentials"],
            objectives: ["Construct Born-Haber cycles and deduce mechanisms from rate laws", "Solve Kc, Kp, Ka, pH buffer, and standard cell EMF calculations"],
          },
        ]),
        makeModule("al-chem-m2", "MODULE 2: Inorganic Periodicity & Organic Synthesis", "INORGANIC & ORGANIC CHEMISTRY", [
          {
            id: "al-chem-t2",
            number: "2",
            title: "Transition Metals, Mechanisms (SN1/SN2) & Spectroscopy",
            periods: "8p",
            concepts: ["complex ions & ligands", "SN1 vs SN2", "electrophilic substitution", "carbonyls & amines", "IR & NMR spectroscopy"],
            objectives: ["Explain variable oxidation states, colour, and catalysis in d-block elements", "Draw curly-arrow mechanisms and plan multi-step organic syntheses"],
          },
        ]),
      ],
    },
    {
      id: "al-food-science",
      name: "Food Science and Nutrition",
      code: "0740",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)", "Paper 3 (Practical)"],
      accent: "#f97316",
      icon: "🥗",
      modules: [
        makeModule("al-fsn-m1", "MODULE 1: Food Chemistry, Microbiology & Clinical Nutrition", "ADVANCED FOOD SCIENCE", [
          {
            id: "al-fsn-t1",
            number: "1",
            title: "Food Macromolecules, Enzymatic Browning & Food Safety (HACCP)",
            periods: "6p",
            concepts: ["Maillard reaction", "emulsions & gels", "food microbiology", "HACCP", "therapeutic diets"],
            objectives: ["Explain chemical changes in proteins, lipids, and carbohydrates during processing", "Apply HACCP quality assurance and design therapeutic diets"],
          },
        ]),
      ],
    },
    {
      id: "al-geography",
      name: "Geography",
      code: "0750",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Physical Geography)", "Paper 3 (Human & Cameroon Geography)"],
      accent: "#16a34a",
      icon: "🌍",
      modules: [
        makeModule("al-geo-m1", "MODULE 1: Atmospheric, Fluvial, Tectonic & Human Systems", "ADVANCED GEOGRAPHY", [
          {
            id: "al-geo-t1",
            number: "1",
            title: "Climatology, Hydrology, Geomorphology & Biogeography",
            periods: "7p",
            concepts: ["tri-cellular circulation", "drainage basin hydrology", "slope evolution", "soil catenas", "biomes"],
            objectives: ["Analyse global atmospheric circulation and urban microclimates", "Evaluate drainage basin storm hydrographs and slope processes"],
          },
          {
            id: "al-geo-t2",
            number: "2",
            title: "Urban Systems, Industrial Location & Regional Development",
            periods: "6p",
            concepts: ["Weber & von Thunen models", "Christaller central place", "globalisation", "sustainable cities"],
            objectives: ["Apply classical spatial models to agriculture, industry, and urban hierarchies", "Assess regional development strategies in Cameroon"],
          },
        ]),
      ],
    },
    {
      id: "al-geology",
      name: "Geology",
      code: "0755",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Theory)", "Paper 3 (Practical & Maps)"],
      accent: "#b45309",
      icon: "🪨",
      modules: [
        makeModule("al-geol-m1", "MODULE 1: Mineralogy, Petrology, Plate Tectonics & Economic Geology", "ADVANCED GEOLOGY", [
          {
            id: "al-geol-t1",
            number: "1",
            title: "Crystallography, Magmatic Differentiation & Structural Maps",
            periods: "7p",
            concepts: ["Bowen's reaction series", "metamorphic facies", "stereonets & faults", "ore deposits", "hydrogeology"],
            objectives: ["Explain magma evolution using Bowen's reaction series", "Construct structural cross-sections and interpret ore exploration data"],
          },
        ]),
      ],
    },
    {
      id: "al-pmm",
      name: "Pure Mathematics with Mechanics",
      code: "0765",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Pure Mathematics)", "Paper 3 (Mechanics)"],
      accent: "#6366f1",
      icon: "∫",
      modules: [
        makeModule("al-pmm-m1", "MODULE 1: Calculus, Complex Numbers & Differential Equations", "PURE MATHEMATICS", [
          {
            id: "al-pmm-t1",
            number: "1",
            title: "Differentiation, Integration, Partial Fractions & ODEs",
            periods: "8p",
            concepts: ["implicit & parametric differentiation", "integration by parts", "partial fractions", "separable ODEs", "Maclaurin series"],
            objectives: ["Differentiate and integrate advanced algebraic, trig, and exponential functions", "Solve first-order differential equations with boundary conditions"],
          },
          {
            id: "al-pmm-t2",
            number: "2",
            title: "Complex Numbers, Vectors & Mechanics (Dynamics & Statics)",
            periods: "8p",
            concepts: ["Argand diagrams", "De Moivre's theorem", "3D vectors", "projectiles", "friction & rigid bodies", "impulse & momentum"],
            objectives: ["Apply vector equations of lines and planes in 3D space", "Solve projectile, circular motion, equilibrium, and collision problems"],
          },
        ]),
      ],
    },
    {
      id: "al-pms",
      name: "Pure Mathematics with Statistics",
      code: "0770",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Pure Mathematics)", "Paper 3 (Probability & Statistics)"],
      accent: "#4f46e5",
      icon: "📉",
      modules: [
        makeModule("al-pms-m1", "MODULE 1: Pure Calculus & Statistical Inference", "PROBABILITY & STATISTICS", [
          {
            id: "al-pms-t1",
            number: "1",
            title: "Probability Distributions: Binomial, Poisson & Normal",
            periods: "7p",
            concepts: ["conditional probability", "discrete & continuous PDFs", "Binomial & Poisson", "Normal approximation", "expectation & variance"],
            objectives: ["Model real-world phenomena with Binomial, Poisson, and Normal distributions", "Compute expectation, variance, and cumulative probabilities"],
          },
          {
            id: "al-pms-t2",
            number: "2",
            title: "Hypothesis Testing, Chi-Squared & Regression",
            periods: "7p",
            concepts: ["z-test & t-test", "confidence intervals", "chi-squared goodness of fit", "correlation & least-squares regression"],
            objectives: ["Conduct one-tailed and two-tailed hypothesis tests", "Compute Pearson correlation and regression lines"],
          },
        ]),
      ],
    },
    {
      id: "al-further-math",
      name: "Further Mathematics",
      code: "0775",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Further Pure)", "Paper 3 (Further Mechanics & Stats)"],
      accent: "#7c3aed",
      icon: "∞",
      modules: [
        makeModule("al-fm-m1", "MODULE 1: Linear Algebra, Hyperbolic Functions & Second-Order ODEs", "FURTHER PURE & APPLIED", [
          {
            id: "al-fm-t1",
            number: "1",
            title: "Group Theory, Eigenvalues, Polar Curves & Second-Order ODEs",
            periods: "8p",
            concepts: ["group axioms & Lagrange", "3x3 matrices & eigenvalues", "hyperbolic functions", "polar coordinates", "second-order ODEs"],
            objectives: ["Prove algebraic structures form groups and find eigenvalues/eigenvectors", "Solve homogeneous and non-homogeneous second-order ODEs"],
          },
        ]),
      ],
    },
    {
      id: "al-physics",
      name: "Physics",
      code: "0780",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Structured)", "Paper 3 (Practical)"],
      accent: "#f59e0b",
      icon: "🔭",
      modules: [
        makeModule("al-phy-m1", "MODULE 1: Oscillations, Fields, Quantum & Nuclear Physics", "ADVANCED PHYSICS", [
          {
            id: "al-phy-t1",
            number: "1",
            title: "Simple Harmonic Motion, Waves & Gravitational/Electric Fields",
            periods: "8p",
            concepts: ["SHM equations", "interference & diffraction", "Newton gravitation", "Coulomb's law", "capacitors", "electromagnetic induction"],
            objectives: ["Derive SHM energy equations and analyse wave diffraction patterns", "Apply field potential, capacitance, and Faraday-Lenz induction laws"],
          },
          {
            id: "al-phy-t2",
            number: "2",
            title: "Thermodynamics, Quantum Photoelectric Effect & Nuclear Physics",
            periods: "7p",
            concepts: ["ideal gas laws", "photoelectric equation", "de Broglie wavelength", "binding energy", "nuclear fission & fusion"],
            objectives: ["Solve Einstein photoelectric and energy-level transition problems", "Calculate mass defect, binding energy per nucleon, and decay constants"],
          },
        ]),
      ],
    },
    {
      id: "al-cs",
      name: "Computer Science",
      code: "0795",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Theory)", "Paper 3 (Practical Programming)"],
      accent: "#8b5cf6",
      icon: "🖥️",
      modules: [
        makeModule("al-cs-m1", "MODULE 1: Data Structures, Algorithms, OS & Databases", "ADVANCED COMPUTING", [
          {
            id: "al-cs-t1",
            number: "1",
            title: "Stacks, Queues, Trees, Recursion & Complexity Analysis",
            periods: "8p",
            concepts: ["linked lists", "binary search trees", "sorting & searching", "recursion", "Big-O notation"],
            objectives: ["Implement abstract data types and traverse binary trees", "Compare algorithm efficiency using Big-O complexity"],
          },
          {
            id: "al-cs-t2",
            number: "2",
            title: "Operating Systems, Networking & Relational SQL Databases",
            periods: "7p",
            concepts: ["process scheduling", "deadlocks", "OSI & TCP/IP layers", "3NF normalisation", "SQL JOINs"],
            objectives: ["Explain CPU scheduling, paging, and virtual memory", "Normalise schemas to 3NF and write multi-table SQL queries"],
          },
        ]),
      ],
    },
    {
      id: "al-ict",
      name: "Information and Communication Technology (ICT)",
      code: "0796",
      stream: "Science",
      category: "Science",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Theory)", "Paper 3 (Practical)"],
      accent: "#06b6d4",
      icon: "📡",
      modules: [
        makeModule("al-ict-m1", "MODULE 1: Information Systems, Networks & Project Management", "ENTERPRISE ICT", [
          {
            id: "al-ict-t1",
            number: "1",
            title: "Information Systems, Networking, Web Technologies & Security",
            periods: "7p",
            concepts: ["MIS & DSS", "IPv4/IPv6 subnetting", "cloud computing", "cryptography", "project management (PERT/Gantt)"],
            objectives: ["Evaluate enterprise information systems and network security", "Manage ICT projects using critical path analysis"],
          },
        ]),
      ],
    },

    /* ═══════════════════ ARTS (A-LEVEL) ═══════════════════ */
    {
      id: "al-english",
      name: "English Language",
      code: "0730",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Language Usage)", "Paper 2 (Summary, Critical Analysis & Essay)"],
      accent: "#14b8a6",
      icon: "✍️",
      modules: [
        makeModule("al-eng-m1", "MODULE 1: Stylistics, Critical Discourse & Advanced Composition", "ADVANCED ENGLISH", [
          {
            id: "al-eng-t1",
            number: "1",
            title: "Linguistic Varieties, Stylistic Analysis & Discursive Writing",
            periods: "7p",
            concepts: ["syntax & semantics", "pragmatics", "stylistic devices", "critical summary", "persuasive essays"],
            objectives: ["Analyse register, cohesion, and rhetorical strategies in unseen texts", "Compose nuanced discursive, expository, and argumentative essays"],
          },
        ]),
      ],
    },
    {
      id: "al-literature",
      name: "Literature in English",
      code: "0735",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Context)", "Paper 2 (Drama & Poetry)", "Paper 3 (Prose & Unseen)"],
      accent: "#a855f7",
      icon: "📖",
      modules: [
        makeModule("al-lit-m1", "MODULE 1: Literary Criticism, Shakespeare, African & World Texts", "ADVANCED LITERATURE", [
          {
            id: "al-lit-t1",
            number: "1",
            title: "Critical Appreciation of Drama, Modern Prose & Poetry",
            periods: "8p",
            concepts: ["post-colonial criticism", "dramatic irony", "narrative voice", "modernist poetry", "comparative essays"],
            objectives: ["Evaluate form, ideology, and craft across prescribed GCE texts", "Perform close critical appreciation of unseen prose and poetry"],
          },
        ]),
      ],
    },
    {
      id: "al-french",
      name: "French",
      code: "0745",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ & Linguistics)", "Paper 2 (Essay & Translation)", "Paper 3 (Literature & Civilisation)"],
      accent: "#3b82f6",
      icon: "🇫🇷",
      modules: [
        makeModule("al-fr-m1", "MODULE 1: Dissertation, Traduction & Littérature Francophone", "FRANÇAIS AVANCÉ", [
          {
            id: "al-fr-t1",
            number: "1",
            title: "Dissertation Littéraire, Traduction et Civilisation",
            periods: "7p",
            concepts: ["dissertation structurée", "version & thème", "négritude & francophonie", "analyse stylistique"],
            objectives: ["Write analytical French essays on contemporary and literary themes", "Translate complex literary and journalistic passages with precision"],
          },
        ]),
      ],
    },
    {
      id: "al-sbe-french",
      name: "Special Bilingual Education French",
      code: "0746",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Bilingual Commentary & Synthesis)", "Paper 3 (Oral & Literature)"],
      accent: "#2563eb",
      icon: "🗣️",
      modules: [
        makeModule("al-sbe-m1", "MODULE 1: Synthèse Bilingue & Études Littéraires", "BILINGUISME AVANCÉ", [
          {
            id: "al-sbe-t1",
            number: "1",
            title: "Commentaire Composé, Synthèse et Traduction Comparée",
            periods: "7p",
            concepts: ["commentaire composé", "synthèse de documents", "interculturalité", "traduction spécialisée"],
            objectives: ["Synthesise multiple bilingual documents into coherent arguments", "Demonstrate fluent command of French literary analysis"],
          },
        ]),
      ],
    },
    {
      id: "al-history",
      name: "History",
      code: "0760",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Cameroon & Africa)", "Paper 3 (World History)"],
      accent: "#d97706",
      icon: "🏛️",
      modules: [
        makeModule("al-hist-m1", "MODULE 1: Cameroon, African & Global Diplomacy Since 1800", "ADVANCED HISTORY", [
          {
            id: "al-hist-t1",
            number: "1",
            title: "Cameroon & African Political Transformations (1800–Present)",
            periods: "8p",
            concepts: ["pre-colonial states", "colonial administration", "decolonisation", "post-independence nation-building"],
            objectives: ["Assess competing historiographical perspectives on Cameroon and Africa", "Compare nationalist movements and post-colonial reforms"],
          },
          {
            id: "al-hist-t2",
            number: "2",
            title: "European Revolutions, World Wars & Cold War Geopolitics",
            periods: "7p",
            concepts: ["Congress of Vienna", "Treaty of Versailles", "fascism & WWII", "Cold War crises", "globalisation"],
            objectives: ["Evaluate diplomatic causes of European conflicts and Cold War realignments", "Analyse international peacekeeping and multipolar diplomacy"],
          },
        ]),
      ],
    },
    {
      id: "al-religious",
      name: "Religious Studies",
      code: "0785",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (Scriptural Studies)", "Paper 3 (Philosophy of Religion & Ethics)"],
      accent: "#7c3aed",
      icon: "🕊️",
      modules: [
        makeModule("al-rel-m1", "MODULE 1: Scriptural Exegesis, Ethics & Philosophy of Religion", "ADVANCED RELIGIOUS STUDIES", [
          {
            id: "al-rel-t1",
            number: "1",
            title: "Prophetic Literature, Synoptic Gospels, Islam & Religious Ethics",
            periods: "7p",
            concepts: ["hermeneutics", "problem of evil", "arguments for God's existence", "bioethics", "interfaith dialogue"],
            objectives: ["Evaluate theological arguments and scriptural scholarship", "Apply religious ethics to contemporary moral debates"],
          },
        ]),
      ],
    },
    {
      id: "al-philosophy",
      name: "Philosophy",
      code: "0790",
      stream: "Arts",
      category: "Arts",
      papers: ["Paper 1 (MCQ)", "Paper 2 (History of Philosophy & Epistemology)", "Paper 3 (Logic, Ethics & African Philosophy)"],
      accent: "#475569",
      icon: "🦉",
      modules: [
        makeModule("al-phil-m1", "MODULE 1: Epistemology, Metaphysics, Ethics & African Philosophy", "WESTERN & AFRICAN PHILOSOPHY", [
          {
            id: "al-phil-t1",
            number: "1",
            title: "Rationalism vs Empiricism, Ethics & Political Philosophy",
            periods: "8p",
            concepts: ["Plato & Aristotle", "Descartes & Locke", "Kant's categorical imperative", "utilitarianism", "social contract"],
            objectives: ["Compare rationalist and empiricist theories of knowledge", "Evaluate deontological, utilitarian, and virtue-ethics frameworks"],
          },
          {
            id: "al-phil-t2",
            number: "2",
            title: "Symbolic Logic & Contemporary African Philosophy",
            periods: "7p",
            concepts: ["predicate logic", "ethnophilosophy", "sage philosophy", "Ubuntu & communalism", "Kwasi Wiredu & Hountondji"],
            objectives: ["Construct formal proofs in propositional and predicate logic", "Debate major trends in contemporary African philosophy"],
          },
        ]),
      ],
    },
  ],
};

export const getSubjectsForLevel = (level, stream = "All") => {
  const list = SYLLABUS_CATALOG[level] || SYLLABUS_CATALOG["O-Level"];
  if (!stream || stream === "All") return list;
  return list.filter((s) => s.stream.toLowerCase() === stream.toLowerCase());
};

export const getAllGceSubjects = () => [
  ...SYLLABUS_CATALOG["O-Level"].map((s) => ({ ...s, level: "O-Level" })),
  ...SYLLABUS_CATALOG["A-Level"].map((s) => ({ ...s, level: "A-Level" })),
];

export const inferStreamForSubject = (subjectName) => {
  const target = String(subjectName || "").trim().toLowerCase();
  if (!target) return "Science";
  const all = getAllGceSubjects();
  const exact = all.find((s) => s.name.toLowerCase() === target);
  if (exact) return exact.stream;
  const partial = all.find(
    (s) => s.name.toLowerCase().includes(target) || target.includes(s.name.toLowerCase()),
  );
  if (partial) return partial.stream;
  if (/account|econ|commerc|market|business/.test(target)) return "Commercial";
  if (/english|lit|french|hist|philos|logic|relig|citizen/.test(target)) return "Arts";
  return "Science";
};

export const getTopicsForSubject = (level, subjectName) => {
  const list = SYLLABUS_CATALOG[level] || SYLLABUS_CATALOG["O-Level"];
  const found = list.find(
    (s) => s.name.toLowerCase() === String(subjectName || "").toLowerCase(),
  );
  if (!found) return [];
  return found.modules.flatMap((mod) =>
    mod.sections.flatMap((sec) =>
      sec.topics.map((topic) => ({
        ...topic,
        moduleTitle: mod.title,
        sectionTitle: sec.title,
      })),
    ),
  );
};
