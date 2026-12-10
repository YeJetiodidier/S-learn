export default [
  {
    titles: ["Motion, Forces, Newton's Laws & Energy"],
    keywords: [
      "velocity-time graph",
      "newton's laws",
      "momentum conservation",
      "work energy power",
      "archimedes principle",
      "fluid pressure",
    ],
    overview:
      "Classical mechanics describes how objects move under the action of forces, how linear momentum is conserved during interactions, and how energy transfers between mechanical stores. In Cameroon GCE Physics, kinematics connects displacement, velocity, and acceleration through equations of uniform motion and graphical analysis. Dynamics extends these ideas using Newton's three laws, while work, power, efficiency, and fluid pressure explain real-world engineering from port cranes in Douala to hydroelectric turbines and floating vessels.",
    keyDefinitions: [
      {
        term: "Displacement",
        definition:
          "The straight-line distance moved by an object in a specified direction from a fixed reference point; it is a vector quantity measured in metres (m).",
      },
      {
        term: "Acceleration",
        definition:
          "The rate of change of velocity with respect to time, given by a = (v − u) / t, measured in metres per second squared (m s⁻²).",
      },
      {
        term: "Linear Momentum",
        definition:
          "The product of an object's mass and its velocity (p = mv), a vector quantity measured in kg m s⁻¹ or N s.",
      },
      {
        term: "Impulse",
        definition:
          "The product of a force and the time interval during which it acts (Ft), equal to the change in linear momentum (mv − mu).",
      },
      {
        term: "Mechanical Efficiency",
        definition:
          "The ratio of useful energy or power output to total energy or power input, expressed as a percentage: η = (Useful output / Total input) × 100%.",
      },
      {
        term: "Archimedes' Principle",
        definition:
          "When a body is wholly or partially immersed in a fluid, it experiences an upward buoyant force (upthrust) equal in magnitude to the weight of the fluid displaced.",
      },
    ],
    sections: [
      {
        heading: "1. Kinematics, Equations of Motion & Velocity–Time Graphs",
        content:
          "Physical quantities are classified into scalars, which possess magnitude only (such as distance, speed, mass, and time), and vectors, which possess both magnitude and direction (such as displacement, velocity, acceleration, and force). For motion in a straight line with constant acceleration a, initial velocity u, final velocity v, displacement s, and elapsed time t, four kinematic equations apply: v = u + at, s = ½(u + v)t, s = ut + ½at², and v² = u² + 2as.\n\nMotion graphs translate algebraic relationships into visual geometry. On a displacement–time graph, the gradient equals velocity and a curved line indicates acceleration. On a velocity–time graph, the gradient equals acceleration (positive for speeding up, zero for constant velocity, negative for deceleration), while the area enclosed between the line and the time axis equals the total displacement travelled.",
        bulletPoints: [
          "Gradient of a displacement–time graph gives instantaneous velocity; a horizontal line shows the body is at rest.",
          "Gradient of a velocity–time graph gives acceleration; a straight inclined line indicates uniform acceleration.",
          "Total area under a velocity–time graph equals displacement; areas below the time axis represent motion in the opposite direction.",
          "Near the Earth's surface in free fall without air resistance, all bodies fall with uniform gravitational acceleration g ≈ 9.81 m s⁻² (often taken as 10 m s⁻² at O-Level).",
        ],
        workedExample:
          "A coach leaves a Yaoundé terminal from rest, accelerates uniformly to 20 m s⁻¹ in 10 s, cruises at 20 m s⁻¹ for 30 s, and decelerates uniformly to rest in 5 s. Find the acceleration, deceleration, and total displacement.\nStep 1: Acceleration during the first 10 s: a₁ = (v − u) / t = (20 − 0) / 10 = +2.0 m s⁻².\nStep 2: Deceleration during the final 5 s: a₂ = (0 − 20) / 5 = −4.0 m s⁻² (magnitude 4.0 m s⁻²).\nStep 3: Total time of journey = 10 + 30 + 5 = 45 s.\nStep 4: Displacement = Area of trapezium under v–t graph = ½ × (sum of parallel sides) × height.\ns = ½ × (45 + 30) × 20 = ½ × 75 × 20 = 750 m.",
      },
      {
        heading: "2. Newton's Laws of Motion & Conservation of Momentum",
        content:
          "Newton's First Law (the law of inertia) states that a body remains at rest or continues moving at constant velocity in a straight line unless acted upon by a resultant external force. Mass is the quantitative measure of inertia. Newton's Second Law states that the rate of change of linear momentum is directly proportional to the resultant force and occurs in the direction of that force: F = (mv − mu) / t = ma for constant mass. Newton's Third Law states that if body A exerts a force on body B, then body B simultaneously exerts an equal and opposite force of the same type on body A.\n\nBecause action and reaction forces act for the same duration during a collision, the impulses on two colliding bodies are equal and opposite, leading to the Principle of Conservation of Linear Momentum: the total linear momentum of a closed, isolated system remains constant provided no external resultant force acts. In an elastic collision both momentum and kinetic energy are conserved, whereas in an inelastic collision momentum is conserved but some kinetic energy converts into thermal energy, sound, and permanent deformation.",
        bulletPoints: [
          "Always compute the net (resultant) force before applying F = ma; balanced forces yield zero acceleration, not necessarily zero velocity.",
          "Car crumple zones, airbags, and padded crash helmets extend impact time Δt, reducing peak impact force F = Δp / Δt for the same change in momentum.",
          "Action–reaction pairs always act on two different bodies and therefore never cancel each other out on a single object.",
          "Assign a positive direction along the line of motion so opposing velocities carry negative signs in m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.",
        ],
        workedExample:
          "A 1,200 kg delivery truck moving at 15 m s⁻¹ collides head-on with a stationary 800 kg car and the two vehicles lock together. Calculate their common velocity immediately after impact and the impulse exerted on the car.\nStep 1: Initial total momentum = m₁u₁ + m₂u₂ = (1,200 × 15) + (800 × 0) = 18,000 kg m s⁻¹.\nStep 2: Combined mass after impact = 1,200 + 800 = 2,000 kg.\nStep 3: By conservation of momentum, 2,000 × v = 18,000 → v = 18,000 / 2,000 = 9.0 m s⁻¹ in the truck's original direction.\nStep 4: Impulse on the car = Δp = m₂(v − u₂) = 800 × (9.0 − 0) = 7,200 N s.",
      },
      {
        heading: "3. Work, Mechanical Energy, Power & Efficiency",
        content:
          "Mechanical work is done whenever a force moves its point of application in the direction of the force: W = Fs cos θ, measured in joules (J). Energy is the capacity to do work. A moving mass possesses kinetic energy E_k = ½mv², while a mass elevated through vertical height h in a uniform gravitational field possesses gravitational potential energy E_p = mgh. By the Principle of Conservation of Energy, energy cannot be created or destroyed, only transformed from one store to another; in the absence of friction, loss in potential energy equals gain in kinetic energy.\n\nPower measures how rapidly work is performed or energy is transferred: P = W / t = ΔE / t, measured in watts (1 W = 1 J s⁻¹). For a body moving at constant speed v against a steady resistive force F, mechanical power is P = Fv. Real machines always dissipate part of their input energy against friction and air resistance as heat, so their efficiency η is always less than 100%.",
        bulletPoints: [
          "No mechanical work is done by a force acting perpendicular to displacement (cos 90° = 0), such as centripetal force on an orbiting satellite.",
          "When a falling object descends height h with negligible air resistance, mgh = ½mv², giving v = √(2gh) independent of mass.",
          "In simple machines (pulleys, inclined planes, levers), Efficiency = (Mechanical Advantage / Velocity Ratio) × 100%.",
          "Power rating in kilowatts relates directly to energy consumed: 1 kW = 1,000 J s⁻¹.",
        ],
        workedExample:
          "An electric crane at Douala Port lifts a 500 kg container vertically through 12 m in 20 s (g = 10 m s⁻²) while drawing 4.0 kW of electrical power. Calculate the useful work done, useful power output, and crane efficiency.\nStep 1: Useful work done = Gain in gravitational potential energy = mgh = 500 × 10 × 12 = 60,000 J (60 kJ).\nStep 2: Useful power output P_out = W / t = 60,000 / 20 = 3,000 W (3.0 kW).\nStep 3: Electrical power input P_in = 4.0 kW = 4,000 W.\nStep 4: Efficiency η = (P_out / P_in) × 100% = (3,000 / 4,000) × 100% = 75%.",
      },
      {
        heading: "4. Pressure in Solids & Fluids, Upthrust & Archimedes' Principle",
        content:
          "Pressure is the normal force acting per unit cross-sectional area, P = F / A, measured in pascals (1 Pa = 1 N m⁻²). A sharp knife concentrates force over a tiny edge area to raise pressure, whereas wide tractor tyres spread weight over a larger ground area to prevent sinking in muddy soil. Inside a static liquid of density ρ at vertical depth h below the free surface, hydrostatic pressure increases linearly with depth according to P = hρg and acts equally in all directions at that depth, independently of the container's shape.\n\nPascal's principle states that pressure applied to an enclosed incompressible fluid is transmitted undiminished throughout the fluid, forming the operating principle of hydraulic brakes and garage car lifts (F₁ / A₁ = F₂ / A₂). Because liquid pressure is greater on the bottom face of a submerged object than on its top face, the fluid exerts a net upward force called upthrust (U = ρ_fluid V_sub g). By the Law of Flotation, a floating body displaces its own weight of fluid, which is why steel ships float by enclosing large volumes of air so their average density is below that of water.",
        bulletPoints: [
          "Total absolute pressure at depth h in an open lake equals atmospheric pressure plus liquid pressure: P_total = P_atm + hρg.",
          "Dams such as Song Loulou are constructed thicker at the base than at the crest because water pressure grows proportionally with depth h.",
          "Apparent weight of a fully submerged solid equals its weight in air minus upthrust: W_apparent = W_air − U.",
          "A hydrometer sinks deeper in a less dense liquid because it must displace a larger volume to equal its own constant weight.",
        ],
        workedExample:
          "A solid metal block of mass 4.5 kg and volume 1.5 × 10⁻³ m³ is completely submerged in fresh water (ρ = 1,000 kg m⁻³, g = 10 m s⁻²). Calculate (a) the upthrust on the block, (b) its apparent weight in water, and (c) the water pressure at a depth of 4.0 m.\nStep 1: Weight in air W = mg = 4.5 × 10 = 45 N.\nStep 2: Upthrust U = ρ_water × V × g = 1,000 × 1.5 × 10⁻³ × 10 = 15 N.\nStep 3: Apparent weight in water = W − U = 45 − 15 = 30 N.\nStep 4: Hydrostatic water pressure at 4.0 m depth: P = hρg = 4.0 × 1,000 × 10 = 40,000 Pa (40 kPa).",
      },
    ],
    comparisonTable: {
      title: "Comparison of Elastic and Inelastic Collisions",
      headers: ["Property", "Elastic Collision", "Inelastic Collision"],
      rows: [
        ["Total linear momentum", "Conserved (no external force)", "Conserved (no external force)"],
        ["Total kinetic energy", "Conserved before and after impact", "Not conserved; decreases after impact"],
        ["Total energy (all forms)", "Conserved", "Conserved (KE converted to heat and sound)"],
        ["Behaviour after impact", "Bodies separate with relative speed unchanged", "Bodies deform or coalesce (perfectly inelastic)"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Velocity-Time Graph",
      caption:
        "Gradient gives uniform acceleration (+2 m s⁻²) and deceleration (−4 m s⁻²); shaded trapezium area equals total displacement (750 m).",
      xLabel: "Time t (s)",
      yLabel: "Velocity v (m/s)",
      xMax: 50,
      yMax: 25,
      curves: [
        {
          label: "Velocity v(t)",
          points: [
            [0, 0],
            [10, 20],
            [40, 20],
            [45, 0],
          ],
          dashed: false,
        },
      ],
      markers: [
        { x: 10, y: 20, label: "a = +2 m/s²" },
        { x: 25, y: 20, label: "Constant v" },
        { x: 45, y: 0, label: "Rest (45 s)" },
      ],
      shade: { curve: 0, from: 0, to: 45 },
    },
    examTips: [
      "Always convert speeds from km h⁻¹ to m s⁻¹ by dividing by 3.6 before substituting into kinematic or kinetic energy equations.",
      "In momentum questions, explicitly state the positive direction and attach negative signs to opposite velocities before solving.",
      "Distinguish clearly between mass (kg, scalar, constant everywhere) and weight (W = mg in N, vector, varies with gravitational field strength).",
      "When calculating pressure under water, read carefully whether the question asks for liquid pressure alone (hρg) or total pressure (P_atm + hρg).",
    ],
    quickCheck: [
      {
        question: "A car accelerates uniformly from 10 m s⁻¹ to 26 m s⁻¹ over a distance of 144 m. Calculate its acceleration.",
        answer:
          "Using v² = u² + 2as: 26² = 10² + 2a(144) → 676 = 100 + 288a → 288a = 576 → a = 2.0 m s⁻².",
      },
      {
        question: "Why does a rifle recoil backwards when a bullet is fired forwards?",
        answer:
          "Before firing, total momentum of the rifle–bullet system is zero. When the bullet gains forward momentum (+m_b v_b), conservation of linear momentum requires the rifle to gain an equal and opposite backward momentum (−m_r v_r) so total momentum remains zero.",
      },
      {
        question: "State the two conditions required for a solid object to float in equilibrium in a liquid.",
        answer:
          "The upthrust exerted by the displaced liquid must equal the weight of the object (so resultant vertical force is zero), and the object's average density must be less than or equal to the density of the liquid.",
      },
      {
        question: "A hydraulic press has a small piston of area 0.02 m² and a large piston of area 0.50 m². What force on the small piston lifts a 10,000 N load?",
        answer:
          "By Pascal's principle, F₁ / A₁ = F₂ / A₂ → F₁ / 0.02 = 10,000 / 0.50 = 20,000 Pa → F₁ = 20,000 × 0.02 = 400 N.",
      },
    ],
  },
  {
    titles: ["Thermal Physics, Specific Heat & Gas Laws"],
    keywords: [
      "specific heat capacity",
      "latent heat",
      "conduction convection",
      "boyle's law",
      "charles's law",
      "heating curve",
    ],
    overview:
      "Thermal physics investigates how internal energy moves between bodies at different temperatures and how heat changes the temperature, physical state, or pressure–volume behaviour of matter. Conduction, convection, and infrared radiation govern thermal transfer in buildings, coastal winds, and domestic appliances. Specific heat capacity and specific latent heat quantify energy changes during warming and phase transitions, while Boyle's, Charles's, and the Pressure laws connect macroscopic gas behaviour to kinetic particle motion.",
    keyDefinitions: [
      {
        term: "Internal Energy",
        definition:
          "The sum of the random kinetic energies and intermolecular potential energies of all atoms or molecules inside a substance.",
      },
      {
        term: "Specific Heat Capacity (c)",
        definition:
          "The quantity of thermal energy required to raise the temperature of 1 kg of a substance by 1 K (or 1 °C) without a change of state, measured in J kg⁻¹ K⁻¹.",
      },
      {
        term: "Specific Latent Heat of Fusion (L_f)",
        definition:
          "The thermal energy required to change 1 kg of a solid into a liquid at its constant melting point without any change in temperature, measured in J kg⁻¹.",
      },
      {
        term: "Specific Latent Heat of Vaporisation (L_v)",
        definition:
          "The thermal energy required to convert 1 kg of a liquid into vapour at its constant boiling point without any change in temperature, measured in J kg⁻¹.",
      },
      {
        term: "Boyle's Law",
        definition:
          "For a fixed mass of gas at constant temperature, pressure is inversely proportional to volume (PV = constant, or P₁V₁ = P₂V₂).",
      },
      {
        term: "Charles's Law",
        definition:
          "For a fixed mass of gas at constant pressure, volume is directly proportional to its absolute (Kelvin) temperature (V / T = constant, or V₁ / T₁ = V₂ / T₂).",
      },
    ],
    sections: [
      {
        heading: "1. Modes of Thermal Energy Transfer: Conduction, Convection & Radiation",
        content:
          "Thermal energy spontaneously flows from regions of higher temperature to regions of lower temperature via three mechanisms. Conduction transfers heat through a medium without bulk movement of the material: vibrating atoms pass kinetic energy to neighbours, while in metals delocalised free electrons drift rapidly from hot to cold regions, making copper and aluminium excellent thermal conductors compared to wood, plastics, and trapped air. Convection occurs only in fluids (liquids and gases): warming causes fluid to expand, become less dense, and rise while cooler, denser fluid sinks to replace it, creating continuous convection currents such as daytime sea breezes and nighttime land breezes along the coast at Limbe and Kribi.\n\nThermal radiation transfers energy as infrared electromagnetic waves and requires no material medium, enabling solar heat to cross the vacuum of space to Earth. Matte black surfaces are both the best emitters and best absorbers of infrared radiation, whereas shiny, polished silver surfaces are poor emitters and strong reflectors. Practical thermal engineering combines these principles: cooking pots use metal bases for rapid conduction with plastic handles for insulation, while buildings use reflective roofs and ceiling air gaps to minimise solar heat gain.",
        bulletPoints: [
          "Metals conduct heat far faster than non-metals because free electrons transport kinetic energy swiftly across the crystal lattice.",
          "Heating elements in electric kettles are placed at the bottom so warm water rises by convection, while refrigerator freezers sit at the top so cold air sinks.",
          "Radiation rate increases sharply with surface temperature and surface area, and depends strongly on surface colour and texture.",
          "Trapped air in foam, wool, or double-glazed windows insulates effectively because air is a poor conductor and immobilising it stops convection.",
        ],
        workedExample:
          "Explain step-by-step how each design feature of a vacuum (Thermos) flask minimises thermal energy loss from hot tea at 90 °C.\nStep 1: Evacuated space between the double glass walls eliminates molecules, preventing both conduction and convection across the gap.\nStep 2: Silvered inner glass surfaces reflect infrared waves back into the tea and act as very poor emitters, minimising radiation loss.\nStep 3: Tight-fitting cork or plastic stopper is an insulator that stops conduction upward and prevents convection currents and evaporation from the liquid surface.\nStep 4: Insulating plastic or rubber pads support the glass bottle inside the outer casing, limiting conduction through contact points.",
      },
      {
        heading: "2. Specific Heat Capacity & Calorimetry (Method of Mixtures)",
        content:
          "When thermal energy Q warms a body of mass m and specific heat capacity c through a temperature rise Δθ without changing state, the energy transferred is given by Q = mcΔθ. The product mc is the heat capacity (thermal capacity) C of the entire object, measured in J K⁻¹. In an electrical immersion heater experiment, electrical energy supplied equals IVt = Pt; neglecting losses, IVt = mcΔθ allows c to be determined directly by recording current I, voltage V, time t, mass m, and temperature rise Δθ.\n\nIn the method of mixtures, a hot solid is transferred rapidly into cooler water inside a well-lagged calorimeter. Assuming negligible heat loss to the surroundings, thermal energy lost by the hot solid equals thermal energy gained by the water and calorimeter: m_s c_s (θ_hot − θ_f) = (m_w c_w + m_cal c_cal)(θ_f − θ_cold). Water's unusually high specific heat capacity (4,200 J kg⁻¹ K⁻¹) enables it to absorb large quantities of heat with only a modest temperature rise, explaining its effectiveness in engine cooling radiators and its stabilising effect on coastal climates.",
        bulletPoints: [
          "A temperature change Δθ has the exact same numerical value in degrees Celsius (°C) and kelvins (K).",
          "In electrical calorimetry, lagging the metal block and enclosing it with a lid reduces heat loss to the room, which would otherwise make the measured c appear too high.",
          "A substance with low specific heat capacity heats up and cools down much faster than one with high specific heat capacity for the same heat supply.",
          "When using the method of mixtures, stir gently and record the highest steady equilibrium temperature reached.",
        ],
        workedExample:
          "A 0.40 kg copper block (c = 400 J kg⁻¹ K⁻¹) at 100 °C is lowered quickly into 0.25 kg of water (c = 4,200 J kg⁻¹ K⁻¹) at 20 °C inside a lagged calorimeter of negligible heat capacity. Calculate the final equilibrium temperature θ.\nStep 1: Heat lost by copper = m_c c_c (100 − θ) = 0.40 × 400 × (100 − θ) = 160(100 − θ).\nStep 2: Heat gained by water = m_w c_w (θ − 20) = 0.25 × 4,200 × (θ − 20) = 1,050(θ − 20).\nStep 3: Equate heat lost to heat gained: 16,000 − 160θ = 1,050θ − 21,000.\nStep 4: Collect like terms: 37,000 = 1,210θ → θ = 37,000 / 1,210 = 30.6 °C.",
      },
      {
        heading: "3. Latent Heat, Phase Changes & Heating Curves",
        content:
          "During melting or boiling of a pure substance, temperature stays strictly constant even though heat continues to enter the system. This absorbed energy is latent heat, Q = mL. Microscopically, temperature depends solely on the average translational kinetic energy of the molecules; during a phase transition, supplied thermal energy increases the intermolecular potential energy by weakening or completely breaking the attractive forces holding particles together rather than speeding them up.\n\nFor water, the specific latent heat of vaporisation (L_v = 2.26 × 10⁶ J kg⁻¹) is nearly seven times larger than the specific latent heat of fusion (L_f = 3.36 × 10⁵ J kg⁻¹). Melting only partially loosens rigid crystal bonds so molecules can slide past one another, whereas vaporisation completely separates molecules against intermolecular attractions and performs external expansion work against atmospheric pressure. Conversely, when steam condenses on skin at 100 °C, it releases 2.26 MJ per kilogram before cooling further, causing far more severe burns than boiling water at the same temperature.",
        bulletPoints: [
          "Sloping segments on a heating curve correspond to Q = mcΔθ (rising molecular kinetic energy and rising temperature).",
          "Horizontal plateaus on a heating curve correspond to Q = mL (rising molecular potential energy at constant melting or boiling temperature).",
          "Evaporation occurs at any temperature below the boiling point as the fastest surface molecules escape, lowering the average kinetic energy of the remaining liquid and producing cooling.",
          "Increasing external pressure raises the boiling point of water (the principle of a pressure cooker) and lowers the melting point of ice.",
        ],
        workedExample:
          "Calculate the total thermal energy needed to convert 0.20 kg of ice at −10 °C into steam at 100 °C. (c_ice = 2,100 J kg⁻¹ K⁻¹, L_f = 336,000 J kg⁻¹, c_water = 4,200 J kg⁻¹ K⁻¹, L_v = 2,260,000 J kg⁻¹.)\nStep 1: Warm ice from −10 °C to 0 °C: Q₁ = mc_iceΔθ = 0.20 × 2,100 × 10 = 4,200 J.\nStep 2: Melt ice at 0 °C: Q₂ = mL_f = 0.20 × 336,000 = 67,200 J.\nStep 3: Warm water from 0 °C to 100 °C: Q₃ = mc_waterΔθ = 0.20 × 4,200 × 100 = 84,000 J.\nStep 4: Vaporise water at 100 °C: Q₄ = mL_v = 0.20 × 2,260,000 = 452,000 J.\nStep 5: Total energy Q = 4,200 + 67,200 + 84,000 + 452,000 = 607,400 J (607.4 kJ).",
      },
      {
        heading: "4. Kinetic Theory & Experimental Gas Laws",
        content:
          "According to the kinetic model of gases, a gas consists of huge numbers of tiny molecules in continuous, rapid, random motion colliding elastically with each other and with the container walls. Each collision changes molecular momentum and exerts a tiny impulse on the wall; the sum of countless collisions per second per unit area produces steady macroscopic gas pressure. Raising absolute temperature T increases mean molecular kinetic energy, so molecules move faster and hit the walls harder and more frequently.\n\nThree empirical laws describe a fixed mass of gas: Boyle's law (P₁V₁ = P₂V₂ at constant T, since halving volume doubles collision frequency per unit area), Charles's law (V₁ / T₁ = V₂ / T₂ at constant P), and the Pressure law (P₁ / T₁ = P₂ / T₂ at constant V). Combining all three yields the general gas equation: P₁V₁ / T₁ = P₂V₂ / T₂. Temperature MUST always be converted to the Kelvin scale (T = θ + 273) where 0 K (−273 °C) is absolute zero, the theoretical temperature at which molecular translational kinetic energy and ideal gas pressure drop to zero.",
        bulletPoints: [
          "On a Boyle's law graph, P against V is a rectangular hyperbola, while P against 1/V is a straight line passing through the origin.",
          "Extrapolating a Charles's law graph of V against θ (°C) backwards intercepts the temperature axis at −273 °C (0 K, absolute zero).",
          "Always convert Celsius temperatures to Kelvin (T / K = θ / °C + 273) before using Charles's law, the Pressure law, or P₁V₁ / T₁ = P₂V₂ / T₂.",
          "When compressing a gas slowly in a thin-walled cylinder, heat escapes to keep T constant (isothermal Boyle's law conditions).",
        ],
        workedExample:
          "A sealed sample of oxygen gas has a volume of 4.0 × 10⁻³ m³ at 27 °C and a pressure of 1.5 × 10⁵ Pa. Calculate its volume when the pressure is increased to 3.0 × 10⁵ Pa and the temperature rises to 127 °C.\nStep 1: Convert temperatures to Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.\nStep 2: Write the combined gas equation: (P₁V₁) / T₁ = (P₂V₂) / T₂.\nStep 3: Rearrange for V₂: V₂ = (P₁V₁T₂) / (P₂T₁).\nStep 4: Substitute values: V₂ = (1.5 × 10⁵ × 4.0 × 10⁻³ × 400) / (3.0 × 10⁵ × 300) = 0.5 × (4 / 3) × 4.0 × 10⁻³ = 2.67 × 10⁻³ m³.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Conduction, Convection and Thermal Radiation",
      headers: ["Feature", "Conduction", "Convection", "Radiation"],
      rows: [
        ["Medium required", "Solid, liquid, or gas (best in metals)", "Fluids only (liquids and gases)", "No medium needed (travels through vacuum)"],
        ["Mechanism", "Atomic vibrations and free-electron drift", "Bulk circulation due to density differences", "Infrared electromagnetic waves"],
        ["Speed of transfer", "Slow in non-metals, fast in metals", "Moderate (fluid flow speed)", "Speed of light (3.0 × 10⁸ m s⁻¹ in vacuum)"],
        ["Key reduction method", "Use insulating air gaps, wood, or foam", "Trap fluid in small pockets or evacuate", "Use shiny silvered reflective surfaces"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Heating Curve of Water",
      caption:
        "Horizontal plateaus mark isothermal melting (L_f at 0 °C) and boiling (L_v at 100 °C) where supplied heat increases intermolecular potential energy.",
      xLabel: "Heat Added Q (kJ)",
      yLabel: "Temp θ (°C)",
      xMax: 100,
      yMax: 130,
      curves: [
        {
          label: "Temp vs Heat",
          points: [
            [0, 0],
            [15, 0],
            [35, 100],
            [85, 100],
            [100, 120],
          ],
          dashed: false,
        },
      ],
      markers: [
        { x: 7.5, y: 0, label: "Melting (0 °C)" },
        { x: 25, y: 50, label: "Liquid warms" },
        { x: 60, y: 100, label: "Boiling (100 °C)" },
        { x: 93, y: 112, label: "Steam warms" },
      ],
    },
    examTips: [
      "Never substitute °C directly into Charles's law or the combined gas law; adding 273 to convert to Kelvin is mandatory for full marks.",
      "State clearly in latent heat explanations that average molecular kinetic energy remains constant during a state change while intermolecular potential energy increases.",
      "Break multi-stage heating problems (such as ice below 0 °C turning to steam) into separate Q = mcΔθ and Q = mL steps before summing.",
      "Distinguish between boiling (occurs throughout the liquid at a fixed boiling point with bubble formation) and evaporation (occurs only at the surface at any temperature).",
    ],
    quickCheck: [
      {
        question: "How much energy is needed to heat 1.5 kg of water from 25 °C to 85 °C? (c = 4,200 J kg⁻¹ K⁻¹)",
        answer:
          "Δθ = 85 − 25 = 60 K. Q = mcΔθ = 1.5 × 4,200 × 60 = 378,000 J (378 kJ).",
      },
      {
        question: "Why does the temperature of melting ice stay at 0 °C even while it continuously absorbs heat from a warm room?",
        answer:
          "All absorbed thermal energy goes into breaking intermolecular bonds (increasing molecular potential energy) to convert solid ice into liquid water rather than increasing average molecular kinetic energy.",
      },
      {
        question: "A fixed mass of air occupies 600 cm³ at 100 kPa. What volume does it occupy at 250 kPa if temperature stays constant?",
        answer:
          "By Boyle's law, P₁V₁ = P₂V₂ → 100 × 600 = 250 × V₂ → V₂ = 60,000 / 250 = 240 cm³.",
      },
      {
        question: "Explain in terms of molecular motion why gas pressure inside a rigid steel cylinder rises when the cylinder is heated.",
        answer:
          "Heating raises the average kinetic energy and speed of the gas molecules. They therefore collide with the fixed inner walls more frequently and with a greater change of momentum per impact, increasing average force per unit area (pressure).",
      },
    ],
  },
  {
    titles: ["Waves, Optics, Electricity, Magnetism & Radioactivity"],
    keywords: [
      "snell's law",
      "ohm's law",
      "series parallel circuits",
      "step-up transformer",
      "radioactive half-life",
      "wave equation",
    ],
    overview:
      "Waves, geometric optics, electrical circuits, electromagnetism, and nuclear physics unify everyday communication, vision, power distribution, and medical technology. The universal wave equation v = fλ connects sound, water, and electromagnetic waves, while Snell's law and thin-lens optics govern refraction and image formation. Direct-current circuit laws, electromagnetic transformers powering Cameroon's national grid, and radioactive half-life decay complete the core GCE foundation.",
    keyDefinitions: [
      {
        term: "Wavelength (λ)",
        definition:
          "The shortest distance between two consecutive points on a wave that are in phase, such as two adjacent crests or two adjacent compressions, measured in metres (m).",
      },
      {
        term: "Refractive Index (n)",
        definition:
          "The ratio of the speed of light in vacuum (c) to its speed in a transparent medium (v), equivalently n = sin i / sin r for light passing from air into the medium.",
      },
      {
        term: "Ohm's Law",
        definition:
          "The current flowing through a metallic conductor is directly proportional to the potential difference across its ends, provided temperature and physical conditions remain constant (V = IR).",
      },
      {
        term: "Electromotive Force (e.m.f.)",
        definition:
          "The electrical energy converted from chemical or other non-electrical forms per unit charge driven around a complete circuit, measured in volts (1 V = 1 J C⁻¹).",
      },
      {
        term: "Step-Up Transformer",
        definition:
          "An electromagnetic device with more turns on the secondary coil than on the primary coil (N_s > N_p) that increases alternating voltage while proportionally decreasing current.",
      },
      {
        term: "Radioactive Half-Life (T_½)",
        definition:
          "The average time taken for half the unstable nuclei in a radioactive sample to decay, or for its activity (count rate) to fall to half its initial value.",
      },
    ],
    sections: [
      {
        heading: "1. Wave Properties, Wave Equation (v = fλ) & Electromagnetic Spectrum",
        content:
          "A progressive wave transfers energy from one place to another without transferring matter. In transverse waves (light, radio waves, ripples on water), particle oscillations are perpendicular to the direction of energy propagation; in longitudinal waves (sound waves, seismic P-waves), oscillations are parallel to energy travel, forming alternating compressions and rarefactions. Frequency f is the number of complete oscillations per second (f = 1 / T, in hertz), and every wave obeys the universal wave equation v = fλ.\n\nThe electromagnetic spectrum forms a continuous family of transverse waves travelling at c = 3.0 × 10⁸ m s⁻¹ in vacuum, ordered from longest wavelength (lowest frequency) to shortest wavelength (highest frequency): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays. All waves exhibit reflection, refraction (speed and wavelength change across a boundary while frequency remains constant), and diffraction (spreading through gaps comparable to λ).",
        bulletPoints: [
          "When a wave crosses into a denser or shallower medium, its frequency f never changes; its speed v and wavelength λ decrease proportionally.",
          "Sound requires a material medium and travels fastest in solids (~5,000 m s⁻¹ in steel), slower in liquids (~1,500 m s⁻¹ in water), and slowest in air (~330 m s⁻¹).",
          "Higher-frequency electromagnetic waves (UV, X-rays, gamma rays) carry greater photon energy and are ionising, requiring shielding.",
          "Echo distance calculations use total path 2d = vt because sound travels to the reflecting barrier and back.",
        ],
        workedExample:
          "A CRTV FM radio station broadcasts at a frequency of 94.0 MHz. Calculate the wavelength and period of the radio wave in air (c = 3.00 × 10⁸ m s⁻¹).\nStep 1: Convert frequency to hertz: f = 94.0 MHz = 94.0 × 10⁶ Hz = 9.40 × 10⁷ Hz.\nStep 2: Apply v = fλ → λ = c / f = (3.00 × 10⁸) / (9.40 × 10⁷) = 3.19 m.\nStep 3: Period T = 1 / f = 1 / (9.40 × 10⁷) = 1.06 × 10⁻⁸ s (10.6 ns).",
      },
      {
        heading: "2. Snell's Law, Total Internal Reflection & Thin Lenses",
        content:
          "When light crosses obliquely from one transparent medium into another of different optical density, it bends according to Snell's law: n₁ sin i = n₂ sin r, where angles i and r are always measured from the normal to the boundary. Passing from an optically denser medium (glass or water) toward a less dense medium (air) bends the ray away from the normal. When the angle of incidence exceeds the critical angle c (defined by sin c = 1 / n for glass–air), total internal reflection (TIR) occurs and 100% of the light reflects back into the denser medium—the operating mechanism of telecommunications optical fibres and medical endoscopes.\n\nConverging (convex) lenses bring parallel rays to a real principal focus F at focal length f, whereas diverging (concave) lenses spread parallel rays as if originating from a virtual focus. Object distance u, image distance v, and focal length f obey the thin-lens equation 1/f = 1/u + 1/v (using the real-is-positive sign convention where real distances are positive and virtual distances are negative), with linear magnification m = v / u = h_i / h_o. Converging lenses correct long-sightedness (hypermetropia), while diverging lenses correct short-sightedness (myopia).",
        bulletPoints: [
          "Angles of incidence and refraction are always measured between the ray and the normal, never from the glass surface.",
          "Two strict conditions are needed for total internal reflection: light must travel from a denser to a less dense medium, and i > c.",
          "A converging lens forms a real, inverted image when u > f, and a virtual, upright, magnified image (magnifying glass) when u < f.",
          "Optical power of a lens is P = 1 / f (in dioptres, D), where focal length f must be expressed in metres.",
        ],
        workedExample:
          "(a) A ray of light enters glass (n = 1.50) from air at an angle of incidence of 40°. Find the angle of refraction and the critical angle of the glass. (b) An object stands 30 cm from a converging lens of focal length 10 cm. Locate the image and find its magnification.\nStep 1: Snell's law: sin r = sin 40° / 1.50 = 0.6428 / 1.50 = 0.4285 → r = 25.4°.\nStep 2: Critical angle: sin c = 1 / 1.50 = 0.6667 → c = 41.8°.\nStep 3: Lens formula: 1/v = 1/f − 1/u = 1/10 − 1/30 = (3 − 1) / 30 = 2/30 = 1/15 → v = +15 cm (real, inverted image 15 cm on the far side).\nStep 4: Linear magnification m = v / u = 15 / 30 = 0.50 (diminished to half height).",
      },
      {
        heading: "3. Ohm's Law, Series & Parallel Circuits & Electrical Power",
        content:
          "Electric current is the rate of flow of electric charge, I = Q / t (in amperes, A), while potential difference is work done per unit charge between two points, V = W / Q (in volts, V). Resistance R = V / I (in ohms, Ω) opposes current flow and for a uniform wire depends on length l, cross-sectional area A, and resistivity ρ via R = ρl / A. Metallic resistors at constant temperature obey Ohm's law (linear I–V graph through the origin), whereas a filament lamp's resistance increases as it heats up and a semiconductor diode conducts significantly in only one direction.\n\nIn a series circuit, the same current flows through every component, total potential difference splits across components (V = V₁ + V₂), and total resistance sums directly (R_T = R₁ + R₂ + ...). In a parallel circuit, every branch receives the same full supply voltage, total current divides among branches (I = I₁ + I₂), and combined resistance obeys 1/R_T = 1/R₁ + 1/R₂ + ..., which is always smaller than the smallest branch resistor. Electrical power dissipated is P = IV = I²R = V² / R, and domestic electricity meters measure energy in kilowatt-hours (1 kWh = 3.6 MJ).",
        bulletPoints: [
          "Ammeters have very low resistance and are always connected in series; voltmeters have very high resistance and are connected in parallel.",
          "Domestic lighting and sockets are wired in parallel so each appliance gets full 220–240 V mains voltage and operates independently.",
          "When a cell has internal resistance r, terminal potential difference drops under load: V = E − Ir.",
          "Fuses and circuit breakers are placed in the live wire so excessive fault current disconnects the supply before cables overheat.",
        ],
        workedExample:
          "A 6.0 Ω resistor and a 3.0 Ω resistor are wired in parallel, and the pair is connected in series with a 4.0 Ω resistor across a 12 V battery of negligible internal resistance. Find total resistance, total current, and power dissipated in the 4.0 Ω resistor.\nStep 1: Parallel combination: 1 / R_p = 1/6 + 1/3 = 3/6 = 1/2 → R_p = 2.0 Ω.\nStep 2: Total circuit resistance: R_T = R_p + 4.0 = 2.0 + 4.0 = 6.0 Ω.\nStep 3: Total current from battery: I = V / R_T = 12 / 6.0 = 2.0 A.\nStep 4: Power dissipated in the 4.0 Ω resistor: P = I²R = (2.0)² × 4.0 = 16 W.",
      },
      {
        heading: "4. Electromagnetism, Transformers & Nuclear Radioactivity",
        content:
          "A current-carrying conductor placed perpendicular to a magnetic field experiences a motor force F = BIL whose direction is given by Fleming's left-hand rule. Conversely, changing magnetic flux linked with a coil induces an e.m.f. (electromagnetic induction). A transformer uses alternating current in a primary coil wound on a laminated soft-iron core to create a continuously changing magnetic flux that induces an alternating voltage in a secondary coil: V_p / V_s = N_p / N_s. For an ideal (100% efficient) transformer, V_p I_p = V_s I_s. High-voltage transmission lines carrying power from hydroelectric stations such as Song Loulou and Memve'ele step voltage up sharply to cut line current I, drastically reducing resistive heating loss P_loss = I²R.\n\nUnstable atomic nuclei spontaneously emit ionising radiation to attain greater stability. Alpha (α) particles are helium nuclei (⁴₂He), beta-minus (β⁻) particles are fast electrons emitted when a neutron converts to a proton, and gamma (γ) rays are high-frequency electromagnetic waves. Radioactive decay is random and spontaneous—unaffected by temperature, pressure, or chemical bonding—and follows a constant half-life T_½ so after n half-lives the remaining nuclei or activity equals N = N₀(½)ⁿ.",
        bulletPoints: [
          "Transformers operate exclusively on alternating current (a.c.); steady direct current produces no changing magnetic flux and induces zero secondary voltage.",
          "Transformer cores are built from insulated soft-iron laminations to minimise energy lost to eddy currents while allowing easy magnetisation.",
          "Alpha decay lowers nucleon number by 4 and proton number by 2; beta-minus decay leaves nucleon number unchanged and raises proton number by 1.",
          "Always subtract background radiation count rate from measured Geiger–Müller readings before computing radioactive half-life.",
        ],
        workedExample:
          "(a) An ideal transformer steps 240 V a.c. down to 12 V with 2,000 turns on its primary coil. Find the secondary turns and primary current when the secondary supplies 4.0 A. (b) A radioisotope has initial corrected activity 800 Bq and half-life 6.0 hours. Find its activity after 24 hours.\nStep 1: Secondary turns: N_s = N_p × (V_s / V_p) = 2,000 × (12 / 240) = 100 turns.\nStep 2: Ideal power balance V_p I_p = V_s I_s → I_p = (12 × 4.0) / 240 = 0.20 A.\nStep 3: Number of half-lives in 24 hours: n = 24 / 6.0 = 4.\nStep 4: Remaining activity A = A₀ × (½)ⁿ = 800 × (½)⁴ = 800 / 16 = 50 Bq.",
      },
    ],
    comparisonTable: {
      title: "Properties of Alpha (α), Beta (β⁻) and Gamma (γ) Radiation",
      headers: ["Property", "Alpha (α)", "Beta (β⁻)", "Gamma (γ)"],
      rows: [
        ["Nature", "Helium nucleus (2p + 2n)", "High-speed electron", "Electromagnetic wave"],
        ["Relative charge", "+2e", "−1e", "0 (uncharged)"],
        ["Ionising power", "Very strong", "Moderate", "Weak"],
        ["Penetrating power", "Stopped by paper or ~5 cm air", "Stopped by ~3 mm aluminium", "Reduced by thick lead or concrete"],
        ["Deflection in E/B fields", "Small (heavy mass), towards − plate", "Large (tiny mass), towards + plate", "No deflection"],
      ],
    },
    diagram: {
      type: "preset",
      preset: "series_parallel_circuit",
      title: "Series & Parallel",
      caption:
        "Series circuits carry one uniform current with divided voltages; parallel circuits apply full voltage across each branch with divided currents.",
    },
    examTips: [
      "Remember that refractive index n = sin i / sin r only holds when i is the angle in air (or vacuum) and r is the angle in the denser medium.",
      "For two resistors in parallel, use the quick product-over-sum check R_p = (R₁R₂) / (R₁ + R₂), and confirm the answer is smaller than either resistor.",
      "In nuclear equations, both total nucleon number (top) and total proton/charge number (bottom) must balance identically on both sides.",
      "When asked why high voltages are used for national grid transmission, always quote P_loss = I²R: raising V reduces I for the same transmitted power, slashing heat loss by the square of the current reduction.",
    ],
    quickCheck: [
      {
        question: "A water wave has frequency 5.0 Hz and wavelength 0.40 m. Calculate its speed.",
        answer: "Using v = fλ: v = 5.0 × 0.40 = 2.0 m s⁻¹.",
      },
      {
        question: "Two 12 Ω resistors are connected in parallel across a 6.0 V cell. Find the total current drawn from the cell.",
        answer:
          "Combined resistance R_p = (12 × 12) / (12 + 12) = 6.0 Ω. Total current I = V / R_p = 6.0 / 6.0 = 1.0 A.",
      },
      {
        question: "Why is soft iron used for a transformer core instead of hard steel?",
        answer:
          "Soft iron is easily magnetised and demagnetised as alternating current reverses 50 times per second, minimising hysteresis energy losses.",
      },
      {
        question: "A sample of iodine-131 decays from 640 counts per minute to 80 counts per minute in 24 days (background negligible). Determine its half-life.",
        answer:
          "Fraction remaining = 80 / 640 = 1/8 = (½)³, so 3 half-lives elapsed in 24 days. Half-life T_½ = 24 / 3 = 8.0 days.",
      },
    ],
  },
  {
    titles: ["Simple Harmonic Motion, Waves & Gravitational/Electric Fields"],
    keywords: [
      "simple harmonic motion",
      "young double slit",
      "newton gravitation",
      "coulomb's law",
      "capacitor charging",
      "faraday's law",
    ],
    overview:
      "Advanced-level mechanics, wave optics, and field theory form the mathematical backbone of Cameroon GCE A-Level Physics. Simple harmonic motion models oscillatory systems from pendulums to atomic vibrations, while coherent wave superposition produces precision interference and diffraction patterns. Inverse-square gravitational and electrostatic fields, exponential RC capacitor behaviour, and Faraday–Lenz electromagnetic induction reveal deep structural symmetries across physical laws.",
    keyDefinitions: [
      {
        term: "Simple Harmonic Motion (SHM)",
        definition:
          "Oscillatory motion in which the acceleration of a body is directly proportional to its displacement from a fixed equilibrium point and always directed toward that equilibrium point (a = −ω²x).",
      },
      {
        term: "Coherent Sources",
        definition:
          "Wave sources that emit waves of the same frequency (and wavelength) while maintaining a constant phase difference between them.",
      },
      {
        term: "Gravitational Field Strength (g)",
        definition:
          "The gravitational force experienced per unit mass placed at a point in a gravitational field (g = F / m = GM / r²), measured in N kg⁻¹ or m s⁻².",
      },
      {
        term: "Electric Potential (V)",
        definition:
          "The work done per unit positive test charge in bringing a small charge from infinity to that point in an electric field (V = Q / (4πε₀r)), measured in J C⁻¹ (volts).",
      },
      {
        term: "Capacitance (C)",
        definition:
          "The charge stored per unit potential difference across the plates of a capacitor (C = Q / V), measured in farads (1 F = 1 C V⁻¹).",
      },
      {
        term: "Faraday's Law of Electromagnetic Induction",
        definition:
          "The magnitude of the induced electromotive force in a circuit is directly proportional to the rate of change of magnetic flux linkage through the circuit (E = −d(NΦ) / dt).",
      },
    ],
    sections: [
      {
        heading: "1. Simple Harmonic Motion: Equations, Phase & Energy",
        content:
          "The defining differential equation of simple harmonic motion is a = d²x / dt² = −ω²x, where ω = 2πf = 2π / T is the angular frequency in rad s⁻¹. Starting from equilibrium at t = 0, displacement varies sinusoidally as x = x₀ sin(ωt), velocity leads displacement by π / 2 rad as v = ωx₀ cos(ωt) = ±ω√(x₀² − x²), and acceleration is strictly in antiphase (π rad out of phase) with displacement. Classic realisations include the simple pendulum for small angles (T = 2π√(l / g)) and a mass suspended on a Hookean spring (T = 2π√(m / k)), both of which are isochronous (period independent of amplitude).\n\nFor an undamped harmonic oscillator, mechanical energy continuously transforms between kinetic energy E_k = ½mω²(x₀² − x²) and potential energy E_p = ½mω²x², while their sum remains constant at E_total = ½mω²x₀². Real systems experience damping forces that gradually reduce amplitude; when an external periodic driving force matches the system's natural frequency, resonance occurs and amplitude peaks sharply.",
        bulletPoints: [
          "Speed reaches its maximum v_max = ωx₀ at equilibrium (x = 0) where acceleration is zero; acceleration peaks at a_max = ω²x₀ at the turning points (x = ±x₀) where velocity is zero.",
          "Both kinetic energy and potential energy oscillate at twice the frequency (2f) of the displacement.",
          "The graph of acceleration a against displacement x is a straight line through the origin with negative gradient equal to −ω².",
          "Critical damping returns a displaced system (such as a car suspension or analogue meter pointer) to equilibrium in the shortest time without overshooting.",
        ],
        workedExample:
          "A 0.25 kg mass oscillates on a light vertical spring in SHM with amplitude 0.080 m and frequency 2.5 Hz. Calculate (a) angular frequency ω, (b) maximum speed, (c) maximum acceleration, and (d) total mechanical energy.\nStep 1: ω = 2πf = 2 × 3.142 × 2.5 = 15.7 rad s⁻¹.\nStep 2: Maximum speed v_max = ωx₀ = 15.71 × 0.080 = 1.26 m s⁻¹.\nStep 3: Maximum acceleration a_max = ω²x₀ = (15.71)² × 0.080 = 246.7 × 0.080 = 19.7 m s⁻².\nStep 4: Total energy E_total = ½mω²x₀² = 0.5 × 0.25 × 246.7 × (0.080)² = 0.197 J (0.20 J).",
      },
      {
        heading: "2. Superposition, Young's Double-Slit Interference & Diffraction Gratings",
        content:
          "The Principle of Superposition states that when two or more waves meet at a point, the resultant displacement equals the vector sum of the individual displacements. Two identical progressive waves travelling in opposite directions form a stationary (standing) wave featuring fixed nodes (zero amplitude, separated by λ / 2) and antinodes (maximum amplitude); unlike progressive waves, stationary waves store energy locally rather than propagating it.\n\nWhen coherent monochromatic light passes through two narrow slits separated by distance a onto a screen at distance D (D ≫ a), constructive interference occurs where path difference equals nλ (phase difference 2nπ) and destructive interference occurs where path difference equals (n + ½)λ. Equally spaced fringes appear with fringe separation w = λD / a. Replacing two slits with a diffraction grating containing thousands of closely spaced lines of spacing d produces far sharper, brighter principal maxima satisfying d sin θ = nλ, allowing high-precision spectroscopic measurement of wavelengths.",
        bulletPoints: [
          "All particles between two adjacent nodes in a stationary wave oscillate in phase; particles on opposite sides of a node are π rad (180°) out of phase.",
          "In Young's double-slit experiment, reducing slit separation a or using longer-wavelength red light widens the fringe spacing w = λD / a.",
          "For a grating rated at N lines per metre, slit spacing is d = 1 / N; the highest possible order n_max is the largest integer satisfying n ≤ d / λ (since sin θ ≤ 1).",
          "White light passed through a diffraction grating yields a white central zero-order maximum flanked by spectra with violet diffracted least and red diffracted most.",
        ],
        workedExample:
          "Monochromatic sodium light of wavelength 589 nm strikes a diffraction grating having 500 lines per millimetre at normal incidence. Calculate (a) the grating spacing d, (b) the angle of the second-order maximum, and (c) the highest order observable.\nStep 1: Convert line density: 500 lines mm⁻¹ = 5.00 × 10⁵ lines m⁻¹ → d = 1 / (5.00 × 10⁵) = 2.00 × 10⁻⁶ m.\nStep 2: Second-order maximum (n = 2): sin θ₂ = nλ / d = (2 × 5.89 × 10⁻⁷) / (2.00 × 10⁻⁶) = 0.589.\nStep 3: θ₂ = sin⁻¹(0.589) = 36.1°.\nStep 4: Highest order: n_max ≤ d / λ = (2.00 × 10⁻⁶) / (5.89 × 10⁻⁷) = 3.40 → highest observable order is n = 3.",
      },
      {
        heading: "3. Gravitational & Electric Fields: Newton's Law, Coulomb's Law & Capacitors",
        content:
          "Newton's law of universal gravitation gives the attractive force between point masses as F = GMm / r², leading to radial field strength g = GM / r² and negative gravitational potential φ = −GM / r (zero at infinity). For a satellite in circular orbit of radius r, gravity supplies the centripetal force (GMm / r² = mω²r), giving Kepler's third law T² = (4π² / GM)r³; a geostationary satellite orbits directly above the equator with a 24-hour period. Coulomb's law mirrors gravity in inverse-square form, F = Q₁Q₂ / (4πε₀r²), with radial electric field E = Q / (4πε₀r²) and potential V = Q / (4πε₀r), except electrostatic forces can be either repulsive or attractive. Between parallel charged plates separated by d at potential difference V, the electric field is uniform: E = V / d.\n\nA parallel-plate capacitor stores separated charge Q = CV with capacitance C = ε₀ε_r A / d and electrostatic energy equal to the triangular area under its V–Q graph: E = ½QV = ½CV² = Q² / (2C). When a charged capacitor discharges through a resistor R, charge, voltage, and current all decay exponentially according to X = X₀ e^(−t / RC), where the time constant τ = RC is the time for the quantity to fall to 1 / e (36.8%) of its initial value.",
        bulletPoints: [
          "Equipotential surfaces are always perpendicular to field lines; field strength equals the negative potential gradient (g = −dφ / dr and E = −dV / dr).",
          "Capacitors in parallel add directly (C_T = C₁ + C₂), whereas capacitors in series combine reciprocally (1/C_T = 1/C₁ + 1/C₂)—opposite to resistors.",
          "Half of the work done by a battery (QV) when charging a capacitor through a resistor is dissipated as heat in the resistor; only ½QV is stored in the electric field.",
          "Inserting a dielectric material of relative permittivity ε_r between capacitor plates multiplies capacitance by ε_r.",
        ],
        workedExample:
          "A 470 μF capacitor charged to 12 V is discharged through a 20 kΩ resistor. Calculate (a) initial charge stored, (b) initial energy stored, (c) time constant τ, and (d) potential difference across the capacitor after 9.4 s.\nStep 1: Initial charge Q₀ = CV₀ = 4.70 × 10⁻⁴ × 12 = 5.64 × 10⁻³ C (5.64 mC).\nStep 2: Initial energy E₀ = ½CV₀² = 0.5 × 4.70 × 10⁻⁴ × 12² = 0.0338 J (33.8 mJ).\nStep 3: Time constant τ = RC = (2.0 × 10⁴) × (4.70 × 10⁻⁴) = 9.4 s.\nStep 4: At t = 9.4 s = τ: V = V₀ e^(−t / τ) = 12 × e⁻¹ = 12 × 0.3679 = 4.41 V.",
      },
      {
        heading: "4. Magnetic Fields & Electromagnetic Induction (Faraday & Lenz)",
        content:
          "Magnetic flux density B (in tesla, T) quantifies magnetic field strength via the force on a current-carrying wire, F = BIL sin θ. A free charge q moving at velocity v perpendicular to a uniform magnetic field experiences a perpendicular Lorentz force F = Bqv that performs no work (speed stays constant) and steers the particle into a circular path of radius r = mv / (Bq)—the operating principle of mass spectrometers and cyclotrons.\n\nMagnetic flux passing through area A at angle θ to the normal is Φ = BA cos θ (in webers, Wb), and for an N-turn coil flux linkage is NΦ = NBA cos θ. Faraday's law quantifies induced e.m.f. as E = −d(NΦ) / dt, while Lenz's law supplies the negative sign: the direction of any induced e.m.f. or current always opposes the change in magnetic flux that produces it, directly upholding conservation of energy. For a straight rod of length l cutting perpendicularly across field B at speed v, motional e.m.f. is E = Blv; for a coil rotating steadily at angular speed ω in an a.c. generator, sinusoidal e.m.f. is E = NBAω sin(ωt).",
        bulletPoints: [
          "Magnetic force F = Bqv always acts perpendicular to velocity v, so a uniform magnetic field changes a charge's direction without altering its kinetic energy.",
          "In a velocity selector with crossed uniform electric and magnetic fields, undeflected particles satisfy qE = Bqv, giving v = E / B.",
          "Lenz's law explains electromagnetic braking: eddy currents induced in a moving metal disc create opposing magnetic forces that dissipate kinetic energy as heat.",
          "Root-mean-square (r.m.s.) alternating voltage and current relate to peak values by V_rms = V₀ / √2 and I_rms = I₀ / √2, giving mean power P_mean = I_rms V_rms.",
        ],
        workedExample:
          "A square coil of 200 turns and side length 0.10 m sits perpendicular to a uniform 0.40 T magnetic field. The field is reduced uniformly to zero in 0.050 s. Calculate the initial flux linkage and the magnitude of the induced e.m.f.\nStep 1: Area of square coil A = 0.10 × 0.10 = 0.010 m².\nStep 2: Initial magnetic flux linkage NΦ = NBA cos 0° = 200 × 0.40 × 0.010 = 0.80 Wb.\nStep 3: Change in flux linkage Δ(NΦ) = 0 − 0.80 = −0.80 Wb.\nStep 4: By Faraday's law, |E| = |Δ(NΦ) / Δt| = 0.80 / 0.050 = 16 V.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Gravitational Fields and Electric Fields",
      headers: ["Property", "Gravitational Field", "Electric Field"],
      rows: [
        ["Source of field", "Mass (always positive)", "Electric charge (positive or negative)"],
        ["Force law (point sources)", "F = GMm / r² (always attractive)", "F = Q₁Q₂ / (4πε₀r²) (attractive or repulsive)"],
        ["Field strength", "g = F / m = GM / r² (N kg⁻¹)", "E = F / q = Q / (4πε₀r²) (N C⁻¹ or V m⁻¹)"],
        ["Potential at distance r", "φ = −GM / r (always negative)", "V = Q / (4πε₀r) (+ for +Q, − for −Q)"],
        ["Shielding possible?", "No — acts through all matter", "Yes — hollow conducting Faraday cage shields interior"],
      ],
    },
    diagram: {
      type: "graph",
      title: "SHM: x(t) and v(t)",
      caption:
        "Displacement x(t) (solid) and velocity v(t) (dashed) over one period T = 4 s centred on equilibrium (level 5); velocity leads displacement by π/2 rad.",
      xLabel: "Time t (s)",
      yLabel: "Level (eq = 5)",
      xMax: 4,
      yMax: 10,
      curves: [
        {
          label: "Displacement x(t)",
          points: [
            [0, 5],
            [0.5, 7.83],
            [1, 9],
            [1.5, 7.83],
            [2, 5],
            [2.5, 2.17],
            [3, 1],
            [3.5, 2.17],
            [4, 5],
          ],
          dashed: false,
        },
        {
          label: "Velocity v(t)",
          points: [
            [0, 9],
            [0.5, 7.83],
            [1, 5],
            [1.5, 2.17],
            [2, 1],
            [2.5, 2.17],
            [3, 5],
            [3.5, 7.83],
            [4, 9],
          ],
          dashed: true,
        },
      ],
      markers: [
        { x: 1, y: 9, label: "x max, v = 0" },
        { x: 2, y: 5, label: "Equilibrium" },
        { x: 3, y: 1, label: "x min, v = 0" },
      ],
    },
    examTips: [
      "Always include the minus sign in the defining SHM equation a = −ω²x and state explicitly that acceleration is directed towards the equilibrium position.",
      "In orbital mechanics, measure radius r from the centre of the planet (r = R_planet + altitude h), never from the surface alone.",
      "Keep capacitance in farads (μF × 10⁻⁶) and resistance in ohms (kΩ × 10³) when evaluating time constants τ = RC in seconds.",
      "When invoking Lenz's law in essay answers, link the opposing force directly to conservation of energy: external mechanical work must be done against the opposing magnetic force to produce electrical energy.",
    ],
    quickCheck: [
      {
        question: "Calculate the length of a simple pendulum that has a period of exactly 2.0 s where g = 9.81 m s⁻².",
        answer:
          "From T = 2π√(l / g), l = gT² / (4π²) = (9.81 × 4.0) / (4 × 9.870) = 0.994 m.",
      },
      {
        question: "In Young's double-slit experiment, slit separation is 0.40 mm, screen distance is 1.5 m, and wavelength is 600 nm. Calculate the fringe spacing.",
        answer:
          "w = λD / a = (6.00 × 10⁻⁷ × 1.5) / (4.0 × 10⁻⁴) = 2.25 × 10⁻³ m = 2.25 mm.",
      },
      {
        question: "Two point charges of +3.0 μC and −4.0 μC sit 0.30 m apart in vacuum (1 / (4πε₀) = 8.99 × 10⁹ N m² C⁻²). Find the magnitude and nature of the force between them.",
        answer:
          "F = (8.99 × 10⁹ × 3.0 × 10⁻⁶ × 4.0 × 10⁻⁶) / (0.30)² = 0.1079 / 0.09 = 1.20 N, attractive (opposite charges).",
      },
      {
        question: "An aircraft of wingspan 35 m flies horizontally at 200 m s⁻¹ through a vertical component of Earth's magnetic field of 5.0 × 10⁻⁵ T. Calculate the e.m.f. induced between its wingtips.",
        answer:
          "Using E = Blv: E = (5.0 × 10⁻⁵) × 35 × 200 = 0.35 V.",
      },
    ],
  },
  {
    titles: ["Thermodynamics, Quantum Photoelectric Effect & Nuclear Physics"],
    keywords: [
      "ideal gas equation",
      "photoelectric effect",
      "de broglie wavelength",
      "nuclear binding energy",
      "nuclear fission fusion",
      "first law thermodynamics",
    ],
    overview:
      "Modern physics and macroscopic thermodynamics connect the statistical behaviour of gas molecules to the quantum nature of light, matter waves, and subatomic nuclear energy. The ideal gas equation and First Law of Thermodynamics govern heat engines and thermal processes, while Einstein's photoelectric equation and de Broglie's wavelength reveal wave–particle duality. At the nuclear scale, mass–energy equivalence ΔE = Δmc² explains the enormous binding energies harnessed in nuclear fission reactors and stellar fusion.",
    keyDefinitions: [
      {
        term: "Ideal Gas",
        definition:
          "A theoretical gas that obeys PV = nRT exactly at all temperatures and pressures, composed of point-like molecules with negligible intermolecular forces except during elastic collisions.",
      },
      {
        term: "First Law of Thermodynamics",
        definition:
          "The increase in internal energy of a system equals the thermal energy supplied to the system plus the mechanical work done on the system (ΔU = Q + W, or Q = ΔU + W_by).",
      },
      {
        term: "Work Function (Φ)",
        definition:
          "The minimum energy required to liberate an electron from the surface of a specific metal with zero kinetic energy, measured in joules or electron-volts (eV).",
      },
      {
        term: "Threshold Frequency (f₀)",
        definition:
          "The minimum frequency of incident electromagnetic radiation capable of releasing photoelectrons from a given metal surface (f₀ = Φ / h).",
      },
      {
        term: "de Broglie Wavelength (λ)",
        definition:
          "The wavelength associated with any moving particle of momentum p = mv, given by λ = h / p = h / (mv), demonstrating the wave nature of matter.",
      },
      {
        term: "Nuclear Binding Energy",
        definition:
          "The minimum energy required to completely separate a nucleus into its constituent free protons and neutrons, equal to Δmc² where Δm is the mass defect.",
      },
    ],
    sections: [
      {
        heading: "1. Ideal Gas Equation, Kinetic Theory & First Law of Thermodynamics",
        content:
          "Combining Boyle's, Charles's, and Avogadro's laws yields the ideal gas equation of state: PV = nRT = Nk_B T, where n is the number of moles, R = 8.31 J mol⁻¹ K⁻¹ is the molar gas constant, N is the number of molecules, and k_B = R / N_A = 1.38 × 10⁻²³ J K⁻¹ is the Boltzmann constant. From Newtonian mechanics of molecular impacts, kinetic theory derives P = ⅓ρ⟨c²⟩ = ⅓(Nm / V)⟨c²⟩, showing that the mean translational kinetic energy of an ideal gas molecule depends solely on absolute temperature: ½m⟨c²⟩ = (3/2)k_B T, and the root-mean-square speed is c_rms = √(3k_B T / m) = √(3RT / M).\n\nThe First Law of Thermodynamics expresses energy conservation for thermal systems: ΔU = Q − W_by (equivalently ΔU = Q + W_on), where work done by an expanding gas at constant pressure is W_by = PΔV (area under a P–V curve). Four standard thermodynamic paths appear frequently: isothermal (T constant, ΔU = 0 so Q = W_by), adiabatic (no heat exchange Q = 0 so ΔU = −W_by), isobaric (constant pressure, W_by = PΔV), and isochoric (constant volume, W_by = 0 so ΔU = Q).",
        bulletPoints: [
          "For an ideal monatomic gas, intermolecular potential energy is zero, so internal energy U = (3/2)nRT depends exclusively on Kelvin temperature T.",
          "In a closed P–V indicator cycle (such as a heat engine), net work output per cycle equals the enclosed loop area.",
          "Real gases approach ideal behaviour at low pressures and high temperatures where molecular volume and intermolecular attractions become negligible.",
          "Carefully apply sign conventions: heat absorbed Q > 0, gas expansion work done by gas W_by > 0 (meaning work done on gas W_on = −PΔV < 0).",
        ],
        workedExample:
          "2.0 mol of an ideal monatomic gas at 300 K expands isobarically at 1.0 × 10⁵ Pa from 0.050 m³ to 0.080 m³ while absorbing 7,500 J of thermal energy. Calculate the work done by the gas and the change in its internal energy.\nStep 1: Volume change ΔV = 0.080 − 0.050 = +0.030 m³.\nStep 2: Work done by the gas during expansion: W_by = PΔV = (1.0 × 10⁵) × 0.030 = +3,000 J.\nStep 3: Apply the First Law of Thermodynamics: ΔU = Q − W_by.\nStep 4: ΔU = 7,500 − 3,000 = +4,500 J (internal energy and temperature increase).",
      },
      {
        heading: "2. The Photoelectric Effect & Einstein's Photoelectric Equation",
        content:
          "When electromagnetic radiation of sufficiently high frequency strikes a clean metal surface in vacuum, electrons (photoelectrons) are ejected instantaneously. Classical wave theory could not explain why no emission occurs below a sharp threshold frequency f₀ regardless of how intense the light is, nor why maximum photoelectron kinetic energy depends only on frequency and never on intensity. In 1905 Einstein proposed that light energy arrives in discrete packets (photons) of energy E = hf = hc / λ, where h = 6.63 × 10⁻³⁴ J s is Planck's constant.\n\nIn a one-to-one interaction, a single surface electron absorbs one complete photon. Part of the photon's energy overcomes the metal's work function Φ, and the remainder becomes the electron's maximum kinetic energy: hf = Φ + K_max = Φ + ½mv_max². Applying a reverse stopping potential V_s halts the fastest electrons so K_max = eV_s. Plotting K_max against frequency f yields a straight line with gradient equal to Planck's constant h, horizontal intercept f₀ = Φ / h, and vertical intercept −Φ; increasing light intensity at fixed f > f₀ merely increases the rate of photon arrival and hence the photoelectric current.",
        bulletPoints: [
          "1 electron-volt (1 eV) equals 1.60 × 10⁻¹⁹ J; convert all energies to consistent units (J or eV) before subtracting Φ from hf.",
          "Emission is instantaneous for f > f₀ because a single photon delivers its full energy to one electron at once—no time is needed to accumulate energy.",
          "Electrons emitted from deeper below the surface lose extra energy in collisions before escaping, so photoelectrons emerge with a range of kinetic energies from 0 up to K_max.",
          "Lines of K_max versus f for different metals are strictly parallel because every metal shares the same universal gradient h.",
        ],
        workedExample:
          "Ultraviolet light of wavelength 250 nm illuminates a zinc plate whose work function is 4.30 eV (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C). Calculate (a) photon energy in eV, (b) maximum kinetic energy of photoelectrons, and (c) stopping potential V_s.\nStep 1: Photon energy in joules: E = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (2.50 × 10⁻⁷) = 7.956 × 10⁻¹⁹ J.\nStep 2: Convert photon energy to eV: E = (7.956 × 10⁻¹⁹) / (1.60 × 10⁻¹⁹) = 4.97 eV.\nStep 3: Maximum kinetic energy: K_max = E − Φ = 4.97 − 4.30 = 0.67 eV (= 1.07 × 10⁻¹⁹ J).\nStep 4: Stopping potential: V_s = K_max / e = 0.67 V.",
      },
      {
        heading: "3. Wave–Particle Duality, de Broglie Wavelength & Atomic Line Spectra",
        content:
          "Because light exhibits wave behaviour in interference and diffraction yet particle behaviour in the photoelectric effect, Louis de Broglie proposed in 1924 that matter particles also possess wave properties with wavelength λ = h / p = h / (mv). When a beam of electrons is accelerated from rest through potential difference V, kinetic energy ½mv² = eV gives momentum p = √(2meV) and de Broglie wavelength λ = h / √(2meV). Passing fast electrons through thin polycrystalline graphite produces concentric diffraction rings on a fluorescent screen—decisive experimental evidence for electron waves, exploited today in high-resolution electron microscopes.\n\nQuantum mechanics further restricts electrons bound inside atoms to discrete stationary energy levels. When an excited electron drops from a higher level E₂ to a lower level E₁, it emits a single photon of exact frequency given by hf = E₂ − E₁, generating a characteristic bright emission line spectrum unique to each chemical element. Conversely, passing continuous white light through a cool gas produces dark absorption lines at those exact same wavelengths as atoms absorb matching photons.",
        bulletPoints: [
          "Increasing the accelerating voltage V of an electron gun raises electron momentum, shrinks the de Broglie wavelength λ, and contracts the electron diffraction rings.",
          "Macroscopic objects like footballs have unimaginably tiny de Broglie wavelengths (~10⁻³⁴ m), making their diffraction completely unobservable.",
          "Atomic energy levels are quoted as negative energies with 0 eV representing an ionised free electron at rest; the lowest (most negative) level is the ground state.",
          "Every downward electron transition produces a specific spectral line; an atom with n discrete levels can emit up to n(n − 1) / 2 distinct wavelengths.",
        ],
        workedExample:
          "Electrons are accelerated from rest through a potential difference of 2,500 V (m_e = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C, h = 6.63 × 10⁻³⁴ J s). Calculate their final speed and de Broglie wavelength.\nStep 1: Kinetic energy gained: ½m_e v² = eV = (1.60 × 10⁻¹⁹) × 2,500 = 4.00 × 10⁻¹⁶ J.\nStep 2: Speed v = √(2eV / m_e) = √(8.00 × 10⁻¹⁶ / 9.11 × 10⁻³¹) = 2.96 × 10⁷ m s⁻¹.\nStep 3: Momentum p = m_e v = (9.11 × 10⁻³¹) × (2.963 × 10⁷) = 2.70 × 10⁻²³ kg m s⁻¹.\nStep 4: de Broglie wavelength λ = h / p = (6.63 × 10⁻³⁴) / (2.70 × 10⁻²³) = 2.46 × 10⁻¹¹ m (0.0246 nm).",
      },
      {
        heading: "4. Mass Defect, Binding Energy, Nuclear Fission & Nuclear Fusion",
        content:
          "Careful mass spectrometry reveals that the mass of any bound atomic nucleus is always slightly smaller than the sum of the masses of its individual free protons and neutrons. This difference is the mass defect, Δm = [Zm_p + (A − Z)m_n] − M_nucleus. By Einstein's mass–energy equivalence ΔE = Δmc², this missing mass corresponds to the nuclear binding energy released when the nucleons assemble into the nucleus (1 atomic mass unit u = 1.6605 × 10⁻²⁷ kg is equivalent to 931.5 MeV). Plotting binding energy per nucleon (BE / A) against nucleon number A shows a steep rise from hydrogen to a broad peak around iron-56 (⁵⁶Fe, ~8.8 MeV per nucleon), followed by a gentle decline toward uranium-238 (~7.6 MeV per nucleon).\n\nAny nuclear reaction that moves products higher up the binding-energy-per-nucleon curve releases net energy equal to (total binding energy of products − total binding energy of reactants), or Δmc² from the total mass lost. In nuclear fission, a heavy nucleus such as ²³⁵U absorbs a slow (thermal) neutron and splits into two medium-mass daughter nuclei plus 2 or 3 fast neutrons that sustain a controlled chain reaction inside a reactor using a moderator (water or graphite) and control rods (boron or cadmium). In nuclear fusion, light nuclei such as deuterium (²H) and tritium (³H) combine at extreme temperatures (~10⁸ K) to overcome electrostatic repulsion, releasing even greater energy per kilogram of fuel than fission.",
        bulletPoints: [
          "Higher binding energy per nucleon means a more tightly bound, more stable nucleus; ⁵⁶Fe sits near the stability maximum.",
          "Radioactive decay follows the exponential law N = N₀ e^(−λt) and activity A = λN, where decay constant λ and half-life satisfy λT_½ = ln 2 ≈ 0.693.",
          "Fission reactors require a moderator to slow fast fission neutrons to thermal speeds so ²³⁵U can capture them efficiently, plus boron control rods to absorb excess neutrons.",
          "Fusion requires plasma temperatures above 10⁸ K so positively charged light nuclei have enough kinetic energy to overcome Coulomb repulsion and enter the short-range strong nuclear force.",
        ],
        workedExample:
          "In a deuterium–tritium fusion reaction (²₁H + ³₁H → ⁴₂He + ¹₀n), the total mass decreases by 0.01888 u. Calculate the energy released per fusion event in joules and in MeV (1 u = 1.6605 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m s⁻¹, 1 MeV = 1.60 × 10⁻¹³ J).\nStep 1: Convert mass defect to kilograms: Δm = 0.01888 × 1.6605 × 10⁻²⁷ = 3.135 × 10⁻²⁹ kg.\nStep 2: Apply Einstein's equation: ΔE = Δmc² = 3.135 × 10⁻²⁹ × (3.00 × 10⁸)² = 2.82 × 10⁻¹² J.\nStep 3: Convert joules to MeV: ΔE = (2.822 × 10⁻¹²) / (1.60 × 10⁻¹³) = 17.6 MeV.\nStep 4: Quick cross-check using 1 u ≡ 931.5 MeV: 0.01888 × 931.5 = 17.6 MeV.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Nuclear Fission and Nuclear Fusion",
      headers: ["Feature", "Nuclear Fission", "Nuclear Fusion"],
      rows: [
        ["Process", "Heavy nucleus splits into two lighter nuclei", "Two light nuclei combine into a heavier nucleus"],
        ["Typical fuel", "Uranium-235 or Plutonium-239", "Deuterium (²H) and Tritium (³H)"],
        ["Triggering condition", "Capture of slow (thermal) neutron at room temp", "Extreme temperature (~10⁸ K) and high pressure"],
        ["Energy per kg of fuel", "Very high (~8 × 10¹³ J kg⁻¹)", "Even higher (~3 × 10¹⁴ J kg⁻¹)"],
        ["Radioactive waste", "Long-lived radioactive fission products", "Minimal; main product is stable helium-4"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Photoelectric KE vs f",
      caption:
        "Above each metal's threshold frequency f₀, maximum kinetic energy rises linearly with identical universal gradient h (Planck's constant).",
      xLabel: "Freq f (10¹⁴ Hz)",
      yLabel: "Max KE (eV)",
      xMax: 16,
      yMax: 4.5,
      curves: [
        {
          label: "Metal A (low Φ)",
          points: [
            [6, 0],
            [8, 0.83],
            [10, 1.66],
            [12, 2.48],
            [14, 3.31],
            [15.5, 3.93],
          ],
          dashed: false,
        },
        {
          label: "Metal B (high Φ)",
          points: [
            [10, 0],
            [12, 0.83],
            [14, 1.66],
            [16, 2.48],
          ],
          dashed: true,
        },
      ],
      markers: [
        { x: 6, y: 0, label: "f₀ (Metal A)" },
        { x: 10, y: 0, label: "f₀ (Metal B)" },
        { x: 12, y: 2.48, label: "Slope = h" },
      ],
    },
    examTips: [
      "Always keep at least five significant figures for nuclear masses in u until the final subtraction, because mass defects are tiny differences between two nearly equal numbers.",
      "On a photoelectric graph of stopping potential V_s against frequency f, the gradient is h / e (not h alone), and the y-intercept is −Φ / e.",
      "State the exact sign convention used in the First Law of Thermodynamics (ΔU = Q − W_by versus ΔU = Q + W_on) at the start of every thermodynamics calculation.",
      "Remember that doubling absolute temperature T doubles mean molecular kinetic energy (3/2)k_B T, but multiplies c_rms by only √2.",
    ],
    quickCheck: [
      {
        question: "Calculate the mean translational kinetic energy of an oxygen molecule at 27 °C (k_B = 1.38 × 10⁻²³ J K⁻¹).",
        answer:
          "T = 27 + 273 = 300 K. Mean kinetic energy = (3/2)k_B T = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J.",
      },
      {
        question: "Potassium has a work function of 2.30 eV. Find its threshold frequency f₀ (h = 6.63 × 10⁻³⁴ J s, e = 1.60 × 10⁻¹⁹ C).",
        answer:
          "Φ = 2.30 × 1.60 × 10⁻¹⁹ = 3.68 × 10⁻¹⁹ J. Threshold frequency f₀ = Φ / h = (3.68 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 5.55 × 10¹⁴ Hz.",
      },
      {
        question: "Why does increasing the intensity of monochromatic light above threshold frequency increase photoelectric current without raising stopping potential?",
        answer:
          "Higher intensity sends more photons per second, releasing more electrons per second (higher current), but each individual photon still carries the same energy hf, so K_max = hf − Φ and stopping potential V_s remain unchanged.",
      },
      {
        question: "A radioactive isotope has a decay constant λ = 1.5 × 10⁻⁴ s⁻¹. Calculate its half-life in minutes.",
        answer:
          "T_½ = ln 2 / λ = 0.6931 / (1.5 × 10⁻⁴) = 4,621 s = 4,621 / 60 = 77.0 minutes.",
      },
    ],
  },
];

