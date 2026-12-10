export default [
  {
    titles: ["Atomic Structure, Isotopes and Chemical Bonding"],
    keywords: [
      "atomic structure",
      "isotopes",
      "electronic configuration",
      "ionic bonding",
      "covalent bonding",
      "periodic trends",
    ],
    overview:
      "Every chemical substance is built from atoms whose internal arrangement of protons, neutrons, and electrons dictates both physical and chemical behaviour. Understanding isotopic mass, electronic shell configuration, and how valence electrons are transferred or shared explains the properties of ionic lattices, simple molecules, giant covalent networks, and metals. These atomic principles also govern the systematic periodic trends observed across periods and down groups of the Periodic Table.",
    keyDefinitions: [
      {
        term: "Atomic Number (Z)",
        definition:
          "The number of protons present in the nucleus of an atom; it uniquely identifies a chemical element and equals the number of electrons in a neutral atom.",
      },
      {
        term: "Mass Number (A)",
        definition:
          "The total number of nucleons (protons plus neutrons) in the nucleus of an atom, written as a superscript to the left of the chemical symbol (ᴬ_Z X).",
      },
      {
        term: "Isotopes",
        definition:
          "Atoms of the same element having the same atomic number (same number of protons) but different mass numbers due to different numbers of neutrons.",
      },
      {
        term: "Relative Atomic Mass (Aᵣ)",
        definition:
          "The weighted mean mass of an atom of an element relative to one-twelfth (1/12) the mass of an atom of carbon-12.",
      },
      {
        term: "Ionic Bond",
        definition:
          "The strong non-directional electrostatic attraction between oppositely charged ions formed by complete transfer of valence electrons from a metal to a non-metal.",
      },
      {
        term: "Covalent Bond",
        definition:
          "The strong directional electrostatic attraction between a shared pair of electrons and the positively charged nuclei of two bonded non-metal atoms.",
      },
    ],
    sections: [
      {
        heading: "1. Sub-Atomic Particles, Isotopes and Relative Atomic Mass",
        content:
          "An atom consists of a dense, positively charged central nucleus containing protons (relative mass 1, relative charge +1) and neutrons (relative mass 1, relative charge 0), surrounded by negatively charged electrons (relative mass 1/1836, relative charge −1) moving in discrete energy shells. Because a neutral atom has equal numbers of protons and electrons, it carries no net electrical charge. When an atom loses electrons it forms a positively charged cation, whereas gaining electrons produces a negatively charged anion.\n\nIsotopes of an element possess identical electronic configurations and therefore undergo the same chemical reactions, though they differ slightly in physical properties such as density, melting point, and rate of diffusion because of their differing nuclear masses. Naturally occurring elements exist as mixtures of isotopes; consequently, the relative atomic mass (Aᵣ) is calculated as the weighted average of the isotopic masses according to their percentage natural abundances.",
        bulletPoints: [
          "Number of neutrons = Mass number (A) − Atomic number (Z).",
          "Isotopes such as ³⁵₁₇Cl and ³⁷₁₇Cl have identical chemical properties because both have 17 electrons (2, 8, 7).",
          "Relative atomic mass formula: Aᵣ = Σ(isotopic mass × % abundance) / 100.",
          "Mass spectrometry separates isotopes by their mass-to-charge ratio (m/z) to determine exact relative abundances.",
        ],
        workedExample:
          "Problem: Naturally occurring chlorine contains 75.0% chlorine-35 (³⁵Cl) and 25.0% chlorine-37 (³⁷Cl). Calculate the relative atomic mass of chlorine, and determine the protons, neutrons, and electrons in a ³⁷₁₇Cl⁻ ion.\nStep 1: Apply the weighted average formula:\nAᵣ(Cl) = [(35 × 75.0) + (37 × 25.0)] / 100\nStep 2: Evaluate numerator:\n(2625 + 925) / 100 = 3550 / 100 = 35.5\nStep 3: Particle counts for ³⁷₁₇Cl⁻:\nProtons = Z = 17\nNeutrons = A − Z = 37 − 17 = 20\nElectrons = 17 + 1 (from −1 charge) = 18",
      },
      {
        heading: "2. Electronic Configuration and Sub-Shell Filling",
        content:
          "Electrons occupy principal energy shells (n = 1, 2, 3, 4) with maximum capacities given by 2n² (2, 8, 18, 32). For the first twenty elements, shells fill sequentially up to calcium (2, 8, 8, 2). The number of occupied shells indicates the period of the element, while the number of electrons in the outermost (valence) shell corresponds to its main group number and governs its valency and chemical reactivity.\n\nAt a finer level, principal shells are subdivided into s, p, d, and f sub-shells composed of orbitals that each hold at most two electrons with opposite spins (Pauli Exclusion Principle). According to the Aufbau Principle, orbitals fill in order of increasing energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. Hund's Rule states that degenerate orbitals of equal energy are each occupied singly with parallel spins before pairing occurs. Notable exceptions include chromium ([Ar] 3d⁵ 4s¹) and copper ([Ar] 3d¹⁰ 4s¹), which achieve extra stability from half-filled and fully filled 3d sub-shells.",
        bulletPoints: [
          "Sub-shell electron capacities: s holds 2, p holds 6, d holds 10, and f holds 14 electrons.",
          "The 4s orbital fills before 3d in neutral atoms, but 4s electrons are always lost before 3d electrons during cation formation.",
          "Group 0 (noble gases) possess full outer octets (or duplet for helium), giving them very high ionisation energies and chemical inertness.",
          "Valence electron notation links directly to ion charges: Group 1 forms +1, Group 2 forms +2, Group 6 forms −2, and Group 7 forms −1.",
        ],
        workedExample:
          "Problem: Write full s, p, d electronic configurations for sodium (Z = 11), iron (Z = 26), and the iron(II) ion (Fe²⁺).\nStep 1: Sodium (11 electrons):\n1s² 2s² 2p⁶ 3s¹ (shell notation: 2, 8, 1; Period 3, Group 1)\nStep 2: Iron atom (26 electrons; fill 4s before 3d):\n1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²\nStep 3: Iron(II) ion Fe²⁺ (24 electrons; remove two 4s electrons first):\n1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶",
      },
      {
        heading: "3. Ionic, Covalent, Dative and Metallic Bonding",
        content:
          "Ionic bonding occurs between metals of low ionisation energy and non-metals of high electron affinity. Complete electron transfer produces cations and anions arranged in a regular three-dimensional giant ionic lattice (such as NaCl or MgO). Strong electrostatic attractions throughout the lattice produce high melting points, brittleness when layers slide so like charges repel, and electrical conductivity only when molten or dissolved in water where ions become mobile.\n\nCovalent bonding arises when non-metal atoms share electron pairs to attain noble gas configurations, forming single (Cl₂), double (O₂), or triple (N₂) bonds. In a dative (coordinate) covalent bond, both shared electrons originate from one donor atom with a lone pair, as seen when NH₃ donates a lone pair to H⁺ to form NH₄⁺. Simple molecular covalent compounds have low boiling points due to weak intermolecular forces (van der Waals, dipole-dipole, or hydrogen bonding), whereas giant covalent lattices like diamond and silicon dioxide have very high melting points. Metallic bonding consists of a regular lattice of positive metal ions surrounded by a delocalised sea of valence electrons, accounting for malleability, ductility, and high electrical and thermal conductivity.",
        bulletPoints: [
          "MgO has a much higher melting point (2852 °C) than NaCl (801 °C) because Mg²⁺ and O²⁻ carry double charges and smaller ionic radii.",
          "Diamond is hard and non-conducting (each C forms 4 covalent bonds), whereas graphite conducts electricity along layers via delocalised p-electrons.",
          "Hydrogen bonding occurs when H is bonded directly to highly electronegative N, O, or F, explaining the unusually high boiling point of H₂O.",
          "Dative bonds are represented by an arrow (→) from donor to acceptor, yet once formed they are identical in strength and length to ordinary covalent bonds.",
        ],
        workedExample:
          "Problem: Explain the bonding in magnesium chloride (MgCl₂) and the ammonium ion (NH₄⁺).\nStep 1: Magnesium chloride (ionic):\nMg (2, 8, 2) loses 2 valence electrons → Mg²⁺ (2, 8).\nTwo Cl atoms (2, 8, 7) each gain 1 electron → 2 Cl⁻ (2, 8, 8).\nStrong electrostatic attraction between Mg²⁺ and two Cl⁻ gives formula MgCl₂.\nStep 2: Ammonium ion (covalent + dative):\nNH₃ has 3 N−H covalent bonds and 1 lone pair on nitrogen.\nNitrogen donates its lone pair to an empty 1s orbital of H⁺:\nH₃N: + H⁺ → [NH₄]⁺ (tetrahedral, bond angle 109.5°, all four N−H bonds equivalent).",
      },
      {
        heading: "4. Periodic Trends Across Periods and Down Groups",
        content:
          "Across Period 3 (Na to Ar), electrons enter the same principal shell (n = 3) while nuclear charge increases by +1 per element. Because inner-shell shielding remains nearly constant, effective nuclear charge rises, pulling valence electrons closer: atomic radius decreases, electronegativity increases, and first ionisation energy generally increases. Two key dips interrupt the ionisation energy trend: aluminium (3p¹) is lower than magnesium (3s²) because the 3p electron is slightly higher in energy and shielded by 3s electrons, while sulphur (3p⁴) is lower than phosphorus (3p³) due to inter-electron repulsion in a paired 3p orbital.\n\nAcross Period 3, oxide character shifts from basic ionic oxides (Na₂O, MgO) through amphoteric Al₂O₃ to acidic covalent oxides (SiO₂, P₄O₁₀, SO₂). Down Group 1 (alkali metals), atomic radius and inner-shell shielding increase, weakening attraction for the outer electron; consequently, ionisation energy falls and metallic reactivity increases sharply from Li to K. Conversely, down Group 7 (halogens), greater atomic radius and shielding reduce attraction for an incoming electron, so oxidising power and reactivity decrease from F₂ to I₂ while boiling points rise due to stronger London dispersion forces.",
        bulletPoints: [
          "First ionisation energy: X(g) → X⁺(g) + e⁻ (always endothermic, measured in kJ mol⁻¹).",
          "Amphoteric Al₂O₃ reacts with both acids (forming Al³⁺ salts) and strong alkalis (forming aluminate [Al(OH)₄]⁻).",
          "Halogen displacement follows reactivity: Cl₂ displaces Br⁻ and I⁻, while Br₂ displaces I⁻ only.",
          "Group 2 hydroxides become more soluble down the group, whereas Group 2 sulphates become less soluble (BaSO₄ is insoluble).",
        ],
        workedExample:
          "Problem: Account for the fact that the first ionisation energy of sulphur (1000 kJ mol⁻¹) is lower than that of phosphorus (1012 kJ mol⁻¹) despite sulphur having a greater nuclear charge.\nStep 1: Write valence configurations:\nP (Z = 15): [Ne] 3s² 3p_x¹ 3p_y¹ 3p_z¹ (all three 3p orbitals singly occupied)\nS (Z = 16): [Ne] 3s² 3p_x² 3p_y¹ 3p_z¹ (one 3p orbital contains a paired set of electrons)\nStep 2: Compare repulsion:\nIn sulphur, the two electrons sharing the 3p_x orbital experience spin-pair repulsion.\nStep 3: Conclusion:\nThis mutual repulsion outweighs the +1 increase in nuclear charge, making less energy required to remove the first electron from sulphur than from phosphorus.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Chemical Bonding and Structure Types",
      headers: [
        "Property",
        "Giant Ionic",
        "Simple Molecular",
        "Giant Covalent",
        "Metallic",
      ],
      rows: [
        [
          "Constituent particles",
          "Cations & anions",
          "Discrete neutral molecules",
          "Atoms in 3D network",
          "Cations & delocalised e⁻",
        ],
        [
          "Forces broken on melting",
          "Strong ionic bonds",
          "Weak intermolecular forces",
          "Strong covalent bonds",
          "Strong metallic bonds",
        ],
        [
          "Melting & boiling points",
          "High",
          "Low",
          "Very high",
          "Generally high",
        ],
        [
          "Electrical conductivity",
          "Molten or aqueous only",
          "Non-conductor",
          "Non-conductor (except graphite)",
          "Conducts when solid & molten",
        ],
        [
          "Representative examples",
          "NaCl, MgO, CaF₂",
          "H₂O, CO₂, I₂, CH₄",
          "Diamond, graphite, SiO₂",
          "Na, Fe, Cu, Al",
        ],
      ],
    },
    diagram: {
      type: "preset",
      preset: "bohr_atom",
      title: "Bohr Model of Sodium (²³₁₁Na)",
      caption:
        "Sodium contains 11 protons and 12 neutrons in its nucleus, with 11 electrons arranged as 2, 8, 1 across three shells.",
      data: {
        symbol: "Na",
        shells: [2, 8, 1],
      },
    },
    examTips: [
      "Always state both the nuclear charge and the shielding/distance effect when explaining periodic trends in atomic radius or ionisation energy.",
      "Never write that covalent bonds break when simple molecular substances such as iodine or water melt; explicitly name intermolecular forces.",
      "Remember to include state symbols (g) in every ionisation energy equation: M(g) → M⁺(g) + e⁻.",
      "When drawing dot-and-cross diagrams, show only outer-shell electrons unless asked for all shells, and clearly place square brackets and charges around ions.",
    ],
    quickCheck: [
      {
        question:
          "Why do isotopes of an element exhibit identical chemical properties?",
        answer:
          "Isotopes have the same atomic number, meaning they possess the exact same number of protons and the same electronic configuration; chemical reactions depend on valence electrons rather than neutron number.",
      },
      {
        question:
          "Why does solid sodium chloride fail to conduct electricity whereas molten sodium chloride conducts well?",
        answer:
          "In solid NaCl, Na⁺ and Cl⁻ ions are held in fixed positions within the crystal lattice and cannot move; when molten, the lattice breaks down so ions become mobile charge carriers.",
      },
      {
        question:
          "What is the electronic configuration of the Cu⁺ ion (atomic number of Cu = 29)?",
        answer:
          "Neutral copper is 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹; removing the single 4s electron gives Cu⁺: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰.",
      },
      {
        question:
          "Explain why graphite is soft and conducts electricity, whereas diamond is extremely hard and an electrical insulator.",
        answer:
          "In graphite, each carbon forms three covalent bonds in hexagonal layers held together by weak van der Waals forces that slide easily, leaving one delocalised electron per carbon to carry current. In diamond, each carbon forms four strong tetrahedral covalent bonds with no free electrons.",
      },
    ],
  },
  {
    titles: ["The Mole Concept, Stoichiometry, Acids, Bases & Salts"],
    keywords: [
      "mole concept",
      "stoichiometry",
      "molar gas volume",
      "acid base titration",
      "salt preparation",
      "qualitative ion tests",
    ],
    overview:
      "Quantitative chemistry centres on the mole, which links microscopic numbers of particles to measurable laboratory masses, solution concentrations, and gas volumes. Mastering stoichiometric ratios and volumetric titrations enables accurate calculation of reacting quantities, limiting reagents, and percentage yields. Alongside stoichiometry, classifying acids, bases, and salts by proton transfer and solubility provides systematic routes to prepare pure salts and identify unknown ions.",
    keyDefinitions: [
      {
        term: "The Mole (mol)",
        definition:
          "The SI unit for amount of substance, containing exactly 6.02 × 10²³ elementary entities (Avogadro's constant, L), equal to the number of atoms in 12 g of carbon-12.",
      },
      {
        term: "Molar Mass (M)",
        definition:
          "The mass of one mole of a substance in grams per mole (g mol⁻¹), numerically equal to its relative atomic mass (Aᵣ) or relative formula mass (Mᵣ).",
      },
      {
        term: "Molar Gas Volume (Vₘ)",
        definition:
          "The volume occupied by one mole of any gas at a stated temperature and pressure: 24.0 dm³ mol⁻¹ at room temperature and pressure (r.t.p., 25 °C, 1 atm) and 22.4 dm³ mol⁻¹ at s.t.p. (0 °C, 1 atm).",
      },
      {
        term: "Empirical Formula",
        definition:
          "The simplest whole-number ratio of atoms of each element present in a compound.",
      },
      {
        term: "Brønsted-Lowry Acid and Base",
        definition:
          "An acid is a proton (H⁺) donor and a base is a proton (H⁺) acceptor; an alkali is a water-soluble base that releases hydroxide ions (OH⁻) in aqueous solution.",
      },
      {
        term: "Salt",
        definition:
          "An ionic compound formed when the replaceable hydrogen ion(s) of an acid are partly or completely replaced by a metal ion or an ammonium ion (NH₄⁺).",
      },
    ],
    sections: [
      {
        heading: "1. The Mole, Avogadro's Constant and Chemical Formulae",
        content:
          "The mole bridges atomic scale and laboratory scale through three core equations: n = m / M (for solids and pure liquids), N = n × L (where L = 6.02 × 10²³ mol⁻¹), and n = c × V (where concentration c is in mol dm⁻³ and volume V is in dm³). Accurate calculation of relative formula mass (Mᵣ) includes any water of crystallisation present in hydrated salts such as CuSO₄·5H₂O (Mᵣ = 249.5) or Na₂CO₃·10H₂O (Mᵣ = 286).\n\nEmpirical formulae are determined experimentally by dividing the mass (or percentage composition) of each element by its relative atomic mass (Aᵣ) and then dividing all molar values by the smallest value to obtain whole numbers. If the relative molecular mass (Mᵣ) is known, the molecular formula is obtained as n × (empirical formula), where n = Mᵣ / empirical formula mass.",
        bulletPoints: [
          "Core mass relation: mass (g) = moles (mol) × molar mass (g mol⁻¹).",
          "Percentage of an element in a compound = (total Aᵣ of element / Mᵣ of compound) × 100%.",
          "Water of crystallisation is found by heating a hydrated salt to constant mass and comparing moles of anhydrous salt to moles of water lost.",
          "Always convert cm³ to dm³ by dividing by 1000 before using n = c × V.",
        ],
        workedExample:
          "Problem: An organic compound contains 40.0% carbon, 6.7% hydrogen, and 53.3% oxygen by mass, and has a relative molecular mass of 60. Find its empirical and molecular formulae.\nStep 1: Divide % by Aᵣ (C = 12, H = 1, O = 16):\nC: 40.0 / 12 = 3.33 mol\nH: 6.7 / 1 = 6.70 mol\nO: 53.3 / 16 = 3.33 mol\nStep 2: Divide by smallest value (3.33):\nC : H : O = 1 : 2 : 1 → Empirical formula = CH₂O\nStep 3: Find molecular formula:\nEmpirical formula mass = 12 + 2(1) + 16 = 30\nn = 60 / 30 = 2 → Molecular formula = C₂H₄O₂ (ethanoic acid).",
      },
      {
        heading: "2. Stoichiometry, Limiting Reactants and Molar Gas Volume",
        content:
          "A balanced chemical equation gives the exact molar ratio in which reactants combine and products form. To solve reacting-mass or gas-volume problems, convert the given quantity into moles, apply the stoichiometric ratio from the balanced equation, and convert the resulting moles back into the required mass, volume, or concentration. For gases at r.t.p., volume (dm³) = n × 24.0; under Gay-Lussac's Law, volumes of reacting gases at the same temperature and pressure stand in the same simple ratio as their stoichiometric coefficients.\n\nIn practical reactions, one reagent is frequently present in excess while another—the limiting reactant—is completely consumed and therefore governs the maximum theoretical yield of product. Real laboratory yields are often lower than theoretical yields due to incomplete reactions, side reactions, or mechanical losses during filtration and transfer; efficiency is expressed as Percentage Yield = (Actual Yield / Theoretical Yield) × 100%.",
        bulletPoints: [
          "Never use the excess reactant to compute product mass; always determine the limiting reactant first.",
          "At r.t.p. (25 °C, 1 atm), 1 mol of any gas occupies 24.0 dm³ (24,000 cm³).",
          "At s.t.p. (0 °C, 1 atm), 1 mol of any gas occupies 22.4 dm³ (22,400 cm³).",
          "Atom economy = (Mᵣ of desired product / sum of Mᵣ of all products) × 100%.",
        ],
        workedExample:
          "Problem: 5.00 g of calcium carbonate (CaCO₃, Mᵣ = 100) reacts with 80.0 cm³ of 1.00 mol dm⁻³ hydrochloric acid. Determine the limiting reactant and the volume of CO₂ gas formed at r.t.p.\nEquation: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)\nStep 1: Calculate initial moles:\nn(CaCO₃) = 5.00 / 100 = 0.0500 mol\nn(HCl) = 1.00 × (80.0 / 1000) = 0.0800 mol\nStep 2: Identify limiting reactant (1 mol CaCO₃ requires 2 mol HCl):\n0.0500 mol CaCO₃ requires 0.100 mol HCl, but only 0.0800 mol HCl is available → HCl is limiting.\nStep 3: Moles and volume of CO₂ (ratio HCl : CO₂ = 2 : 1):\nn(CO₂) = 0.0800 / 2 = 0.0400 mol\nVolume of CO₂ = 0.0400 × 24.0 = 0.960 dm³ (960 cm³).",
      },
      {
        heading: "3. Volumetric Analysis (Titration) and the pH Scale",
        content:
          "Volumetric analysis determines an unknown concentration by reacting a measured volume (pipetted aliquot, usually 25.0 cm³) of one solution with a standard solution of accurately known concentration delivered from a burette until the end-point is indicated. Repeating titrations until at least two concordant titres agree within ±0.10 cm³ minimises random reading error. Methyl orange (red in acid, yellow in alkali, orange end-point, pH 3.1–4.4) is suited to strong-acid titrations, whereas phenolphthalein (colourless in acid, pink in alkali, pH 8.3–10.0) suits strong-alkali titrations.\n\nAcidity and alkalinity are measured on the logarithmic pH scale defined as pH = −log₁₀[H⁺]. Strong acids (HCl, HNO₃, H₂SO₄) and strong alkalis (NaOH, KOH) dissociate completely in water, whereas weak acids (CH₃COOH, H₂CO₃) and weak bases (NH₃) dissociate only partially. Every decrease of 1 unit on the pH scale corresponds to a tenfold increase in hydrogen ion concentration [H⁺].",
        bulletPoints: [
          "Rinse pipette with the solution it will transfer, burette with the titrant, and conical flask with distilled water only.",
          "Strong acid vs weak acid of equal concentration: strong acid has lower pH, higher electrical conductivity, and faster reaction with Mg or CaCO₃, yet both require the same volume of NaOH for complete neutralisation.",
          "Universal indicator gives a full colour spectrum (red pH 1 → green pH 7 → violet pH 14).",
          "Concentration conversion: concentration in g dm⁻³ = concentration in mol dm⁻³ × Mᵣ.",
        ],
        workedExample:
          "Problem: 25.0 cm³ of aqueous sodium hydroxide required 22.50 cm³ of 0.100 mol dm⁻³ sulphuric acid for complete neutralisation. Calculate the concentration of NaOH in mol dm⁻³ and in g dm⁻³ (Mᵣ of NaOH = 40.0).\nEquation: 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)\nStep 1: Moles of H₂SO₄:\nn(H₂SO₄) = 0.100 × (22.50 / 1000) = 0.00225 mol\nStep 2: Moles of NaOH (ratio 2 : 1):\nn(NaOH) = 2 × 0.00225 = 0.00450 mol\nStep 3: Concentration of NaOH:\nc = 0.00450 / (25.0 / 1000) = 0.180 mol dm⁻³\nMass concentration = 0.180 × 40.0 = 7.20 g dm⁻³.",
      },
      {
        heading: "4. Salt Preparation Methods and Qualitative Ion Tests",
        content:
          "The laboratory method chosen to prepare a pure dry salt depends strictly on its solubility in water. All sodium, potassium, ammonium, and nitrate salts are soluble; most chlorides are soluble (except AgCl and PbCl₂); most sulphates are soluble (except BaSO₄, PbSO₄, and slightly soluble CaSO₄); and most carbonates and hydroxides are insoluble (except Group 1 and NH₄⁺). Soluble Na⁺, K⁺, and NH₄⁺ salts are made by titration; other soluble salts (such as CuSO₄ or ZnCl₂) are made by reacting an acid with excess insoluble metal, oxide, or carbonate, filtering off the excess solid, and crystallising; insoluble salts (such as BaSO₄ or PbI₂) are made by ionic precipitation.\n\nQualitative analysis identifies unknown cations and anions via characteristic precipitates and gas evolutions. Aqueous NaOH and aqueous NH₃ distinguish cations: Cu²⁺ gives a light blue precipitate (deep blue solution in excess NH₃), Fe²⁺ gives dirty green, Fe³⁺ gives reddish-brown, while Zn²⁺ gives a white precipitate soluble in excess of both NaOH and NH₃ (Al³⁺ and Pb²⁺ dissolve in excess NaOH only). For anions, dilute acid releases CO₂ from CO₃²⁻ (turns limewater milky); acidified BaCl₂ gives a white BaSO₄ precipitate with SO₄²⁻; acidified AgNO₃ gives white AgCl, cream AgBr, and yellow AgI precipitates with halides; and warming with NaOH + aluminium foil evolves alkaline NH₃ gas from NO₃⁻.",
        bulletPoints: [
          "To obtain large crystals rather than anhydrous powder, evaporate filtrate only to the saturation point, cool slowly, filter, wash with minimal cold distilled water, and dry between filter papers.",
          "Always acidify with dilute HNO₃ before the AgNO₃ halide test and with dilute HCl before the BaCl₂ sulphate test to remove interfering carbonate ions.",
          "Ammonium salts (NH₄⁺) release pungent NH₃ gas on warming with NaOH(aq), turning damp red litmus paper blue.",
          "Flame tests identify Group 1 and Group 2 metals: Na⁺ golden-yellow, K⁺ lilac, Ca²⁺ brick-red, Cu²⁺ blue-green.",
        ],
        workedExample:
          "Problem: Describe the preparation of pure dry lead(II) iodide (PbI₂) and identify an unknown solid salt Y that gives a reddish-brown precipitate with NaOH(aq) and a white precipitate with acidified BaCl₂(aq).\nStep 1: Preparation of insoluble PbI₂ (precipitation):\nMix aqueous lead(II) nitrate Pb(NO₃)₂(aq) with aqueous potassium iodide KI(aq).\nIonic equation: Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s) (bright yellow precipitate).\nFilter the yellow precipitate, wash with cold distilled water to remove soluble KNO₃, and dry between filter papers.\nStep 2: Identification of salt Y:\nReddish-brown precipitate with NaOH(aq) → Fe³⁺ present (Fe(OH)₃).\nWhite precipitate with acidified BaCl₂(aq) → SO₄²⁻ present (BaSO₄).\nTherefore, salt Y is iron(III) sulphate, Fe₂(SO₄)₃.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Laboratory Salt Preparation Routes",
      headers: [
        "Preparation Route",
        "Target Salt Solubility",
        "Reactants Combined",
        "Example Salt",
      ],
      rows: [
        [
          "Acid-Alkali Titration",
          "Soluble (Na⁺, K⁺, NH₄⁺)",
          "Dilute acid + soluble alkali or carbonate",
          "NaCl, KNO₃, (NH₄)₂SO₄",
        ],
        [
          "Excess Insoluble Solid",
          "Soluble (most metals)",
          "Dilute acid + excess metal, oxide, or carbonate",
          "CuSO₄·5H₂O, MgSO₄, ZnCl₂",
        ],
        [
          "Ionic Precipitation",
          "Insoluble",
          "Two aqueous solutions containing required ions",
          "BaSO₄, AgCl, PbI₂, CaCO₃",
        ],
        [
          "Direct Synthesis",
          "Anhydrous halides",
          "Dry metal heated in dry chlorine or HCl gas",
          "Anhydrous FeCl₃, AlCl₃",
        ],
      ],
    },
    diagram: {
      type: "hierarchy",
      title: "Salt Preparation Decision Tree",
      caption:
        "Selecting the correct laboratory synthesis route based on the aqueous solubility of the target salt.",
      root: {
        label: "Salt Preparation",
        sub: "Select method by aqueous solubility",
      },
      nodes: [
        {
          label: "Titration Method",
          sub: "Soluble Na+, K+, NH4+ salts",
          children: [
            "Acid + alkali/carbonate",
            "Find end-point via indicator",
            "Repeat without indicator",
            "Evaporate & crystallise",
          ],
        },
        {
          label: "Excess Solid Method",
          sub: "Other soluble metal salts",
          children: [
            "Warm acid + excess solid",
            "Filter unreacted solid",
            "Evaporate to saturation",
            "Cool, filter & dry",
          ],
        },
        {
          label: "Precipitation",
          sub: "Insoluble salts only",
          children: [
            "Mix two soluble salts",
            "Filter insoluble solid",
            "Wash with cold water",
            "Dry in warm oven",
          ],
        },
      ],
    },
    examTips: [
      "In titration calculations, always record burette readings to two decimal places (ending in 0 or 5) and average only concordant titres within 0.10 cm³.",
      "Do not add dilute sulphuric acid when testing for sulphate ions or hydrochloric acid when testing for chloride ions, as the acid itself introduces the ion being tested.",
      "Remember that copper cannot react directly with dilute sulphuric acid to form CuSO₄; use excess copper(II) oxide or copper(II) carbonate instead.",
      "Check stoichiometric coefficients carefully before multiplying or dividing moles—forgetting the 2:1 ratio in H₂SO₄ + 2NaOH is a frequent source of lost marks.",
    ],
    quickCheck: [
      {
        question:
          "How many molecules are present in 4.4 g of carbon dioxide (CO₂, Mᵣ = 44)?",
        answer:
          "Moles = 4.4 / 44 = 0.10 mol; number of molecules = 0.10 × 6.02 × 10²³ = 6.02 × 10²² molecules.",
      },
      {
        question:
          "Why is an excess of copper(II) oxide added to warm dilute sulphuric acid when preparing CuSO₄ crystals?",
        answer:
          "Adding excess insoluble CuO ensures that all the dilute sulphuric acid is completely neutralised so the filtrate contains pure CuSO₄(aq) uncontaminated by unreacted acid.",
      },
      {
        question:
          "How can aqueous Zn²⁺ and Al³⁺ ions be distinguished in the laboratory?",
        answer:
          "Both form white precipitates with NaOH(aq) that dissolve in excess NaOH, but with aqueous ammonia (NH₃), the white Zn(OH)₂ precipitate dissolves in excess NH₃ to form a colourless solution whereas Al(OH)₃ remains insoluble.",
      },
      {
        question:
          "What is the pH of a 0.001 mol dm⁻³ solution of hydrochloric acid?",
        answer:
          "Because HCl is a strong monobasic acid, [H⁺] = 1.0 × 10⁻³ mol dm⁻³, so pH = −log₁₀(1.0 × 10⁻³) = 3.0.",
      },
    ],
  },
  {
    titles: ["Electrolysis, Redox, Energetics & Reaction Rates"],
    keywords: [
      "electrolysis",
      "faraday laws",
      "redox reactions",
      "exothermic endothermic",
      "collision theory",
      "reaction rates",
    ],
    overview:
      "Chemical transformations involve both the transfer of electrons and the exchange of thermal energy with the surroundings. Electrolysis harnesses electrical energy to drive non-spontaneous redox reactions quantitatively according to Faraday's laws, while chemical energetics quantifies enthalpy changes from bond energies and calorimetry. Collision theory explains how concentration, surface area, temperature, and catalysts control reaction speed, and Le Chatelier's Principle governs how reversible reactions respond to changing conditions.",
    keyDefinitions: [
      {
        term: "Electrolysis",
        definition:
          "The chemical decomposition of a molten or aqueous ionic compound (electrolyte) by the passage of a direct electric current.",
      },
      {
        term: "Oxidation and Reduction (Redox)",
        definition:
          "Oxidation is the loss of electrons or increase in oxidation number; reduction is the gain of electrons or decrease in oxidation number (OIL RIG).",
      },
      {
        term: "Faraday's First Law of Electrolysis",
        definition:
          "The mass of a substance liberated or deposited at an electrode is directly proportional to the total quantity of electric charge (Q = I × t) passed through the electrolyte.",
      },
      {
        term: "Enthalpy Change (ΔH)",
        definition:
          "The heat energy transferred during a chemical reaction at constant pressure; negative for exothermic reactions (heat released) and positive for endothermic reactions (heat absorbed).",
      },
      {
        term: "Activation Energy (Eₐ)",
        definition:
          "The minimum kinetic energy that colliding reactant particles must possess for a collision to result in bond rearrangement and product formation.",
      },
      {
        term: "Dynamic Equilibrium",
        definition:
          "The state in a closed reversible system where the rates of the forward and reverse reactions are equal and macroscopic concentrations remain constant.",
      },
    ],
    sections: [
      {
        heading: "1. Electrolysis and Preferential Discharge of Ions",
        content:
          "During electrolysis, positively charged cations migrate to the negatively charged cathode where they gain electrons (reduction), while negatively charged anions migrate to the positively charged anode where they lose electrons (oxidation). In a molten binary salt such as PbBr₂(l), only one cation (Pb²⁺) and one anion (Br⁻) are present, yielding molten lead at the cathode and brown bromine vapour at the anode.\n\nIn aqueous solutions, water also supplies H⁺ and OH⁻ ions, so preferential discharge depends on three factors: position in the electrochemical series (ions lower in reactivity discharge preferentially, e.g., Cu²⁺ or H⁺ over Na⁺), concentration (concentrated halide solutions such as brine discharge Cl⁻ to Cl₂ rather than OH⁻ to O₂), and electrode nature (an active copper anode dissolves as Cu²⁺ instead of discharging anions, enabling industrial electrorefining of blister copper and electroplating).",
        bulletPoints: [
          "Cathode always performs reduction (gains e⁻); anode always performs oxidation (loses e⁻).",
          "Electrolysis of dilute H₂SO₄ (acidified water) yields 2 volumes H₂ at cathode to 1 volume O₂ at anode.",
          "In concentrated NaCl(aq) (brine), H₂ forms at cathode, Cl₂ at anode, and NaOH remains in solution.",
          "During electroplating, the object to be plated is made the cathode and the plating metal is made the anode.",
        ],
        workedExample:
          "Problem: Write half-equations and identify the products formed during the electrolysis of aqueous copper(II) sulphate using (a) inert graphite electrodes and (b) active copper electrodes.\nCase (a) Inert graphite electrodes:\nCathode (reduction): Cu²⁺(aq) + 2e⁻ → Cu(s) (pink-brown deposit)\nAnode (oxidation): 4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻ (colourless oxygen bubbles)\nObservation: Blue colour fades as [Cu²⁺] drops and solution becomes acidic (H₂SO₄ formed).\nCase (b) Active copper electrodes:\nCathode: Cu²⁺(aq) + 2e⁻ → Cu(s) (cathode gains mass)\nAnode: Cu(s) → Cu²⁺(aq) + 2e⁻ (anode dissolves)\nObservation: Blue colour intensity remains unchanged because [Cu²⁺] stays constant.",
      },
      {
        heading: "2. Faraday's Laws and Balancing Redox Equations",
        content:
          "One mole of electrons carries a charge of one Faraday, F = 96,500 C mol⁻¹. Combining Faraday's First Law (Q = I × t) with his Second Law (for a given charge, moles deposited are inversely proportional to ion charge z) yields the quantitative relation: moles of substance deposited = Q / (z × F) = (I × t) / (z × F). This formula accurately predicts the mass of metal plated or the volume of gas evolved in any electrolytic cell.\n\nRedox processes are tracked quantitatively using oxidation numbers: uncombined elements are 0, monatomic ions equal their charge, oxygen is usually −2 (except −1 in peroxides), and hydrogen is +1 (except −1 in metal hydrides). An oxidising agent accepts electrons and is itself reduced (e.g., MnO₄⁻ turning from purple to colourless Mn²⁺, or Cr₂O₇²⁻ turning from orange to green Cr³⁺), whereas a reducing agent donates electrons and is itself oxidised (e.g., Fe²⁺ → Fe³⁺ or I⁻ → I₂).",
        bulletPoints: [
          "Charge Q (coulombs) = Current I (amperes) × Time t (seconds).",
          "Mass deposited: m = (I × t × M) / (z × F), where z is the number of electrons per mole of product.",
          "To deposit 1 mol of Al from Al³⁺ requires 3 F (289,500 C), whereas 1 mol of Ag from Ag⁺ requires 1 F.",
          "When balancing half-equations in acidic medium, balance atoms first, add H₂O for O, H⁺ for H, and e⁻ for charge.",
        ],
        workedExample:
          "Problem: A steady current of 2.50 A is passed through aqueous copper(II) sulphate for 38 minutes 36 seconds. Calculate the mass of copper deposited at the cathode (Aᵣ of Cu = 63.5; F = 96,500 C mol⁻¹).\nStep 1: Convert time to seconds:\nt = (38 × 60) + 36 = 2316 s\nStep 2: Calculate total charge Q:\nQ = I × t = 2.50 × 2316 = 5790 C\nStep 3: Calculate moles of electrons and moles of Cu (Cu²⁺ + 2e⁻ → Cu, so z = 2):\nn(e⁻) = 5790 / 96,500 = 0.0600 mol\nn(Cu) = 0.0600 / 2 = 0.0300 mol\nStep 4: Calculate mass of copper:\nm(Cu) = 0.0300 × 63.5 = 1.91 g (to 3 significant figures).",
      },
      {
        heading: "3. Exothermic and Endothermic Energetics",
        content:
          "Every chemical reaction involves breaking existing bonds in reactants (an endothermic process that absorbs energy) and forming new bonds in products (an exothermic process that releases energy). When the energy released by bond formation exceeds the energy absorbed to break bonds, the overall reaction is exothermic (ΔH < 0) and the temperature of the surroundings rises, as in combustion and neutralisation. Conversely, when bond breaking absorbs more energy than bond making releases, the reaction is endothermic (ΔH > 0) and the surroundings cool, as in thermal decomposition of CaCO₃ and photosynthesis.\n\nEnthalpy changes are measured experimentally in a polystyrene-cup or spirit-burner calorimeter using q = m × c × ΔT (where c = 4.18 J g⁻¹ K⁻¹ for water) and ΔH = −q / n (expressed in kJ mol⁻¹). Theoretically, enthalpy changes for gaseous reactions are estimated from average bond enthalpies using ΔH = Σ(bonds broken) − Σ(bonds formed).",
        bulletPoints: [
          "Standard conditions for ΔH°: 298 K (25 °C), 100 kPa (1 atm), and 1.0 mol dm⁻³ solutions.",
          "Exothermic profile: products lie at lower enthalpy than reactants; ΔH arrow points downward.",
          "Endothermic profile: products lie at higher enthalpy than reactants; ΔH arrow points upward.",
          "Calorimetric values are often less exothermic than databook values due to heat loss to surroundings and incomplete combustion.",
        ],
        workedExample:
          "Problem: Using average bond enthalpies (H−H = 436, Cl−Cl = 242, H−Cl = 431 kJ mol⁻¹), calculate ΔH for H₂(g) + Cl₂(g) → 2HCl(g).\nStep 1: Total energy absorbed to break reactant bonds:\n1(H−H) + 1(Cl−Cl) = 436 + 242 = +678 kJ mol⁻¹\nStep 2: Total energy released when forming product bonds:\n2(H−Cl) = 2 × 431 = 862 kJ mol⁻¹\nStep 3: Apply ΔH = Σ(bonds broken) − Σ(bonds formed):\nΔH = 678 − 862 = −184 kJ mol⁻¹\nConclusion: Since ΔH is negative, the reaction is exothermic.",
      },
      {
        heading: "4. Collision Theory, Catalysts and Reversible Reactions",
        content:
          "According to collision theory, a reaction proceeds only when reactant particles collide with kinetic energy equal to or greater than the activation energy (Eₐ) and with favourable geometric orientation. Increasing concentration or gas pressure packs more particles into a given volume, raising collision frequency; dividing a solid into fine powder increases exposed surface area. Raising temperature has the most dramatic effect because it increases both collision frequency and, crucially, the fraction of molecules possessing energy ≥ Eₐ on the Maxwell-Boltzmann distribution curve.\n\nA catalyst increases reaction rate without being chemically consumed by providing an alternative mechanistic pathway with a lower activation energy (Eₐ), while leaving the overall enthalpy change (ΔH) unchanged. In a closed reversible system (A + B ⇌ C + D), a catalyst speeds up both forward and reverse reactions equally, reaching equilibrium faster without shifting its position. By Le Chatelier's Principle, imposing a change in temperature, pressure, or concentration shifts equilibrium to oppose that change: raising temperature favours the endothermic direction, while raising pressure favours the side with fewer moles of gas.",
        bulletPoints: [
          "Rate of reaction = change in concentration (or gas volume / mass) divided by time elapsed.",
          "A steeper initial gradient on a volume-time graph indicates a faster reaction rate; the final plateau depends only on the amount of limiting reactant.",
          "Increasing temperature shifts the Maxwell-Boltzmann peak right and lowers its height while enlarging the shaded area beyond Eₐ.",
          "Adding a catalyst shifts the Eₐ threshold to the left on a Maxwell-Boltzmann curve without altering the shape of the curve itself.",
        ],
        workedExample:
          "Problem: Consider the reversible equilibrium 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −197 kJ mol⁻¹. Predict and explain the effect on equilibrium yield of SO₃ of: (a) increasing pressure, (b) increasing temperature, and (c) adding V₂O₅ catalyst.\nStep 1: Increasing pressure:\nLeft side has 3 mol gas; right side has 2 mol gas. Equilibrium shifts right to reduce pressure → higher yield of SO₃.\nStep 2: Increasing temperature:\nForward reaction is exothermic (ΔH < 0). Equilibrium shifts left (endothermic direction) to absorb added heat → lower yield of SO₃.\nStep 3: Adding V₂O₅ catalyst:\nRates of forward and reverse reactions increase equally → equilibrium is reached faster, but the yield of SO₃ is unchanged.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Exothermic and Endothermic Reactions",
      headers: ["Feature", "Exothermic Reaction", "Endothermic Reaction"],
      rows: [
        [
          "Energy transfer",
          "Heat released to surroundings",
          "Heat absorbed from surroundings",
        ],
        [
          "Sign of ΔH",
          "Negative (ΔH < 0)",
          "Positive (ΔH > 0)",
        ],
        [
          "Surroundings temperature",
          "Increases",
          "Decreases",
        ],
        [
          "Bond energy balance",
          "Energy released > energy absorbed",
          "Energy absorbed > energy released",
        ],
        [
          "Typical examples",
          "Combustion, neutralisation, respiration",
          "Thermal decomposition, photosynthesis",
        ],
      ],
    },
    diagram: {
      type: "graph",
      title: "Exothermic Energy Profile (With & Without Catalyst)",
      caption:
        "A catalyst lowers the activation energy (Ea) pathway without changing the reactant enthalpy, product enthalpy, or overall ΔH.",
      xLabel: "Reaction Progress",
      yLabel: "Enthalpy (kJ mol⁻¹)",
      xMax: 10,
      yMax: 100,
      curves: [
        {
          label: "Uncatalysed path",
          points: [
            [0, 60],
            [1.5, 60],
            [3, 72],
            [4.5, 92],
            [5.5, 88],
            [7, 45],
            [8.5, 25],
            [10, 25],
          ],
          dashed: false,
        },
        {
          label: "Catalysed path",
          points: [
            [0, 60],
            [1.5, 60],
            [3, 66],
            [4.5, 76],
            [5.5, 73],
            [7, 42],
            [8.5, 25],
            [10, 25],
          ],
          dashed: true,
        },
      ],
      markers: [
        { x: 1, y: 60, label: "Reactants" },
        { x: 4.5, y: 92, label: "Ea (uncatalysed)" },
        { x: 4.5, y: 76, label: "Ea (catalysed)" },
        { x: 9, y: 25, label: "Products (ΔH < 0)" },
      ],
    },
    examTips: [
      "Always state clearly that a catalyst provides an alternative pathway of lower activation energy rather than merely saying it 'lowers the energy'.",
      "In Faraday calculations, check whether the metal ion is monovalent (Ag⁺), divalent (Cu²⁺), or trivalent (Al³⁺), and convert minutes or hours into seconds before calculating Q = I × t.",
      "On reaction profile diagrams, draw activation energy Eₐ strictly from the reactant level to the peak, and ΔH strictly from the reactant level to the product level.",
      "Do not confuse 'rate of reaction' with 'equilibrium yield' when discussing temperature in exothermic industrial equilibria.",
    ],
    quickCheck: [
      {
        question:
          "Why does concentrated aqueous sodium chloride produce chlorine gas at the anode instead of oxygen?",
        answer:
          "Although OH⁻ lies below Cl⁻ in the standard discharge series, the very high concentration of Cl⁻ ions in brine causes Cl⁻ to be preferentially oxidised to Cl₂(g) at the anode.",
      },
      {
        question:
          "Calculate the charge in coulombs needed to deposit 0.25 mol of aluminium from molten Al₂O₃ (F = 96,500 C mol⁻¹).",
        answer:
          "Since Al³⁺ + 3e⁻ → Al, 0.25 mol Al requires 0.25 × 3 = 0.75 mol e⁻; Q = 0.75 × 96,500 = 72,375 C.",
      },
      {
        question:
          "Why does a modest 10 °C rise in temperature often double the rate of a chemical reaction?",
        answer:
          "Raising temperature substantially increases the proportion of molecules with kinetic energy equal to or exceeding the activation energy Eₐ, greatly increasing the frequency of effective collisions.",
      },
      {
        question:
          "How does adding a catalyst affect the value of ΔH for a chemical reaction?",
        answer:
          "A catalyst has no effect on ΔH because enthalpy depends solely on the initial reactant state and final product state, not on the reaction pathway.",
      },
    ],
  },
  {
    titles: ["Reactivity Series, Extraction of Metals & Non-Metals"],
    keywords: [
      "reactivity series",
      "blast furnace iron",
      "hall-heroult aluminium",
      "haber process",
      "contact process",
      "rusting prevention",
    ],
    overview:
      "The extraction of metals from their natural ores is governed directly by each metal's position in the reactivity series, balancing thermodynamic reduction requirements against energy cost. While carbon efficiently reduces iron(III) oxide inside a Blast Furnace, highly reactive aluminium requires electrolytic smelting by the Hall-Héroult process—an industry anchored in Cameroon at ALUCAM in Edéa. Equally vital to modern agriculture and industry are the large-scale syntheses of ammonia (Haber process) and sulphuric acid (Contact process), together with electrochemical strategies to prevent iron corrosion.",
    keyDefinitions: [
      {
        term: "Reactivity Series",
        definition:
          "An ordered arrangement of metals from most reactive (easiest to lose electrons and form positive ions) to least reactive: K, Na, Ca, Mg, Al, [C], Zn, Fe, Pb, [H], Cu, Ag, Au.",
      },
      {
        term: "Ore",
        definition:
          "A naturally occurring rock or mineral deposit containing a sufficiently high concentration of a metal compound to make commercial extraction economically viable.",
      },
      {
        term: "Smelting (Thermal Reduction)",
        definition:
          "The high-temperature chemical reduction of a metal oxide ore using carbon or carbon monoxide to yield the molten free metal.",
      },
      {
        term: "Hall-Héroult Process",
        definition:
          "The industrial electrolytic extraction of molten aluminium from purified alumina (Al₂O₃) dissolved in molten cryolite (Na₃AlF₆) using carbon electrodes.",
      },
      {
        term: "Sacrificial Protection",
        definition:
          "Preventing iron or steel from rusting by electrically connecting it to blocks of a more reactive metal (such as zinc or magnesium) which corrodes preferentially.",
      },
      {
        term: "Oleum (H₂S₂O₇)",
        definition:
          "Pyrosulphuric (disulphuric) acid formed by absorbing sulphur trioxide gas into 98% concentrated sulphuric acid during the Contact process.",
      },
    ],
    sections: [
      {
        heading: "1. The Reactivity Series and Choice of Extraction Method",
        content:
          "A metal's reactivity reflects its tendency to lose valence electrons and form cations. Potassium, sodium, and calcium react vigorously with cold water to produce alkaline hydroxides and hydrogen gas; magnesium, aluminium, zinc, and iron react with steam to give metal oxides and hydrogen; copper, silver, and gold lie below hydrogen and do not displace hydrogen from water or dilute acids. A more reactive metal displaces a less reactive metal from its aqueous salt solution or heated oxide (as in the exothermic thermite welding reaction between aluminium powder and iron(III) oxide).\n\nExtraction strategy follows this hierarchy directly. Very reactive metals above carbon (K, Na, Ca, Mg, Al) form extremely stable oxides that carbon cannot reduce economically, so they are extracted by electrolysis of their molten ores. Moderately reactive metals below carbon (Zn, Fe, Sn, Pb) are reduced cheaply using carbon or carbon monoxide in a furnace. Unreactive metals such as gold and platinum occur native, while copper is extracted by roasting sulphide ores and electrorefining.",
        bulletPoints: [
          "Reactivity order with non-metal benchmarks: K > Na > Ca > Mg > Al > [C] > Zn > Fe > Pb > [H] > Cu > Ag > Au.",
          "Aluminium appears less reactive than its position suggests because of a tough, impervious surface film of aluminium oxide (Al₂O₃).",
          "Thermal stability of metal carbonates and nitrates increases up the reactivity series: Na₂CO₃ does not decompose on Bunsen heating, whereas CuCO₃ decomposes easily to CuO + CO₂.",
          "Carbon reduction is far cheaper than electrolysis because electricity is costly compared with coke.",
        ],
        workedExample:
          "Problem: Predict whether a reaction occurs and write balanced ionic or chemical equations for: (a) zinc granules added to aqueous copper(II) sulphate, and (b) aluminium powder heated with iron(III) oxide.\nStep 1: Compare reactivity:\n(a) Zn lies above Cu → displacement occurs.\nIonic equation: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)\nObservation: Blue solution fades to colourless and pink-brown copper coats the zinc.\n(b) Al lies above Fe → thermite displacement occurs.\nEquation: 2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(l)\nApplication: The molten iron produced is used to weld railway tracks on site.",
      },
      {
        heading: "2. Extraction of Iron (Blast Furnace) and Aluminium (Hall-Héroult)",
        content:
          "Iron is extracted continuously in a tall, brick-lined Blast Furnace charged from the top with haematite ore (Fe₂O₃), coke (carbon), and limestone (CaCO₃), while blasts of preheated air enter near the base. Coke burns in hot air to produce CO₂ and heat; higher up, CO₂ is reduced by hot coke to carbon monoxide (CO), the main reducing agent that converts Fe₂O₃ into molten pig iron (which taps off at the bottom). Limestone decomposes thermally into calcium oxide (CaO), a basic oxide that neutralises acidic silica (SiO₂) impurity in the ore to form molten calcium silicate slag (CaSiO₃), which floats above molten iron and protects it from re-oxidation.\n\nAluminium is extracted from purified bauxite (alumina, Al₂O₃) using the Hall-Héroult electrolytic cell—operated in Cameroon by ALUCAM at Edéa using abundant hydroelectricity from the Sanaga River. Because pure Al₂O₃ melts at 2050 °C, it is dissolved in molten cryolite (Na₃AlF₆) to lower the operating temperature to around 950 °C and improve electrical conductivity. At the carbon-lined steel cathode, Al³⁺ ions are reduced to molten aluminium; at the carbon anodes, O²⁻ ions are oxidised to oxygen gas, which reacts with the hot graphite anodes to form CO₂, requiring periodic anode replacement.",
        bulletPoints: [
          "Blast Furnace reduction: Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g).",
          "Slag formation: CaCO₃(s) → CaO(s) + CO₂(g), followed by CaO(s) + SiO₂(s) → CaSiO₃(l).",
          "Hall-Héroult cathode: Al³⁺(l) + 3e⁻ → Al(l); anode: 2O²⁻(l) → O₂(g) + 4e⁻.",
          "Cryolite serves two purposes: lowering the melting point of alumina and increasing electrolyte conductivity, drastically cutting electricity costs.",
        ],
        workedExample:
          "Problem: Explain why carbon anodes in the Hall-Héroult cell must be replaced regularly and write the equations responsible.\nStep 1: Anode discharge:\n2O²⁻(l) → O₂(g) + 4e⁻\nStep 2: Secondary reaction at ~950 °C:\nThe hot oxygen gas formed at the graphite (carbon) anodes immediately oxidises the carbon:\nC(s) + O₂(g) → CO₂(g)\nStep 3: Practical consequence:\nThe carbon anodes gradually burn away and shrink, so fresh graphite blocks must be lowered and replaced periodically.",
      },
      {
        heading: "3. Rusting of Iron and Corrosion Prevention",
        content:
          "Rusting is the specific electrochemical corrosion of iron and steel to form flaky, reddish-brown hydrated iron(III) oxide (Fe₂O₃·xH₂O). Laboratory nail-in-test-tube experiments prove that both oxygen (air) and liquid water are essential: iron nails sealed in dry air (with anhydrous CaCl₂) or in boiled distilled water under an oil layer do not rust. Dissolved electrolytes such as sodium chloride (seawater in coastal cities like Douala and Kribi) and acidic rainwater accelerate rusting by increasing ionic conductivity across the iron surface.\n\nCorrosion prevention relies on either excluding air and water or altering the electrochemistry. Barrier methods include painting, oiling, greasing, plastic coating, and tin plating; however, if a tin coating is scratched, iron (being more reactive than tin) rusts even faster. Galvanising coats steel with zinc: even when scratched, zinc acts as a sacrificial anode, oxidising in preference to iron (Zn → Zn²⁺ + 2e⁻) and pushing electrons into the iron. Attaching magnesium or zinc blocks protects ship hulls and underground pipelines, while alloying iron with chromium and nickel creates corrosion-resistant stainless steel.",
        bulletPoints: [
          "Overall rusting process: 4Fe(s) + 3O₂(g) + 2xH₂O(l) → 2Fe₂O₃·xH₂O(s).",
          "Because rust is porous and flakes off, fresh iron underneath is continually exposed until the structure fails.",
          "Galvanising provides dual protection: physical barrier plus cathodic (sacrificial) protection when damaged.",
          "Stainless steel (~18% Cr, ~8% Ni) forms a self-healing invisible chromium(III) oxide surface layer.",
        ],
        workedExample:
          "Problem: Explain why a scratched galvanised iron roofing sheet resists rusting whereas a scratched tin-plated food can rusts rapidly.\nStep 1: Compare reactivity with iron:\nZinc is more reactive than iron (Zn > Fe), whereas tin is less reactive than iron (Fe > Sn).\nStep 2: Scratched galvanised iron:\nWhen moisture enters the scratch, zinc loses electrons preferentially (Zn → Zn²⁺ + 2e⁻), preventing iron from oxidising to Fe²⁺.\nStep 3: Scratched tin plate:\nIron loses electrons preferentially over tin (Fe → Fe²⁺ + 2e⁻), accelerating rusting at the exposed scratch.",
      },
      {
        heading: "4. Industrial Manufacture of Ammonia (Haber) and Sulphuric Acid (Contact)",
        content:
          "The Haber process synthesises ammonia (NH₃) for nitrogenous fertilisers (ammonium nitrate, urea, NPK) and nitric acid from nitrogen (obtained by fractional distillation of liquid air) and hydrogen (from natural gas steam reforming: CH₄ + H₂O → CO + 3H₂). The reversible reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g) is exothermic (ΔH = −92 kJ mol⁻¹) and reduces gas volume from 4 moles to 2 moles. Industrial plants run at compromise conditions of 450 °C, 200 atm, and a finely divided iron catalyst: lower temperatures would increase yield but make the rate uneconomically slow, while pressures above 200 atm raise plant construction and energy costs. Unreacted gases are recycled after liquefying ammonia by cooling.\n\nThe Contact process manufactures concentrated sulphuric acid (H₂SO₄) in four stages: burning molten sulphur (or roasting iron pyrites) in dry air to form SO₂; purifying and drying the gases to prevent catalyst poisoning; catalytically oxidising SO₂ to SO₃ (2SO₂ + O₂ ⇌ 2SO₃, ΔH = −197 kJ mol⁻¹) at 450 °C, 1–2 atm over vanadium(V) oxide (V₂O₅) catalyst (achieving >98% conversion without needing high pressure); and absorbing SO₃ into 98% H₂SO₄ to form oleum (H₂S₂O₇), which is carefully diluted with water to produce concentrated H₂SO₄. SO₃ is never added directly to water because the violent exothermic reaction produces a corrosive, hard-to-condense acid mist.",
        bulletPoints: [
          "Haber compromise: 450 °C balances rate and yield; 200 atm balances yield against thick-walled reactor cost; iron catalyst speeds up attainment of equilibrium.",
          "Contact process converter: 450 °C, 1–2 atm, V₂O₅ catalyst gives ~99% SO₃ yield so expensive high pressure is unnecessary.",
          "Oleum equations: SO₃(g) + H₂SO₄(l) → H₂S₂O₇(l), then H₂S₂O₇(l) + H₂O(l) → 2H₂SO₄(l).",
          "Major uses of H₂SO₄: manufacture of superphosphate and ammonium sulphate fertilisers, car battery electrolyte, detergents, paints, and dyes.",
        ],
        workedExample:
          "Problem: A Haber reactor operates at 450 °C and 200 atm with an iron catalyst. Explain why (a) 250 °C is not used even though it increases equilibrium yield, and (b) unreacted N₂ and H₂ are recycled.\nStep 1: Temperature compromise:\nAt 250 °C, the exothermic forward equilibrium favours higher NH₃ percentage, but molecules have low kinetic energy so the reaction rate is far too slow to be profitable.\nStep 2: Role of recycling:\nIn a single pass at 450 °C and 200 atm, conversion is only about 15%. Liquefying NH₃ under cooling and pumping unreacted N₂ and H₂ back into the converter raises overall conversion close to 98% and avoids wasting costly feedstock.",
      },
    ],
    comparisonTable: {
      title: "Summary of Key Industrial Extraction & Manufacturing Processes",
      headers: [
        "Process",
        "Primary Raw Materials",
        "Operating Conditions & Catalyst",
        "Key Product",
      ],
      rows: [
        [
          "Blast Furnace",
          "Haematite (Fe₂O₃), coke, limestone, hot air",
          "Up to ~1900 °C at base; no catalyst",
          "Molten pig iron (and CaSiO₃ slag)",
        ],
        [
          "Hall-Héroult Cell",
          "Purified bauxite (Al₂O₃), molten cryolite",
          "~950 °C, high DC current, carbon electrodes",
          "Molten aluminium (Al)",
        ],
        [
          "Haber Process",
          "N₂ (liquid air) + H₂ (methane/steam)",
          "450 °C, 200 atm, finely divided Fe catalyst",
          "Liquid ammonia (NH₃)",
        ],
        [
          "Contact Process",
          "Sulphur (or FeS₂), dry air, water, 98% H₂SO₄",
          "450 °C, 1–2 atm, V₂O₅ catalyst",
          "Concentrated H₂SO₄",
        ],
      ],
    },
    diagram: {
      type: "flow",
      title: "Contact Process Manufacture of H₂SO₄",
      caption:
        "Four industrial stages converting elemental sulphur and dry air safely into concentrated sulphuric acid via oleum.",
      nodes: [
        {
          label: "1. Sulphur Burner",
          sub: "S(l) + O₂(g) → SO₂(g)",
        },
        {
          label: "2. Gas Purifier",
          sub: "Wash & dry to prevent catalyst poison",
        },
        {
          label: "3. Converter (V₂O₅)",
          sub: "2SO₂ + O₂ ⇌ 2SO₃ (450 °C, 1–2 atm)",
        },
        {
          label: "4. Oleum Absorber",
          sub: "SO₃ + H₂SO₄ → H₂S₂O₇ (no acid mist)",
        },
        {
          label: "5. Controlled Dilution",
          sub: "H₂S₂O₇ + H₂O → 2H₂SO₄(l)",
        },
      ],
    },
    examTips: [
      "In the Blast Furnace, remember that carbon monoxide (CO)—not solid carbon—is the main reducing agent converting Fe₂O₃ into iron.",
      "Always mention BOTH roles of molten cryolite in aluminium extraction: lowering the melting point of Al₂O₃ (from ~2050 °C to ~950 °C) and increasing electrolyte conductivity.",
      "Never write that SO₃ is dissolved directly in water during the Contact process; explicitly state absorption in 98% H₂SO₄ to form oleum to avoid dense corrosive acid mist.",
      "When justifying Haber or Contact conditions, address both rate (kinetics) and yield (Le Chatelier's Principle) together with plant operating cost.",
    ],
    quickCheck: [
      {
        question:
          "What is the role of limestone (CaCO₃) inside the Blast Furnace?",
        answer:
          "Limestone thermally decomposes into calcium oxide (CaO), which reacts with acidic silicon dioxide (SiO₂) sand impurity to form molten calcium silicate slag (CaSiO₃) that is tapped off.",
      },
      {
        question:
          "Why is aluminium extracted by electrolysis rather than by reduction with carbon in a blast furnace?",
        answer:
          "Aluminium lies above carbon in the reactivity series, so its oxide (Al₂O₃) is too thermodynamically stable to be reduced by carbon or carbon monoxide.",
      },
      {
        question:
          "Why does the Contact process operate at only 1–2 atm even though higher pressure would favour SO₃ formation?",
        answer:
          "Conversion of SO₂ to SO₃ is already about 98–99% at 1–2 atm over V₂O₅ catalyst, so the tiny extra yield from high pressure would not justify the heavy cost of high-pressure reactors and compressors.",
      },
      {
        question:
          "Give two essential chemical substances required for iron to rust and one method of sacrificial protection.",
        answer:
          "Both oxygen (air) and water are essential for iron to rust; sacrificial protection attaches blocks of more reactive zinc or magnesium to steel hulls or pipes so they corrode instead of the iron.",
      },
    ],
  },
  {
    titles: ["Alkanes, Alkenes, Alcohols, Carboxylic Acids & Polymers"],
    keywords: [
      "homologous series",
      "structural isomerism",
      "catalytic cracking",
      "addition substitution",
      "esterification",
      "addition condensation polymers",
    ],
    overview:
      "Organic chemistry is organised around homologous series of carbon compounds whose characteristic reactions are determined by their functional groups. From crude oil refining and catalytic cracking into useful fuels and alkenes, through the laboratory conversions linking alkenes, alcohols, carboxylic acids, and sweet-smelling esters, carbon chemistry underpins modern energy and materials. Joining thousands of small monomer units by addition or condensation polymerisation yields synthetic plastics, fibres, and biological macromolecules.",
    keyDefinitions: [
      {
        term: "Homologous Series",
        definition:
          "A family of organic compounds sharing the same general formula and functional group, where consecutive members differ by a −CH₂− unit and show graduated physical properties.",
      },
      {
        term: "Functional Group",
        definition:
          "An atom or specific group of atoms within an organic molecule that governs its characteristic chemical reactions (such as C=C, −OH, or −COOH).",
      },
      {
        term: "Structural Isomerism",
        definition:
          "The phenomenon in which compounds share the same molecular formula but possess different structural arrangements of atoms (chain, position, or functional group isomers).",
      },
      {
        term: "Catalytic Cracking",
        definition:
          "The thermal decomposition of long-chain alkanes into shorter, more useful alkanes and alkenes by heating over a silica/alumina (SiO₂/Al₂O₃) or zeolite catalyst at 450–500 °C.",
      },
      {
        term: "Esterification",
        definition:
          "The reversible condensation reaction between an alcohol and a carboxylic acid, catalysed by concentrated sulphuric acid under reflux, producing an ester and water.",
      },
      {
        term: "Polymerisation",
        definition:
          "The chemical process of linking many small monomer molecules into long macromolecular chains, either with no by-product (addition) or with elimination of a small molecule such as H₂O or HCl (condensation).",
      },
    ],
    sections: [
      {
        heading: "1. Homologous Series, IUPAC Naming and Isomerism",
        content:
          "Carbon's ability to form four strong covalent bonds and catenate into chains and rings gives rise to distinct homologous series: alkanes (CₙH₂ₙ₊₂), alkenes (CₙH₂ₙ), alcohols (CₙH₂ₙ₊₁OH), and carboxylic acids (CₙH₂ₙ₊₁COOH). Moving up any homologous series increases molecular mass and the strength of van der Waals intermolecular forces, causing boiling points and viscosities to rise steadily while volatility and flammability decrease.\n\nIUPAC nomenclature identifies the longest continuous carbon chain containing the principal functional group and numbers the chain from the end giving the functional group the lowest locant. Structural isomers share a molecular formula but differ in connectivity: chain isomers differ in carbon skeleton branching (butane vs 2-methylpropane), position isomers place a functional group on different carbons (propan-1-ol vs propan-2-ol), and functional group isomers belong to different series (ethanol CH₃CH₂OH vs methoxymethane CH₃OCH₃). Alkenes with restricted C=C rotation also show geometric (cis-trans or E/Z) stereoisomerism when each doubly bonded carbon carries two different groups.",
        bulletPoints: [
          "Carbon chain stems: meth- (1), eth- (2), prop- (3), but- (4), pent- (5), hex- (6).",
          "Branched-chain alkane isomers have lower boiling points than straight-chain isomers due to smaller surface area of contact and weaker van der Waals forces.",
          "Geometric isomerism occurs in but-2-ene (cis-but-2-ene and trans-but-2-ene) but not in but-1-ene (CH₂=CHCH₂CH₃).",
          "Functional group priority in naming: −COOH > −OH > C=C > halogen/alkyl substituents.",
        ],
        workedExample:
          "Problem: Draw and name all structural isomers with molecular formula C₄H₈ that are open-chain alkenes, and state which one exhibits cis-trans isomerism.\nStep 1: Place C=C on a 4-carbon straight chain:\n(1) CH₂=CH−CH₂−CH₃ → but-1-ene\n(2) CH₃−CH=CH−CH₃ → but-2-ene\nStep 2: Place C=C on a branched 3-carbon chain:\n(3) CH₂=C(CH₃)−CH₃ → 2-methylpropene\nStep 3: Check for cis-trans isomerism:\nOnly but-2-ene has two different groups (−H and −CH₃) attached to each carbon of the C=C double bond, giving cis-but-2-ene (both −CH₃ on same side) and trans-but-2-ene (opposite sides).",
      },
      {
        heading: "2. Alkanes, Fractional Distillation, Cracking and Alkenes",
        content:
          "Crude oil is separated into useful hydrocarbon mixtures by fractional distillation in a fractionating column (as carried out at Cameroon's SONARA refinery in Limbe). Crude oil is vaporised and enters the heated base; hydrocarbons condense at levels matching their boiling ranges—refinery gas at the cool top, followed downward by petrol (gasoline), naphtha, kerosene, diesel, lubricating oil, and bitumen at the hot base. Because market demand for petrol and chemical feedstocks exceeds the natural fraction in crude oil, heavy long-chain fractions undergo catalytic cracking to generate high-octane shorter alkanes and reactive alkenes.\n\nAlkanes are saturated hydrocarbons containing only strong C−C and C−H single bonds; they undergo complete combustion to CO₂ + H₂O (or incomplete combustion to toxic CO + soot) and free-radical substitution with chlorine under ultraviolet light (CH₄ + Cl₂ → CH₃Cl + HCl). By contrast, alkenes are unsaturated hydrocarbons containing a reactive electron-rich C=C double bond that undergoes rapid addition reactions: hydrogenation with H₂ (Ni catalyst, 150 °C) to alkanes, halogenation with Br₂(aq) (immediately decolourising orange-brown bromine water to colourless 1,2-dibromoalkane), hydration with steam (H₃PO₄ catalyst, 300 °C, 60 atm) to alcohols, and addition of HBr following Markovnikov's rule.",
        bulletPoints: [
          "Chemical test for unsaturation (C=C): shake with orange-brown bromine water; alkenes decolourise it rapidly at room temperature, whereas alkanes show no immediate change.",
          "Hydrogenation of unsaturated vegetable oils (e.g., palm kernel or groundnut oil) with H₂/Ni raises melting point to manufacture margarine.",
          "Free-radical substitution of alkanes proceeds in three stages: initiation (UV homolytic fission of Cl₂), propagation, and termination.",
          "Cracking equation check: total carbon atoms and total hydrogen atoms on both sides must balance exactly.",
        ],
        workedExample:
          "Problem: Write a balanced equation for the cracking of dodecane (C₁₂H₂₆) into octane and ethene, and write the equation for the reaction of ethene with aqueous bromine.\nStep 1: Cracking equation:\nC₁₂H₂₆(g) → C₈H₁₈(g) + 2C₂H₄(g)\nCheck atom count: C = 8 + 2(2) = 12; H = 18 + 2(4) = 26 (balanced).\nStep 2: Addition of bromine to ethene:\nCH₂=CH₂ + Br₂ → CH₂Br−CH₂Br (1,2-dibromoethane)\nObservation: Orange-brown bromine water turns colourless immediately.",
      },
      {
        heading: "3. Alcohols, Carboxylic Acids and Esterification",
        content:
          "Ethanol (CH₃CH₂OH) is produced industrially by two routes: anaerobic fermentation of aqueous glucose (from sugarcane, cassava, or maize starch) using yeast enzymes at 30–37 °C (C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂), which uses renewable crops at low energy cost but yields dilute impure ethanol requiring fractional distillation; or catalytic hydration of ethene with steam (300 °C, 60 atm, H₃PO₄ catalyst), which is continuous and gives pure ethanol rapidly from non-renewable petroleum. Alcohols burn cleanly as fuels, dehydrate over hot Al₂O₃ or concentrated H₂SO₄ at 170 °C to form alkenes, and undergo oxidation with acidified potassium dichromate(VI) (K₂Cr₂O₇/H⁺, colour change orange → green): primary alcohols oxidise to aldehydes (distilled off) and then to carboxylic acids (under reflux), secondary alcohols oxidise to ketones, and tertiary alcohols resist oxidation.\n\nCarboxylic acids (−COOH) are weak monobasic acids that partially ionise in water to form carboxylate ions (RCOO⁻) and H⁺. They react with reactive metals (producing H₂), alkalis (producing salt + water), and metal carbonates (effervescence of CO₂, distinguishing them from phenols and alcohols). Heating a carboxylic acid with an alcohol in the presence of a few drops of concentrated sulphuric acid produces a sweet, fruity-smelling ester and water (esterification); esters are used as food flavourings, perfumes, and organic solvents, and undergo alkaline hydrolysis (saponification) when boiled with NaOH(aq) to form soap.",
        bulletPoints: [
          "Naming an ester: alkyl part comes from the alcohol (first word) and −oate part comes from the carboxylic acid (second word).",
          "Oxidation of ethanol under reflux: CH₃CH₂OH + 2[O] → CH₃COOH + H₂O (K₂Cr₂O₇/H⁺ turns orange to green).",
          "Effervescence with aqueous Na₂CO₃ or NaHCO₃ is the diagnostic test for the −COOH functional group.",
          "Concentrated H₂SO₄ in esterification acts both as an acid catalyst and as a dehydrating agent shifting equilibrium toward the ester.",
        ],
        workedExample:
          "Problem: Write the structural equation for the reaction between propan-1-ol and ethanoic acid in the presence of concentrated H₂SO₄, name the ester formed, and write the equation for its alkaline hydrolysis with NaOH(aq).\nStep 1: Esterification (reversible):\nCH₃COOH + HO−CH₂CH₂CH₃ ⇌ CH₃COOCH₂CH₂CH₃ + H₂O\nStep 2: Name the ester:\nAlcohol = propan-1-ol (propyl); acid = ethanoic acid (ethanoate) → propyl ethanoate.\nStep 3: Alkaline hydrolysis (irreversible saponification):\nCH₃COOCH₂CH₂CH₃ + NaOH(aq) → CH₃COO⁻Na⁺ + CH₃CH₂CH₂OH (sodium ethanoate + propan-1-ol).",
      },
      {
        heading: "4. Addition Polymers and Condensation Polymers",
        content:
          "Addition polymerisation joins thousands of unsaturated alkene monomers when their C=C double bonds break open and link end-to-end without losing any atoms. Examples include poly(ethene) for carrier bags and water pipes, poly(propene) for ropes and crates, poly(chloroethene) (PVC) for electrical cable insulation and window frames, and poly(tetrafluoroethene) (PTFE) for non-stick cookware. Because addition polymers consist of strong, non-polar C−C and C−H backbones, they are chemically inert and non-biodegradable, creating plastic waste challenges that require recycling, mechanical reprocessing, or controlled energy-recovery incineration.\n\nCondensation polymerisation links bifunctional monomers by eliminating a small molecule (usually H₂O or HCl) at every linkage. Polyamides such as nylon-6,6 form from a dicarboxylic acid (hexanedioic acid) and a diamine (1,6-diaminohexane), linked by amide/peptide bonds (−CONH−). Polyesters such as Terylene (PET) form from benzene-1,4-dicarboxylic acid and ethane-1,2-diol, linked by ester bonds (−COO−). Natural condensation polymers include proteins (polyamides of α-amino acids) and starch or cellulose (polysaccharides of glucose); unlike polyalkenes, ester and amide linkages can be hydrolysed by acids, alkalis, or microbial enzymes.",
        bulletPoints: [
          "To find an addition polymer repeat unit from an alkene, draw the C=C carbons horizontally with their four substituents vertical, open the double bond to a single bond, and extend trailing bonds through brackets with subscript n.",
          "Amide linkage: −C(=O)−NH− (found in nylon and proteins); ester linkage: −C(=O)−O− (found in Terylene and fats).",
          "Acid hydrolysis of a protein breaks peptide bonds to regenerate its constituent α-amino acids, separated by paper chromatography.",
          "Incinerating PVC releases toxic hydrogen chloride (HCl) gas, which must be scrubbed with alkali before venting.",
        ],
        workedExample:
          "Problem: Deduce the repeat unit of (a) poly(propene) from propene (CH₂=CHCH₃) and (b) the polyester Terylene formed from HOOC−C₆H₄−COOH and HO−CH₂CH₂−OH.\nStep 1: Poly(propene) (addition polymer):\nAlign C=C horizontally with −CH₃ on one carbon:\nRepeat unit: −[−CH₂−CH(CH₃)−]ₙ− (note the methyl group hangs off the chain as a side branch; the backbone has only 2 carbons per repeat unit).\nStep 2: Terylene (condensation polymer):\nRemove −OH from each −COOH and −H from each −OH (eliminating 2n H₂O):\nRepeat unit: −[−C(=O)−C₆H₄−C(=O)−O−CH₂CH₂−O−]ₙ−.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Major Organic Homologous Series",
      headers: [
        "Homologous Series",
        "General Formula",
        "Functional Group",
        "Diagnostic Reaction",
      ],
      rows: [
        [
          "Alkanes",
          "CₙH₂ₙ₊₂",
          "C−C single bonds only",
          "UV substitution with Cl₂; no Br₂(aq) decolourisation",
        ],
        [
          "Alkenes",
          "CₙH₂ₙ",
          "C=C double bond",
          "Rapid addition; decolourises orange Br₂(aq)",
        ],
        [
          "Alcohols",
          "CₙH₂ₙ₊₁OH",
          "−OH (hydroxyl)",
          "Oxidised by K₂Cr₂O₇/H⁺ (orange → green); esterification",
        ],
        [
          "Carboxylic Acids",
          "CₙH₂ₙ₊₁COOH",
          "−COOH (carboxyl)",
          "Effervescence of CO₂ with Na₂CO₃(aq); esterification",
        ],
        [
          "Esters",
          "RCOOR'",
          "−COO− (ester)",
          "Fruity aroma; hydrolysed by acid or NaOH(aq)",
        ],
      ],
    },
    diagram: {
      type: "flow",
      title: "Organic Synthesis Conversion Pathway",
      caption:
        "Key industrial and laboratory interconversions transforming crude-oil alkanes into alkenes, alcohols, acids, and esters.",
      nodes: [
        {
          label: "Long Alkane",
          sub: "Crude oil fraction (e.g. C₁₂H₂₆)",
        },
        {
          label: "Ethene (Alkene)",
          sub: "Cracking (SiO₂/Al₂O₃, 500 °C)",
        },
        {
          label: "Ethanol (Alcohol)",
          sub: "Hydration (+H₂O, H₃PO₄, 300 °C)",
        },
        {
          label: "Ethanoic Acid",
          sub: "Oxidation (K₂Cr₂O₇/H⁺, reflux)",
        },
        {
          label: "Ethyl Ethanoate",
          sub: "Esterification (+C₂H₅OH, H₂SO₄)",
        },
      ],
    },
    examTips: [
      "Always state both reagent AND conditions for organic conversions (e.g., 'acidified K₂Cr₂O₇ under reflux', not just 'K₂Cr₂O₇').",
      "When drawing repeat units of poly(propene) or PVC, keep exactly two carbon atoms in the horizontal main backbone and draw trailing continuation bonds outside the brackets.",
      "Do not write 'bromine water turns clear'—use the precise term 'decolourises' (orange-brown to colourless).",
      "In ester naming, trace which side of −COO− contains the carbonyl C=O (from the carboxylic acid, ending in −oate) and which side is bonded to the single-bonded oxygen (from the alcohol, alkyl prefix).",
    ],
    quickCheck: [
      {
        question:
          "How can you distinguish chemically between ethanol and ethanoic acid in a single test?",
        answer:
          "Add aqueous sodium carbonate (Na₂CO₃) to separate samples: ethanoic acid produces brisk effervescence of CO₂ gas (turns limewater milky), whereas ethanol shows no reaction.",
      },
      {
        question:
          "State two advantages of producing ethanol by fermentation compared with catalytic hydration of ethene.",
        answer:
          "Fermentation uses renewable plant carbohydrates (such as sugarcane or cassava) and operates at low temperature (~35 °C) and atmospheric pressure, requiring far less energy than ethene hydration.",
      },
      {
        question:
          "Why are condensation polymers such as nylon more environmentally degradable than addition polymers such as poly(ethene)?",
        answer:
          "Condensation polymers contain polar amide (−CONH−) or ester (−COO−) linkages that can be broken by hydrolysis, whereas poly(ethene) has only strong, non-polar C−C and C−H bonds resistant to chemical and microbial attack.",
      },
      {
        question:
          "What organic product is formed when propan-2-ol is heated under reflux with acidified potassium dichromate(VI)?",
        answer:
          "Propan-2-ol is a secondary alcohol, so it is oxidised to the ketone propanone (CH₃COCH₃) while the dichromate solution changes from orange to green.",
      },
    ],
  },
  {
    titles: ["Hess's Law, Born-Haber Cycles, Kinetics & Equilibria"],
    keywords: [
      "hess law",
      "born-haber cycle",
      "lattice energy",
      "rate equations",
      "arrhenius equation",
      "buffer solutions",
    ],
    overview:
      "Advanced physical chemistry quantifies the driving forces, speeds, and equilibrium positions of chemical reactions. Hess's Law and Born-Haber cycles apply energy conservation to measure inaccessible enthalpy terms such as lattice enthalpy, while rate equations and the Arrhenius equation connect experimental kinetics to molecular mechanisms and activation barriers. Quantitative equilibrium constants (K_c, K_p, K_a), buffer calculations, and standard electrode potentials (E°) provide exact mathematical predictions for gas-phase equilibria, pH control, and electrochemical cells.",
    keyDefinitions: [
      {
        term: "Hess's Law",
        definition:
          "The total enthalpy change of a chemical reaction depends only on the initial reactants and final products and is independent of the pathway taken, provided conditions remain constant.",
      },
      {
        term: "Standard Lattice Enthalpy (ΔH°_lat)",
        definition:
          "The enthalpy change when one mole of an ionic solid crystal is formed from its constituent gaseous ions under standard conditions (exothermic) or dissociated into gaseous ions (endothermic).",
      },
      {
        term: "Order of Reaction",
        definition:
          "The power to which the concentration of a reactant is raised in the experimentally determined rate equation (rate = k[A]ᵐ[B]ⁿ); the overall order is m + n.",
      },
      {
        term: "Equilibrium Constants (K_c and K_p)",
        definition:
          "Temperature-dependent ratios of equilibrium product concentrations (K_c) or partial pressures (K_p) to reactant values, each raised to its stoichiometric coefficient.",
      },
      {
        term: "Buffer Solution",
        definition:
          "A solution that resists large changes in pH upon addition of small amounts of strong acid or strong alkali, typically consisting of a weak acid and its conjugate base salt (or a weak base and its conjugate acid salt).",
      },
      {
        term: "Standard Electrode Potential (E°)",
        definition:
          "The electromotive force (in volts) of a half-cell measured relative to the Standard Hydrogen Electrode (0.00 V) at 298 K, 100 kPa gas pressure, and 1.0 mol dm⁻³ ion concentrations.",
      },
    ],
    sections: [
      {
        heading: "1. Hess's Law and Born-Haber Cycles",
        content:
          "Because enthalpy is a state function, Hess's Law allows indirect computation of reaction enthalpies using either standard enthalpies of formation (ΔH°_r = ΣΔH°_f(products) − ΣΔH°_f(reactants)) or standard enthalpies of combustion (ΔH°_r = ΣΔH°_c(reactants) − ΣΔH°_c(products)). A Born-Haber cycle is a specialised Hess cycle for an ionic compound that links its standard enthalpy of formation (ΔH°_f) to the enthalpies of atomisation of the elements, ionisation energy(ies) of the metal, electron affinity(ies) of the non-metal, and the lattice enthalpy of the solid.\n\nThe magnitude of lattice enthalpy increases with higher ionic charges (q⁺ × q⁻) and smaller ionic radii (r⁺ + r⁻); thus MgO (−3791 kJ mol⁻¹) has a vastly more exothermic lattice enthalpy than NaCl (−787 kJ mol⁻¹). When an experimental Born-Haber lattice enthalpy is significantly more exothermic than the value calculated from a purely spherical ionic model (as in AgI or AlCl₃), the discrepancy reveals substantial covalent character caused by small, highly charged cations polarising large, easily distorted anions.",
        bulletPoints: [
          "Standard enthalpy of atomisation (ΔH°_at): enthalpy change to form 1 mole of gaseous atoms from an element in its standard state (always endothermic).",
          "First electron affinity (EA₁) is usually exothermic, whereas second electron affinity (e.g., O⁻(g) + e⁻ → O²⁻(g)) is always endothermic due to electrostatic repulsion.",
          "Enthalpy of solution links lattice dissociation and hydration: ΔH°_sol = ΔH°_lat(dissociation) + ΣΔH°_hyd.",
          "Always check whether a question defines lattice enthalpy as lattice formation (negative) or lattice dissociation (positive) before writing the cycle equation.",
        ],
        workedExample:
          "Problem: Calculate the standard lattice enthalpy of formation of NaCl(s) using: ΔH°_f(NaCl) = −411, ΔH°_at(Na) = +107, ΔH°_at(Cl) = +122, IE₁(Na) = +496, EA₁(Cl) = −349 kJ mol⁻¹.\nStep 1: Write Hess's Law relation from the Born-Haber cycle:\nΔH°_f(NaCl) = ΔH°_at(Na) + ΔH°_at(Cl) + IE₁(Na) + EA₁(Cl) + ΔH°_lat\nStep 2: Substitute values:\n−411 = 107 + 122 + 496 + (−349) + ΔH°_lat\n−411 = 376 + ΔH°_lat\nStep 3: Solve for ΔH°_lat:\nΔH°_lat = −411 − 376 = −787 kJ mol⁻¹.",
      },
      {
        heading: "2. Rate Equations, Mechanisms and the Arrhenius Equation",
        content:
          "Unlike equilibrium expressions, a rate equation (rate = k[A]ᵐ[B]ⁿ) cannot be read from the overall balanced equation; orders m and n must be determined experimentally via initial-rate tables or concentration-time graphs. A zero-order concentration-time graph is a straight line with constant negative slope; a first-order reaction exhibits a constant half-life independent of initial concentration (t₁/₂ = ln 2 / k = 0.693 / k); a second-order reaction shows successively doubling half-lives. The species and powers appearing in the rate equation reveal the composition of the rate-determining step (RDS)—the slowest elementary step in the reaction mechanism.\n\nThe rate constant k depends exponentially on temperature according to the Arrhenius equation: k = A e^(−Eₐ / RT), where A is the pre-exponential frequency factor, Eₐ is activation energy (in J mol⁻¹), R = 8.314 J K⁻¹ mol⁻¹, and T is absolute temperature in kelvin. Taking natural logarithms yields the straight-line form ln k = ln A − (Eₐ / R)(1 / T): plotting ln k against 1/T gives a line of gradient −Eₐ / R and y-intercept ln A.",
        bulletPoints: [
          "Units of k vary with overall order: zero order = mol dm⁻³ s⁻¹; first order = s⁻¹; second order = mol⁻¹ dm³ s⁻¹; third order = mol⁻² dm⁶ s⁻¹.",
          "If doubling [A] leaves rate unchanged → 0th order; doubles rate → 1st order; quadruples rate → 2nd order.",
          "Any reactant appearing in the overall equation but absent from the rate equation enters the mechanism only after the rate-determining step.",
          "When using the Arrhenius equation, always convert Eₐ from kJ mol⁻¹ to J mol⁻¹ (× 1000) to match R = 8.314 J K⁻¹ mol⁻¹.",
        ],
        workedExample:
          "Problem: For 2NO(g) + O₂(g) → 2NO₂(g) at 298 K, initial-rate data are:\nRun 1: [NO] = 0.010, [O₂] = 0.010, rate = 7.0 × 10⁻⁴ mol dm⁻³ s⁻¹\nRun 2: [NO] = 0.020, [O₂] = 0.010, rate = 2.8 × 10⁻³ mol dm⁻³ s⁻¹\nRun 3: [NO] = 0.010, [O₂] = 0.020, rate = 1.4 × 10⁻³ mol dm⁻³ s⁻¹\nDetermine the rate equation and rate constant k with units.\nStep 1: Compare Run 2 and Run 1 ([O₂] constant): [NO] × 2 → rate × 4 (2² = 4) → 2nd order in NO.\nStep 2: Compare Run 3 and Run 1 ([NO] constant): [O₂] × 2 → rate × 2 → 1st order in O₂.\nRate equation: rate = k[NO]²[O₂] (overall order = 3).\nStep 3: Solve for k using Run 1:\nk = (7.0 × 10⁻⁴) / [(0.010)² × (0.010)] = 7.0 × 10⁻⁴ / 1.0 × 10⁻⁶ = 700 mol⁻² dm⁶ s⁻¹.",
      },
      {
        heading: "3. Gas Equilibria (K_c, K_p) and Acid-Base Buffer Solutions",
        content:
          "For a reversible system aA + bB ⇌ cC + dD, K_c = [C]^c[D]^d / ([A]^a[B]^b). For gas-phase equilibria, K_p is expressed in terms of partial pressures, where partial pressure p_i = mole fraction (x_i) × total pressure (P). Equilibrium quantities are systematically calculated using an ICE (Initial, Change, Equilibrium) table. Crucially, K_c and K_p are affected solely by temperature (rising temperature increases K for endothermic reactions and decreases K for exothermic reactions); changes in concentration, pressure, or catalyst alter equilibrium concentrations but leave K strictly unchanged.\n\nIn aqueous acid-base equilibria, weak acids satisfy K_a = [H⁺][A⁻] / [HA] with pK_a = −log₁₀ K_a, while water self-ionises with K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K. An acidic buffer (such as ethanoic acid CH₃COOH mixed with sodium ethanoate CH₃COONa) contains a large reservoir of both weak acid HA and conjugate base A⁻: added H⁺ is neutralised by A⁻ (A⁻ + H⁺ → HA), while added OH⁻ is neutralised by HA (HA + OH⁻ → A⁻ + H₂O), keeping [HA]/[A⁻] and hence pH nearly constant according to the Henderson-Hasselbalch equation: pH = pK_a + log₁₀([A⁻] / [HA]).",
        bulletPoints: [
          "Pure solids and pure liquids have constant activity and are omitted from heterogeneous K_c and K_p expressions.",
          "Sum of mole fractions of all gases at equilibrium always equals 1.00, and sum of partial pressures equals P_total.",
          "For a weak acid alone in water, assuming [H⁺] = [A⁻] and negligible dissociation gives [H⁺] = √(K_a × [HA]).",
          "Human blood pH is tightly buffered around 7.40 by the carbonic acid / hydrogencarbonate (H₂CO₃ / HCO₃⁻) system.",
        ],
        workedExample:
          "Problem: Calculate the pH of a buffer solution containing 0.20 mol dm⁻³ ethanoic acid (CH₃COOH, K_a = 1.75 × 10⁻⁵ mol dm⁻³) and 0.30 mol dm⁻³ sodium ethanoate (CH₃COONa).\nStep 1: Compute pK_a:\npK_a = −log₁₀(1.75 × 10⁻⁵) = 4.757\nStep 2: Apply Henderson-Hasselbalch equation:\npH = pK_a + log₁₀([CH₃COO⁻] / [CH₃COOH])\npH = 4.757 + log₁₀(0.30 / 0.20)\nStep 3: Evaluate:\nlog₁₀(1.50) = +0.176\npH = 4.757 + 0.176 = 4.93.",
      },
      {
        heading: "4. Standard Electrode Potentials and Cell Feasibility",
        content:
          "Every redox half-cell is assigned a standard electrode potential (E°), written by IUPAC convention as a reduction half-equation (oxidised species + ne⁻ ⇌ reduced species), measured against the Standard Hydrogen Electrode (SHE: Pt electrode, H₂ gas at 100 kPa, 1.0 mol dm⁻³ H⁺ at 298 K, defined as 0.00 V). A more positive E° indicates a stronger oxidising agent (greater tendency to gain electrons), whereas a more negative E° indicates a stronger reducing agent (greater tendency to lose electrons).\n\nWhen two half-cells are connected via an external wire and a salt bridge (filter paper soaked in saturated KNO₃(aq) to complete the circuit and maintain electrical neutrality), electrons flow from the more negative half-cell (anode, oxidation) to the more positive half-cell (cathode, reduction). The standard cell EMF is E°_cell = E°(cathode/reduction) − E°(anode/oxidation). A reaction is thermodynamically feasible under standard conditions when E°_cell > 0 (since ΔG° = −nFE°_cell < 0), though a feasible reaction may still fail to proceed visibly if its activation energy is very high or if concentrations depart greatly from 1.0 mol dm⁻³.",
        bulletPoints: [
          "Standard cell diagram convention: Anode (oxidation) | Anode ion || Cathode ion | Cathode (reduction), where || represents the salt bridge.",
          "Never multiply an E° value by stoichiometric coefficients when balancing electrons—E° is an intensive property.",
          "Use inert platinum electrodes whenever a half-cell contains only aqueous ions (such as Fe³⁺(aq)/Fe²⁺(aq)) or a gas.",
          "KNO₃(aq) is used in salt bridges because K⁺ and NO₃⁻ rarely form insoluble precipitates with half-cell ions.",
        ],
        workedExample:
          "Problem: Given Zn²⁺(aq) + 2e⁻ ⇌ Zn(s), E° = −0.76 V, and Cu²⁺(aq) + 2e⁻ ⇌ Cu(s), E° = +0.34 V, write the cell notation, overall spontaneous reaction, and calculate E°_cell.\nStep 1: Identify anode and cathode:\nZn²⁺/Zn (−0.76 V) is more negative → anode (oxidation: Zn → Zn²⁺ + 2e⁻).\nCu²⁺/Cu (+0.34 V) is more positive → cathode (reduction: Cu²⁺ + 2e⁻ → Cu).\nStep 2: Write cell representation:\nZn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)\nStep 3: Overall equation and E°_cell:\nZn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)\nE°_cell = E°(cathode) − E°(anode) = (+0.34) − (−0.76) = +1.10 V (spontaneous).",
      },
    ],
    comparisonTable: {
      title: "Comparison of Zero, First and Second Order Reaction Kinetics",
      headers: [
        "Order",
        "Rate Equation",
        "Units of k",
        "Conc. vs Time Graph",
        "Half-Life (t₁/₂)",
      ],
      rows: [
        [
          "Zero (0)",
          "rate = k",
          "mol dm⁻³ s⁻¹",
          "Straight line, constant negative slope",
          "Decreases as [A] falls",
        ],
        [
          "First (1)",
          "rate = k[A]",
          "s⁻¹",
          "Exponential decay curve",
          "Constant (ln 2 / k)",
        ],
        [
          "Second (2)",
          "rate = k[A]²",
          "mol⁻¹ dm³ s⁻¹",
          "Steeper initial drop, slower tail",
          "Doubles each successive half-life",
        ],
      ],
    },
    diagram: {
      type: "cycle",
      title: "Born-Haber Cycle for Sodium Chloride",
      caption:
        "Applying Hess's Law around the closed thermodynamic cycle links ΔH°_f(NaCl) to atomisation, ionisation, electron affinity, and lattice enthalpy.",
      center: "Hess's Law",
      nodes: [
        {
          label: "Na(s) + ½Cl₂(g)",
          sub: "Elements in standard states",
        },
        {
          label: "Na(g) + Cl(g)",
          sub: "Atomisation (+107, +122 kJ)",
        },
        {
          label: "Na⁺(g) + e⁻ + Cl(g)",
          sub: "1st Ionisation of Na (+496 kJ)",
        },
        {
          label: "Na⁺(g) + Cl⁻(g)",
          sub: "1st Electron affinity (−349 kJ)",
        },
        {
          label: "NaCl(s) Lattice",
          sub: "ΔH°_lat = −787; ΔH°_f = −411 kJ",
        },
      ],
    },
    examTips: [
      "Watch stoichiometry carefully in Born-Haber cycles for compounds like MgCl₂ or Na₂O: double the atomisation and electron affinity for 2 Cl⁻, and include BOTH IE₁ and IE₂ for Mg²⁺.",
      "Always state explicitly that ONLY temperature changes the value of K_c, K_p, or the rate constant k.",
      "In buffer calculations, check whether solid salt was added directly or generated in situ by partial neutralisation of excess weak acid with strong alkali.",
      "Never double E° when multiplying a half-equation by 2 to cancel electrons; electrode potential is energy per coulomb (J C⁻¹).",
    ],
    quickCheck: [
      {
        question:
          "Why is the second electron affinity of oxygen (O⁻(g) + e⁻ → O²⁻(g)) endothermic whereas the first electron affinity is exothermic?",
        answer:
          "Adding a second electron to an already negatively charged O⁻ ion requires energy to overcome the strong electrostatic repulsion between the incoming electron and the negative ion.",
      },
      {
        question:
          "A first-order reaction has a rate constant k = 0.0231 s⁻¹. Calculate its half-life.",
        answer:
          "For a first-order reaction, t₁/₂ = ln 2 / k = 0.693 / 0.0231 = 30.0 s.",
      },
      {
        question:
          "How does an acidic buffer (CH₃COOH / CH₃COO⁻) minimise pH change when a few drops of strong NaOH(aq) are added?",
        answer:
          "The added OH⁻ ions react with the large reservoir of weak ethanoic acid (CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O), removing OH⁻ while barely changing the ratio [CH₃COO⁻]/[CH₃COOH].",
      },
      {
        question:
          "Give two reasons why a redox reaction with a positive E°_cell value might show no observable reaction in the laboratory.",
        answer:
          "The reaction may have a very high activation energy (making it kinetically too slow at 298 K), or actual reactant concentrations may differ significantly from standard 1.0 mol dm⁻³ conditions.",
      },
    ],
  },
  {
    titles: ["Transition Metals, Mechanisms (SN1/SN2) & Spectroscopy"],
    keywords: [
      "transition metals",
      "complex ions ligands",
      "sn1 sn2 mechanisms",
      "electrophilic substitution",
      "carbonyls amines",
      "infrared nmr spectroscopy",
    ],
    overview:
      "Inorganic transition-metal chemistry, organic reaction mechanisms, and instrumental spectroscopy form the cornerstone of advanced GCE Chemistry. Partially filled 3d orbitals endow transition elements with variable oxidation states, coloured complex ions, and catalytic power, while curly-arrow mechanisms explain the stereochemistry and kinetics of nucleophilic and electrophilic organic substitutions. Together, infrared (IR), mass spectrometry, and ¹H NMR spectroscopy provide rigorous analytical tools to determine exact molecular structures unambiguously.",
    keyDefinitions: [
      {
        term: "Transition Element",
        definition:
          "A d-block element that forms at least one stable ion possessing an incompletely filled d-subshell (excluding scandium, which forms only Sc³⁺ 3d⁰, and zinc, which forms only Zn²⁺ 3d¹⁰).",
      },
      {
        term: "Ligand and Coordination Number",
        definition:
          "A ligand is a molecule or anion with at least one lone pair of electrons that forms a dative covalent bond to a central metal ion; the coordination number is the total number of coordinate bonds attached to the central ion.",
      },
      {
        term: "Nucleophile and Electrophile",
        definition:
          "A nucleophile is an electron-pair donor attracted to electron-deficient (δ⁺) centres (e.g., OH⁻, CN⁻, NH₃); an electrophile is an electron-pair acceptor attracted to electron-rich regions (e.g., NO₂⁺, Br⁺, H⁺).",
      },
      {
        term: "S_N1 and S_N2 Mechanisms",
        definition:
          "S_N1 is a two-step unimolecular nucleophilic substitution via a planar carbocation intermediate (rate = k[RX]), whereas S_N2 is a one-step concerted bimolecular backside attack (rate = k[RX][Nu⁻]).",
      },
      {
        term: "Electrophilic Aromatic Substitution",
        definition:
          "A reaction in which an electrophile replaces a hydrogen atom on a benzene ring via a delocalised carbocation (arenium) intermediate, preserving aromatic stability.",
      },
      {
        term: "Chemical Shift (δ) in ¹H NMR",
        definition:
          "The resonant frequency of a proton environment relative to tetramethylsilane (TMS, δ = 0 ppm), measured in parts per million (ppm) and reflecting local electronic deshielding.",
      },
    ],
    sections: [
      {
        heading: "1. Transition Metals, Complex Ions, Ligands and Colour",
        content:
          "First-row transition metals (Ti to Cu) exhibit characteristic properties stemming from the close energies of their 4s and 3d orbitals: variable oxidation states (e.g., Mn from +2 in Mn²⁺ to +7 in MnO₄⁻; Fe²⁺ and Fe³⁺), strong catalytic activity (either heterogeneous surface adsorption as in Fe for the Haber process, or homogeneous redox cycling as Fe²⁺/Fe³⁺ catalysing S₂O₈²⁻ + 2I⁻), and formation of coloured complex ions. Ligands donate lone pairs to form monodentate complexes (H₂O, NH₃, Cl⁻, CN⁻), bidentate chelate rings (ethane-1,2-diamine 'en', ethanedioate C₂O₄²⁻), or hexadentate complexes (EDTA⁴⁻), adopting octahedral (coordination number 6, e.g., [Fe(H₂O)₆]²⁺), tetrahedral (4, e.g., [CuCl₄]²⁻), square planar (4, e.g., cisplatin [Pt(NH₃)₂Cl₂]), or linear (2, e.g., [Ag(NH₃)₂]⁺) geometries.\n\nIn an isolated transition-metal ion, all five 3d orbitals are degenerate. When ligands approach, electrostatic repulsion splits the 3d orbitals into higher and lower energy subsets separated by an energy gap ΔE. Electrons in lower d-orbitals absorb specific visible wavelengths of light (ΔE = hν = hc / λ) to jump to higher d-orbitals (d–d transitions), and the solution transmits the complementary colour. Changing the metal ion, oxidation state, coordination geometry, or ligand alters ΔE and shifts the observed colour; d⁰ (Sc³⁺) and d¹⁰ (Zn²⁺, Cu⁺) ions have no possible d–d transitions and are colourless.",
        bulletPoints: [
          "Ligand exchange of [Cu(H₂O)₆]²⁺ (pale blue) with excess NH₃(aq) gives deep royal-blue [Cu(NH₃)₄(H₂O)₂]²⁺.",
          "Adding concentrated HCl to [Cu(H₂O)₆]²⁺ exchanges six small H₂O ligands for four larger Cl⁻ ligands, forming yellow-green tetrahedral [CuCl₄]²⁻.",
          "The chelate effect: replacing six monodentate H₂O ligands with one EDTA⁴⁻ ligand increases total particles from 2 to 7, giving a large positive ΔS° and very high complex stability.",
          "Cisplatin (cis-[Pt(NH₃)₂Cl₂]) acts as an anticancer drug by binding to adjacent guanine bases in DNA and blocking cell replication.",
        ],
        workedExample:
          "Problem: Determine the oxidation state of copper, coordination number, and geometry in [Cu(H₂O)₆]²⁺ and [CuCl₄]²⁻, and write the balanced ligand-exchange equation when excess concentrated HCl is added to aqueous copper(II) sulphate.\nStep 1: [Cu(H₂O)₆]²⁺:\nH₂O is neutral (charge 0) → Cu oxidation state = +2.\nSix monodentate H₂O ligands → coordination number = 6 (octahedral, pale blue).\nStep 2: [CuCl₄]²⁻:\nEach Cl⁻ has charge −1; x + 4(−1) = −2 → Cu oxidation state = +2.\nFour monodentate Cl⁻ ligands → coordination number = 4 (tetrahedral, yellow-green).\nStep 3: Ligand-exchange equilibrium:\n[Cu(H₂O)₆]²⁺(aq) + 4Cl⁻(aq) ⇌ [CuCl₄]²⁻(aq) + 6H₂O(l).",
      },
      {
        heading: "2. Nucleophilic Substitution (S_N1 vs S_N2) and Aromatic Substitution",
        content:
          "Halogenoalkanes contain a polar C^δ⁺−X^δ⁻ bond susceptible to nucleophilic attack by OH⁻, CN⁻, or NH₃. Primary halogenoalkanes (e.g., 1-bromopropane) have minimal steric hindrance and react by the concerted one-step S_N2 mechanism: the nucleophile attacks from the backside 180° opposite the C−X bond, forming a pentacoordinate transition state and causing complete inversion of configuration (Walden inversion), with second-order kinetics (rate = k[RX][Nu⁻]). Tertiary halogenoalkanes (e.g., 2-bromo-2-methylpropane) are too sterically crowded for backside attack and instead follow the two-step S_N1 mechanism: slow heterolytic C−X fission yields a planar tertiary carbocation stabilised by three electron-donating (+I) alkyl groups, followed by fast nucleophilic capture from either face to produce a racemic mixture (rate = k[RX]).\n\nBenzene (C₆H₆) contains six delocalised π-electrons above and below a planar hexagonal ring, conferring ~152 kJ mol⁻¹ of delocalisation (resonance) stability. Rather than undergoing addition (which would destroy aromaticity), benzene undergoes electrophilic substitution: nitration uses a nitrating mixture of concentrated HNO₃ and concentrated H₂SO₄ at 55 °C to generate the nitronium ion (NO₂⁺); bromination uses Br₂ with an FeBr₃ halogen carrier; and Friedel-Crafts acylation uses RCOCl with anhydrous AlCl₃.",
        bulletPoints: [
          "C−X bond strength controls halogenoalkane reactivity: R−I (weakest bond) hydrolyses fastest, R−F (strongest bond) slowest.",
          "Carbocation stability order: tertiary (3°) > secondary (2°) > primary (1°) due to positive inductive (+I) electron donation by alkyl groups.",
          "In electrophilic aromatic substitution, curly arrows always start at the delocalised ring (or C−H bond) and point toward the positively charged electrophile.",
          "Substituents with lone pairs (e.g., −OH in phenol, −NH₂ in phenylamine) activate the benzene ring and direct incoming electrophiles to 2- and 4-positions.",
        ],
        workedExample:
          "Problem: Outline the mechanism for the nitration of benzene to nitrobenzene at 55 °C.\nStep 1: Generation of the electrophile (NO₂⁺):\nHNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻\nStep 2: Electrophilic attack on the benzene π-system (slow step):\nA curly arrow moves from the delocalised benzene ring to the N⁺ of NO₂⁺, breaking aromaticity to form a positively charged arenium (Wheland) intermediate with a horseshoe delocalised positive charge over 5 carbons.\nStep 3: Loss of a proton to restore aromaticity (fast step):\nThe C−H bond electrons on the attacked carbon return into the ring, expelling H⁺ which combines with HSO₄⁻ to regenerate the H₂SO₄ catalyst, yielding nitrobenzene (C₆H₅NO₂).",
      },
      {
        heading: "3. Chemistry of Carbonyl Compounds and Amines",
        content:
          "Aldehydes (RCHO) and ketones (RCOR') share the polar carbonyl group (C^δ⁺=O^δ⁻) and undergo nucleophilic addition reactions. Hydrogen cyanide (generated from NaCN/H₂SO₄) adds across C=O via CN⁻ attack followed by protonation to yield hydroxynitriles (extending the carbon chain by one carbon), while sodium tetrahydridoborate(III) (NaBH₄ in aqueous ethanol) supplies hydride ions (:H⁻) to reduce aldehydes to primary alcohols and ketones to secondary alcohols. Both aldehydes and ketones form a bright yellow-orange precipitate with 2,4-dinitrophenylhydrazine (2,4-DNPH; Brady's reagent), whose melting point identifies the specific carbonyl compound; aldehydes are then distinguished from ketones because only aldehydes are easily oxidised by Tollens' reagent ([Ag(NH₃)₂]⁺, giving a silver mirror) or Fehling's solution (giving a brick-red Cu₂O precipitate).\n\nAmines (RNH₂) behave as Brønsted-Lowry bases and nucleophiles because of the lone pair of electrons on the nitrogen atom. Base strength depends directly on the availability of that lone pair to accept a proton: aliphatic amines (such as ethylamine, CH₃CH₂NH₂) are stronger bases than ammonia because the alkyl group exerts a positive inductive (+I) effect, pushing electron density onto nitrogen. Conversely, aromatic amines (such as phenylamine, C₆H₅NH₂) are much weaker bases than ammonia because the nitrogen lone pair overlaps with and delocalises into the benzene π-ring, reducing its availability to bind H⁺.",
        bulletPoints: [
          "Basicity order in aqueous solution: aliphatic amines (CH₃CH₂NH₂) > ammonia (NH₃) > phenylamine (C₆H₅NH₂).",
          "Tri-iodomethane (iodoform) test with alkaline I₂(aq) yields a pale yellow antiseptic precipitate of CHI₃ with methyl ketones (RCOCH₃), ethanal, ethanol, and methyl secondary alcohols.",
          "Nucleophilic addition of HCN to an unsymmetrical aldehyde or ketone produces a racemic (50:50) mixture of enantiomers because CN⁻ attacks the planar C=O group equally from above and below.",
          "Amines react with acyl chlorides (RCOCl) vigorously at room temperature to form N-substituted amides.",
        ],
        workedExample:
          "Problem: An unknown carbonyl isomer X (C₃H₆O) produces an orange precipitate with 2,4-DNPH and a silver mirror when warmed with Tollens' reagent. Identify X and write the equation for its reduction with NaBH₄.\nStep 1: Interpret 2,4-DNPH test:\nOrange precipitate confirms a C=O carbonyl group (either propanal or propanone).\nStep 2: Interpret Tollens' test:\nSilver mirror confirms an aldehyde (ketones are not oxidised by Tollens' reagent) → X is propanal (CH₃CH₂CHO).\nStep 3: Reduction with NaBH₄ (represented by 2[H]):\nCH₃CH₂CHO + 2[H] → CH₃CH₂CH₂OH (propan-1-ol).",
      },
      {
        heading: "4. Infrared (IR), Mass Spectrometry and ¹H NMR Spectroscopy",
        content:
          "Modern structure determination combines three complementary spectroscopic techniques. High-resolution mass spectrometry determines the exact relative molecular mass from the molecular ion peak (M⁺) and reveals structural subunits from characteristic fragment ions (such as m/z 15 for CH₃⁺, m/z 29 for C₂H₅⁺ or CHO⁺, and m/z 43 for CH₃CO⁺ or C₃H₇⁺). Infrared (IR) spectroscopy identifies functional groups from specific bond-stretching absorptions above 1500 cm⁻¹: a sharp strong C=O peak at 1680–1750 cm⁻¹, a broad hydrogen-bonded alcohol O−H peak at 3200–3600 cm⁻¹, and a very broad carboxylic acid O−H peak spanning 2500–3300 cm⁻¹, while the complex fingerprint region below 1500 cm⁻¹ uniquely matches a pure compound against reference spectra.\n\nProton nuclear magnetic resonance (¹H NMR) spectroscopy maps the carbon-hydrogen skeleton in full detail using deuterated solvents (such as CDCl₃) and tetramethylsilane (TMS, Si(CH₃)₄, δ = 0 ppm) as reference. Four pieces of information emerge: the number of peaks gives the number of chemically non-equivalent proton environments; chemical shift (δ) indicates proximity to electronegative atoms (e.g., R−CH₃ at 0.7–1.2 ppm, CH₃−C=O at 2.0–2.5 ppm, O−CH₂− at 3.3–4.3 ppm, −CHO at 9.5–10.0 ppm); peak area integration gives the relative proton ratio; and spin-spin splitting follows the (n + 1) rule, where a proton environment adjacent to n non-equivalent protons on neighbouring carbons splits into (n + 1) sub-peaks (e.g., an ethyl group −CH₂CH₃ gives a diagnostic 2H quartet and 3H triplet).",
        bulletPoints: [
          "TMS is used as NMR standard because all 12 protons are equivalent (single sharp peak at δ = 0), inert, volatile, and highly shielded.",
          "Labile O−H and N−H protons usually appear as singlets and vanish from the spectrum upon shaking the sample with D₂O (deuterium exchange).",
          "In ¹³C NMR, each chemically non-equivalent carbon environment produces a single peak without carbon-carbon splitting.",
          "A singlet (1 peak) means 0 adjacent non-equivalent H; doublet (2) = 1; triplet (3) = 2; quartet (4) = 3.",
        ],
        workedExample:
          "Problem: Deduce the structure of compound Z (C₄H₈O₂) from its spectra:\n• Mass spectrum: M⁺ peak at m/z = 88.\n• IR spectrum: sharp intense absorption at 1740 cm⁻¹, no broad absorption above 3000 cm⁻¹.\n• ¹H NMR spectrum: triplet (3H) at δ = 1.25 ppm; singlet (3H) at δ = 2.05 ppm; quartet (2H) at δ = 4.12 ppm.\nStep 1: Interpret IR:\nPeak at 1740 cm⁻¹ indicates C=O; absence of broad O−H rules out carboxylic acid → Z is an ester.\nStep 2: Interpret ¹H NMR splitting & integration:\nTriplet (3H, δ 1.25) + quartet (2H, δ 4.12) = ethyl group (−OCH₂CH₃, with −CH₂− deshielded by ester oxygen).\nSinglet (3H, δ 2.05) = isolated methyl next to carbonyl (CH₃−C=O).\nStep 3: Assemble structure:\nCH₃COOCH₂CH₃ (ethyl ethanoate; Mᵣ = 88, matches all data).",
      },
    ],
    comparisonTable: {
      title: "Comparison of S_N1 and S_N2 Nucleophilic Substitution Mechanisms",
      headers: ["Feature", "S_N1 Mechanism", "S_N2 Mechanism"],
      rows: [
        [
          "Favoured substrate",
          "Tertiary halogenoalkanes (3°)",
          "Primary halogenoalkanes (1°)",
        ],
        [
          "Rate equation",
          "rate = k[RX] (unimolecular)",
          "rate = k[RX][Nu⁻] (bimolecular)",
        ],
        [
          "Number of steps",
          "Two steps (slow C−X fission first)",
          "One concerted step",
        ],
        [
          "Key intermediate / state",
          "Planar carbocation intermediate",
          "Pentacoordinate transition state",
        ],
        [
          "Stereochemical outcome",
          "Racemic mixture (50:50 retention & inversion)",
          "Complete Walden inversion of configuration",
        ],
      ],
    },
    diagram: {
      type: "flow",
      title: "Spectroscopic Structure Determination",
      caption:
        "Combining mass spectrometry, infrared, and ¹H NMR data sequentially yields an unambiguous organic molecular structure.",
      nodes: [
        {
          label: "1. Mass Spectrum",
          sub: "M⁺ gives Mᵣ & fragment ions",
        },
        {
          label: "2. Infrared (IR)",
          sub: "Identifies C=O, O−H, N−H groups",
        },
        {
          label: "3. ¹H NMR Shifts",
          sub: "Proton environments & integration",
        },
        {
          label: "4. Spin Splitting",
          sub: "(n + 1) rule maps neighbour Hs",
        },
        {
          label: "5. Full Structure",
          sub: "Unambiguous molecular isomer",
        },
      ],
    },
    examTips: [
      "Remember that scandium (Sc³⁺ = 3d⁰) and zinc (Zn²⁺ = 3d¹⁰) are d-block metals but NOT true transition elements because neither forms an ion with a partially filled d-subshell.",
      "In organic curly-arrow mechanisms, start every arrow strictly from a lone pair or covalent bond and end it precisely at the target atom or bond—never draw arrows originating from a positive charge.",
      "Always quote exact wavenumber ranges from IR data (e.g., 1680–1750 cm⁻¹ for C=O) and state both the splitting pattern AND integration when assigning ¹H NMR peaks.",
      "When comparing amine basicity, explicitly contrast the positive inductive (+I) effect of alkyl groups against the delocalisation of nitrogen's lone pair into the aromatic ring of phenylamine.",
    ],
    quickCheck: [
      {
        question:
          "Why are aqueous solutions of Zn²⁺ ions colourless whereas aqueous solutions of Cu²⁺ ions are pale blue?",
        answer:
          "Zn²⁺ has a completely full 3d¹⁰ configuration so no d–d electron promotion can occur; Cu²⁺ has a partially filled 3d⁹ configuration, allowing d–d transitions that absorb orange-red visible light and transmit complementary pale blue light.",
      },
      {
        question:
          "Why does 2-bromo-2-methylpropane hydrolyse via S_N1 rather than S_N2?",
        answer:
          "Its three bulky methyl groups sterically hinder backside nucleophilic attack needed for S_N2, while simultaneously stabilising the planar tertiary carbocation intermediate through their positive inductive (+I) effect.",
      },
      {
        question:
          "Why is phenylamine (C₆H₅NH₂) a much weaker base than ethylamine (CH₃CH₂NH₂)?",
        answer:
          "In phenylamine, the lone pair on nitrogen overlaps and delocalises into the benzene π-ring, reducing electron density on nitrogen; in ethylamine, the ethyl group's +I effect increases electron density on nitrogen, making it accept H⁺ far more readily.",
      },
      {
        question:
          "How many signals and what splitting patterns appear in the ¹H NMR spectrum of propan-2-ol, (CH₃)₂CHOH (ignoring O−H splitting)?",
        answer:
          "Three signals: a 6H doublet for the two equivalent CH₃ groups (split by 1 adjacent CH), a 1H septet for the central CH (split by 6 adjacent CH₃ protons), and a 1H singlet for the O−H proton.",
      },
    ],
  },
];
