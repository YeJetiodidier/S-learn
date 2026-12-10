export default [
  {
    titles: ["Sets, Venn Diagrams, Logic & Quadratic Equations"],
    keywords: [
      "venn diagrams",
      "truth tables",
      "indices and surds",
      "quadratic formula",
      "completing the square",
      "set notation",
    ],
    overview:
      "Set theory, symbolic logic, indices, surds, and quadratic equations form the algebraic backbone of Cameroon GCE Ordinary Level Mathematics. Mastering set notation and Venn diagrams enables clear classification of data and solution of survey problems, while truth tables establish rigorous mathematical reasoning. Fluency with laws of indices, rationalising surds, factorisation, completing the square, and the quadratic formula equips candidates to manipulate algebraic expressions accurately and solve nonlinear equations across science and commerce.",
    keyDefinitions: [
      {
        term: "Universal Set (ξ)",
        definition:
          "The set containing all elements under consideration in a given context, from which all other sets in the problem are subsets.",
      },
      {
        term: "Complement of a Set (A')",
        definition:
          "The set of all elements in the universal set ξ that do not belong to set A, satisfying n(A) + n(A') = n(ξ).",
      },
      {
        term: "Tautology",
        definition:
          "A compound logical proposition whose truth value is always True (T) regardless of the truth values assigned to its component statements.",
      },
      {
        term: "Surd",
        definition:
          "An irrational root of a rational number, such as √2 or √5, that cannot be expressed as an exact terminating or recurring decimal.",
      },
      {
        term: "Discriminant (Δ)",
        definition:
          "The expression b² − 4ac in a quadratic equation ax² + bx + c = 0, which determines whether the roots are real and distinct (Δ > 0), real and equal (Δ = 0), or non-real (Δ < 0).",
      },
      {
        term: "Conjugate Surd",
        definition:
          "For a binomial surd a + b√c, the conjugate is a − b√c; multiplying a binomial surd by its conjugate eliminates the radical using the difference of two squares.",
      },
    ],
    sections: [
      {
        heading: "1. Set Theory, Set Notation & Venn Diagrams",
        content:
          "A set is a well-defined collection of distinct objects called elements or members, written inside curly braces such as A = {2, 4, 6, 8}. Set relationships include the union A ∪ B (elements in A, in B, or in both), the intersection A ∩ B (elements common to both A and B), and the subset relation A ⊆ B (every element of A also belongs to B). Two sets with no common elements are disjoint, meaning A ∩ B = ∅, where ∅ denotes the empty set.\n\nVenn diagrams represent the universal set ξ as a rectangle and subsets as overlapping circles inside it. For any two finite sets A and B, the inclusion–exclusion identity n(A ∪ B) = n(A) + n(B) − n(A ∩ B) prevents double-counting elements in the overlap. When solving survey problems involving three sets, always fill in the innermost triple intersection first, then the pairwise-only regions, then the single-set-only regions, and finally the region outside all circles.",
        bulletPoints: [
          "De Morgan's Laws for sets state that (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.",
          "The number of subsets of a set with n elements is 2ⁿ, and the number of proper subsets is 2ⁿ − 1.",
          "Region 'A only' is written as A ∩ B' and has cardinality n(A) − n(A ∩ B).",
          "Sum of cardinalities of all disjoint regions inside the Venn diagram must equal n(ξ).",
        ],
        workedExample:
          "Problem: Out of 60 GCE candidates in a Yaoundé college, 36 take Physics (P), 28 take Chemistry (C), and 8 take neither subject. Find how many take both subjects and how many take Physics only.\nStep 1: Let n(ξ) = 60, n(P) = 36, n(C) = 28, and n((P ∪ C)') = 8.\nStep 2: Find n(P ∪ C) = n(ξ) − 8 = 60 − 8 = 52.\nStep 3: Apply n(P ∪ C) = n(P) + n(C) − n(P ∩ C): 52 = 36 + 28 − n(P ∩ C).\nStep 4: Solve for the intersection: n(P ∩ C) = 64 − 52 = 12 candidates take both.\nStep 5: Physics only: n(P ∩ C') = 36 − 12 = 24 candidates.\nStep 6: Check totals: 24 (P only) + 12 (both) + 16 (C only) + 8 (neither) = 60.",
      },
      {
        heading: "2. Propositional Logic & Truth Tables",
        content:
          "Propositional logic studies declarative statements (propositions) that are unambiguously either True (T) or False (F). Simple propositions p and q are combined using five primary logical connectives: negation (¬p, 'not p'), conjunction (p ∧ q, 'p and q'), disjunction (p ∨ q, 'p or q'), conditional implication (p → q, 'if p then q'), and biconditional (p ↔ q, 'p if and only if q'). A conjunction p ∧ q is true only when both p and q are true, whereas a disjunction p ∨ q is false only when both p and q are false.\n\nA conditional statement p → q is false solely when the antecedent p is true and the consequent q is false; in all other cases it is true. Every implication p → q has three related statements: its converse (q → p), its inverse (¬p → ¬q), and its contrapositive (¬q → ¬p). Truth tables systematically test all 2ⁿ combinations of truth values for n variables, confirming logical equivalence (≡) whenever two columns produce identical truth values in every row.",
        bulletPoints: [
          "An implication p → q is logically equivalent to its contrapositive ¬q → ¬p and to ¬p ∨ q.",
          "The biconditional p ↔ q is true precisely when p and q share the same truth value.",
          "De Morgan's Laws in logic: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
          "A contradiction is a compound statement whose final truth-table column is False (F) in every row.",
        ],
        workedExample:
          "Problem: Construct a truth table to prove De Morgan's Law ¬(p ∧ q) ≡ ¬p ∨ ¬q.\nRow 1: p = T, q = T → p ∧ q = T → ¬(p ∧ q) = F; ¬p = F, ¬q = F → ¬p ∨ ¬q = F.\nRow 2: p = T, q = F → p ∧ q = F → ¬(p ∧ q) = T; ¬p = F, ¬q = T → ¬p ∨ ¬q = T.\nRow 3: p = F, q = T → p ∧ q = F → ¬(p ∧ q) = T; ¬p = T, ¬q = F → ¬p ∨ ¬q = T.\nRow 4: p = F, q = F → p ∧ q = F → ¬(p ∧ q) = T; ¬p = T, ¬q = T → ¬p ∨ ¬q = T.\nConclusion: Both ¬(p ∧ q) and ¬p ∨ ¬q yield the identical truth sequence (F, T, T, T), proving logical equivalence.",
      },
      {
        heading: "3. Laws of Indices & Simplification of Surds",
        content:
          "Indices (exponents) provide a compact notation for repeated multiplication and obey strict algebraic rules for a positive base a: aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, and (aᵐ)ⁿ = aᵐⁿ. Extending indices beyond positive integers defines the zero index a⁰ = 1 (for a ≠ 0), negative indices a⁻ⁿ = 1/aⁿ, and fractional indices a^(m/n) = (ⁿ√a)ᵐ. Evaluating the nth root before raising to the power m keeps intermediate numbers small and prevents arithmetic errors.\n\nSurds obey the multiplication law √(ab) = √a × √b and division law √(a/b) = √a / √b for non-negative real numbers. Simplifying a surd extracts the largest perfect-square factor (for instance, √72 = √(36 × 2) = 6√2). Only like surds with identical radicands can be added or subtracted. Rationalising the denominator removes surds from the bottom of a fraction by multiplying numerator and denominator either by the single surd √b or by the conjugate a ∓ b√c.",
        bulletPoints: [
          "To solve indicial equations such as 4ˣ = 8^(x−1), rewrite every base as a power of a common prime base (2²ˣ = 2³ˣ⁻³) and equate exponents.",
          "Never split a sum inside a square root: √(a + b) ≠ √a + √b.",
          "Multiplying (a + b√c)(a − b√c) always yields the rational value a² − b²c.",
          "Negative powers invert the base fraction: (a/b)⁻ⁿ = (b/a)ⁿ.",
        ],
        workedExample:
          "Problem A: Evaluate (27^(2/3) × 16^(−1/4)) ÷ 3².\nStep 1: 27^(2/3) = (³√27)² = 3² = 9.\nStep 2: 16^(−1/4) = 1 / (⁴√16) = 1/2.\nStep 3: Substitute: (9 × 1/2) ÷ 9 = (9/2) × (1/9) = 1/2.\nProblem B: Rationalise the denominator of (5 + √3) / (2 − √3).\nStep 1: Multiply top and bottom by the conjugate (2 + √3):\n[(5 + √3)(2 + √3)] / [(2 − √3)(2 + √3)].\nStep 2: Expand numerator: 10 + 5√3 + 2√3 + 3 = 13 + 7√3.\nStep 3: Expand denominator: 2² − (√3)² = 4 − 3 = 1.\nAnswer: 13 + 7√3.",
      },
      {
        heading: "4. Factorisation, Completing the Square & the Quadratic Formula",
        content:
          "A quadratic equation has the standard form ax² + bx + c = 0 where a, b, and c are constants with a ≠ 0. Whenever the quadratic expression splits neatly over the rationals, factorisation is the fastest method: find two integers whose product equals ac and whose sum equals b, split the middle term, factor by grouping, and apply the zero-product principle (if PQ = 0 then P = 0 or Q = 0).\n\nWhen a quadratic does not factorise easily over the integers, completing the square rewrites ax² + bx + c into the vertex form a(x + p)² + q, which immediately reveals both the turning point (−p, q) of the parabola and the exact solutions. Applying completing the square to the general equation yields the quadratic formula x = [−b ± √(b² − 4ac)] / (2a). The discriminant Δ = b² − 4ac classifies the nature of the roots without solving the entire equation.",
        bulletPoints: [
          "Always rearrange a quadratic equation so that one side equals 0 before reading off coefficients a, b, and c.",
          "Completing the square on x² + bx adds and subtracts (b/2)²: x² + bx = (x + b/2)² − (b/2)².",
          "If Δ = b² − 4ac is a positive perfect square, the quadratic factorises with rational roots.",
          "For any quadratic equation with roots α and β, the sum of roots is α + β = −b/a and the product is αβ = c/a.",
        ],
        workedExample:
          "Problem A: Solve 2x² − 7x + 3 = 0 by factorisation.\nStep 1: ac = 2 × 3 = 6; two numbers with product 6 and sum −7 are −6 and −1.\nStep 2: Split middle term: 2x² − 6x − x + 3 = 0 → 2x(x − 3) − 1(x − 3) = 0.\nStep 3: Factor: (2x − 1)(x − 3) = 0 → x = 1/2 or x = 3.\nProblem B: Solve 3x² + 5x − 4 = 0 correct to 2 decimal places using the quadratic formula.\nStep 1: Identify a = 3, b = 5, c = −4.\nStep 2: Discriminant Δ = 5² − 4(3)(−4) = 25 + 48 = 73.\nStep 3: x = (−5 ± √73) / (2 × 3) = (−5 ± 8.544) / 6.\nStep 4: x = 3.544 / 6 ≈ 0.59 or x = −13.544 / 6 ≈ −2.26.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Methods for Solving Quadratic Equations ax² + bx + c = 0",
      headers: ["Method", "Best Used When", "Output Form", "Key Limitation"],
      rows: [
        [
          "Factorisation",
          "Δ = b² − 4ac is a perfect square",
          "Exact rational roots",
          "Fails for irrational or non-real roots",
        ],
        [
          "Completing the Square",
          "Finding exact roots and parabola vertex",
          "Vertex form a(x + p)² + q and surd roots",
          "Fraction arithmetic grows heavy when a ≠ 1",
        ],
        [
          "Quadratic Formula",
          "Decimal or irrational roots required",
          "Exact surds or rounded decimals",
          "Sign errors occur easily when b or c is negative",
        ],
        [
          "Graphical Method",
          "Estimating roots from a plotted curve",
          "Approximate x-intercepts",
          "Limited by graph-paper reading precision",
        ],
      ],
    },
    diagram: {
      type: "venn",
      title: "Science Subject Survey (ξ = 60)",
      caption: "Venn diagram showing 36 Physics and 28 Chemistry candidates with 12 taking both and 8 taking neither.",
      universal: "ξ = 60 candidates",
      sets: [
        { label: "Physics (P)", only: ["24 only"] },
        { label: "Chemistry (C)", only: ["16 only"] },
      ],
      both: ["12 both"],
      outside: ["8 neither"],
    },
    examTips: [
      "In Venn diagram word problems, assign an unknown x to the intersection n(A ∩ B) when the overlap is not given, express each 'only' region in terms of x, and equate the sum of all regions to n(ξ).",
      "When applying the quadratic formula with a negative coefficient b or c, enclose every substituted value inside brackets—write (−5)² instead of −5²—to prevent sign errors.",
      "Always leave surd answers in simplest radical form (such as 3√2 rather than √18) unless the question specifies decimal places.",
      "For truth tables with three propositions (p, q, r), construct exactly 2³ = 8 rows using a systematic T/F pattern (4T–4F, 2T–2F, 1T–1F) so no combination is missed.",
    ],
    quickCheck: [
      {
        question: "If n(ξ) = 50, n(A) = 32, n(B) = 25, and n(A ∩ B) = 12, find n((A ∪ B)').",
        answer:
          "First find n(A ∪ B) = 32 + 25 − 12 = 45. Therefore n((A ∪ B)') = 50 − 45 = 5.",
      },
      {
        question: "State the contrapositive of the statement: 'If x is divisible by 4, then x is even.'",
        answer:
          "Contrapositive (¬q → ¬p): 'If x is not even (i.e., odd), then x is not divisible by 4.'",
      },
      {
        question: "Simplify √48 + √27 − √12 in the form k√3.",
        answer: "√48 = 4√3, √27 = 3√3, and √12 = 2√3. Thus 4√3 + 3√3 − 2√3 = 5√3.",
      },
      {
        question: "Find the value of k for which x² − 6x + k = 0 has equal real roots.",
        answer:
          "For equal roots, Δ = b² − 4ac = 0. Substituting (−6)² − 4(1)(k) = 0 gives 36 − 4k = 0, so k = 9.",
      },
    ],
  },

  {
    titles: ["Functions, Inequalities, Variation & Sequences"],
    keywords: [
      "composite and inverse functions",
      "linear programming",
      "direct and inverse variation",
      "arithmetic sequences",
      "feasible region",
      "linear inequalities",
    ],
    overview:
      "Functions, linear programming, variation, and arithmetic sequences connect pure algebra to real-world modelling in economics, production planning, and physics. Understanding domain, range, composition, and inversion formalises how mathematical inputs map to outputs. Linear inequalities define feasible regions for resource optimisation, variation models proportional relationships between physical quantities, and arithmetic progressions capture steady linear growth over discrete steps.",
    keyDefinitions: [
      {
        term: "Function",
        definition:
          "A relation f: X → Y that assigns each element x in the domain X to exactly one element f(x) in the codomain Y.",
      },
      {
        term: "Composite Function (fg)",
        definition:
          "The function defined by fg(x) = f(g(x)), formed by applying function g first and then applying function f to the output of g.",
      },
      {
        term: "Inverse Function (f⁻¹)",
        definition:
          "The reverse mapping of a one-to-one function f such that f⁻¹(f(x)) = x and f(f⁻¹(x)) = x; its graph is the reflection of y = f(x) in the line y = x.",
      },
      {
        term: "Feasible Region",
        definition:
          "The unshaded or designated polygonal region on the Cartesian plane containing all points (x, y) that simultaneously satisfy every constraint inequality in a linear programming problem.",
      },
      {
        term: "Constant of Proportionality (k)",
        definition:
          "The non-zero constant connecting related variables in a variation law, such as y = kx (direct) or y = k/x (inverse).",
      },
      {
        term: "Arithmetic Progression (AP)",
        definition:
          "A sequence of numbers in which the difference d between any two consecutive terms is constant, with general term Tₙ = a + (n − 1)d.",
      },
    ],
    sections: [
      {
        heading: "1. Functions, Composite Functions & Inverse Functions",
        content:
          "A mapping is a function only if every element in the domain has a single image—either one-to-one or many-to-one; one-to-many relations are not functions. The domain is the set of permissible inputs (excluding values that cause division by zero or negative square roots), and the range is the set of actual outputs produced. Function notation f(x) = 3x − 2 evaluates inputs directly by substitution.\n\nComposite functions apply transformations sequentially from right to left: in fg(x) = f(g(x)), g acts first and f acts second. Generally, composition is not commutative, so fg(x) ≠ gf(x). Only a one-to-one (bijective onto its range) function possesses an inverse f⁻¹. To find f⁻¹(x), write y = f(x), rearrange to express x explicitly in terms of y, and then replace y with x. The domain of f⁻¹ equals the range of f, and the range of f⁻¹ equals the domain of f.",
        bulletPoints: [
          "To exclude undefined points from a rational function such as h(x) = 5/(2x − 3), set the denominator to zero and exclude x = 3/2 from the domain.",
          "The order of inversion reverses composition: (fg)⁻¹(x) = g⁻¹f⁻¹(x).",
          "A self-inverse function satisfies f(f(x)) = x, for example f(x) = 1/x or f(x) = 4 − x.",
          "Graphically, the curves y = f(x) and y = f⁻¹(x) intersect on the line y = x whenever they meet.",
        ],
        workedExample:
          "Problem: Given f(x) = 3x − 2 and g(x) = (x + 1)/4, find fg(x), f⁻¹(x), and f⁻¹(7).\nStep 1: Compute fg(x) = f(g(x)) = 3((x + 1)/4) − 2 = (3x + 3)/4 − 8/4 = (3x − 5)/4.\nStep 2: Find f⁻¹(x) by setting y = 3x − 2.\nStep 3: Rearrange for x: y + 2 = 3x → x = (y + 2)/3.\nStep 4: Replace y with x: f⁻¹(x) = (x + 2)/3.\nStep 5: Evaluate f⁻¹(7) = (7 + 2)/3 = 9/3 = 3.\nStep 6: Check by substituting back: f(3) = 3(3) − 2 = 7.",
      },
      {
        heading: "2. Linear Inequalities & Linear Programming",
        content:
          "Solving a linear inequality follows the same algebraic steps as solving a linear equation, with one crucial rule: multiplying or dividing both sides by a negative number reverses the inequality sign (for example, −2x ≤ 8 implies x ≥ −4). In two variables, a linear inequality ax + by ≤ c defines a half-plane bounded by the straight line ax + by = c, drawn solid for ≤ or ≥ and dashed for < or >. Testing the origin (0, 0) quickly determines which side of the boundary satisfies the inequality.\n\nLinear programming optimises a linear objective function—such as maximising profit P = px + qy or minimising cost C = cx + dy—subject to a system of linear constraints including non-negativity conditions x ≥ 0 and y ≥ 0. By the Fundamental Theorem of Linear Programming, the optimal value of the objective function over a bounded convex feasible region always occurs at one of its corner points (vertices). For discrete items such as chairs or bags, test integer lattice points nearest the optimal corner if the vertex coordinates are non-integers.",
        bulletPoints: [
          "Always shade the unwanted region (or clearly label the feasible region R) according to Cameroon GCE examination instructions.",
          "Boundary lines with strict inequalities (< or >) are dashed to indicate that points on the line are excluded.",
          "Corner points are found accurately by solving pairs of intersecting boundary equations simultaneously.",
          "Non-negativity constraints x ≥ 0 and y ≥ 0 restrict the feasible region to the first quadrant.",
        ],
        workedExample:
          "Problem: A Douala carpentry workshop makes x chairs and y tables weekly. Wood limits x + 2y ≤ 12, labour limits 2x + y ≤ 12, with x ≥ 0, y ≥ 0. Profit is P = 15,000x + 20,000y FCFA. Find maximum weekly profit.\nStep 1: Find intercepts of boundary lines:\n  Line 1 (x + 2y = 12): (0, 6) and (12, 0).\n  Line 2 (2x + y = 12): (0, 12) and (6, 0).\nStep 2: Solve intersection of Line 1 and Line 2:\n  From Line 2, y = 12 − 2x. Substitute into Line 1: x + 2(12 − 2x) = 12 → 24 − 3x = 12 → x = 4, y = 4.\nStep 3: List feasible vertices: (0, 0), (6, 0), (4, 4), (0, 6).\nStep 4: Evaluate P = 15,000x + 20,000y at each vertex:\n  At (0, 0): P = 0 FCFA.\n  At (6, 0): P = 90,000 FCFA.\n  At (0, 6): P = 120,000 FCFA.\n  At (4, 4): P = 60,000 + 80,000 = 140,000 FCFA.\nAnswer: Maximum profit is 140,000 FCFA when producing 4 chairs and 4 tables.",
      },
      {
        heading: "3. Direct, Inverse, Joint & Partial Variation",
        content:
          "Variation expresses functional dependence using the proportionality symbol ∝. In direct variation (y ∝ x), y = kx, so doubling x doubles y and the graph is a straight line through the origin with gradient k. In inverse variation (y ∝ 1/x), y = k/x, so doubling x halves y and the product xy remains constant. Powers and roots frequently appear, such as y ∝ x² (y = kx²) or y ∝ 1/√x (y = k/√x).\n\nJoint variation combines two or more variables into a single proportionality equation, for instance P ∝ m/r² gives P = km/r². Partial variation occurs when a quantity consists of two or more additive parts—such as a transport fare C that is partly constant and partly varies directly with distance d, written C = a + bd. Determining the two constants a and b requires two separate pairs of data values solved as simultaneous linear equations.",
        bulletPoints: [
          "Direct variation y = kx implies the ratio y/x is constant across all non-zero pairs.",
          "Inverse variation y = k/x implies the product xy is constant and the graph is a rectangular hyperbola.",
          "Always state the exact connecting formula (equation of variation) after finding k before computing unknown values.",
          "Percentage changes in variation can be calculated directly using ratios without even knowing k.",
        ],
        workedExample:
          "Problem: A physical quantity P varies directly as m and inversely as the square of r. Given P = 18 when m = 8 and r = 2, find the law connecting P, m, and r, and find P when m = 12 and r = 3.\nStep 1: Write the joint variation formula: P = km / r².\nStep 2: Substitute P = 18, m = 8, r = 2:\n  18 = (k × 8) / 2² = 8k / 4 = 2k → k = 9.\nStep 3: State the connecting law: P = 9m / r².\nStep 4: Evaluate at m = 12 and r = 3:\n  P = (9 × 12) / 3² = 108 / 9 = 12.\nAnswer: P = 9m / r², and P = 12.",
      },
      {
        heading: "4. Arithmetic Progressions (Sequences) & nth Term",
        content:
          "A sequence is an ordered list of terms generated by a rule. In an arithmetic progression (AP), each term after the first term a is obtained by adding a fixed common difference d = T₂ − T₁ = T₃ − T₂. If d > 0 the sequence increases steadily; if d < 0 it decreases steadily. The nth term formula Tₙ = a + (n − 1)d computes any distant term directly without listing all preceding terms.\n\nThe sum Sₙ of the first n terms of an arithmetic progression is derived by pairing terms from both ends: Sₙ = (n/2)(a + l) where l = Tₙ is the last term, or equivalently Sₙ = (n/2)[2a + (n − 1)d]. The arithmetic mean between two numbers x and z is y = (x + z)/2 because y − x = z − y. Whenever three consecutive terms of an AP are given in algebraic form, equate T₂ − T₁ = T₃ − T₂ to solve for the unknown variable.",
        bulletPoints: [
          "Common difference d = Tₙ − Tₙ₋₁ is constant throughout an arithmetic progression.",
          "Given Sₙ as a formula in n, recover any individual term via Tₙ = Sₙ − Sₙ₋₁ (with T₁ = S₁).",
          "Use Sₙ = (n/2)(a + l) when the first term, last term, and number of terms are known.",
          "Check whether n solved from Tₙ = a + (n − 1)d is a positive integer to confirm a number belongs to the sequence.",
        ],
        workedExample:
          "Problem: An arithmetic sequence begins 5, 9, 13, 17, ... Find the 15th term, the sum of the first 15 terms, and which term equals 81.\nStep 1: Identify first term a = 5 and common difference d = 9 − 5 = 4.\nStep 2: Find T₁₅ = a + (15 − 1)d = 5 + 14(4) = 5 + 56 = 61.\nStep 3: Find S₁₅ = (15/2)(a + T₁₅) = (15/2)(5 + 61) = (15/2)(66) = 15 × 33 = 495.\nStep 4: Set Tₙ = 81: 5 + (n − 1)(4) = 81 → 4(n − 1) = 76 → n − 1 = 19 → n = 20.\nAnswer: T₁₅ = 61, S₁₅ = 495, and 81 is the 20th term.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Variation Types",
      headers: ["Variation Type", "Symbolic Form", "Equation", "Constants Needed"],
      rows: [
        ["Direct Variation", "y ∝ x", "y = kx", "1 constant (k)"],
        ["Inverse Variation", "y ∝ 1/x", "y = k/x", "1 constant (k)"],
        ["Joint Variation", "y ∝ xz / w²", "y = kxz / w²", "1 constant (k)"],
        ["Partial Variation", "y = const + prop. to x", "y = a + bx", "2 constants (a and b)"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Linear Programming Feasible Region",
      caption: "Constraints x + 2y ≤ 12 and 2x + y ≤ 12 in the first quadrant; optimal vertex at (4, 4).",
      xLabel: "Chairs (x)",
      yLabel: "Tables (y)",
      xMax: 12,
      yMax: 12,
      curves: [
        {
          label: "x + 2y = 12",
          points: [
            [0, 6],
            [4, 4],
            [12, 0],
          ],
          dashed: false,
        },
        {
          label: "2x + y = 12",
          points: [
            [0, 12],
            [4, 4],
            [6, 0],
          ],
          dashed: false,
        },
      ],
      markers: [
        { x: 0, y: 6, label: "Vertex (0,6)" },
        { x: 4, y: 4, label: "Optimal (4,4)" },
        { x: 6, y: 0, label: "Vertex (6,0)" },
      ],
    },
    examTips: [
      "When finding fg(x), substitute the entire expression for g(x) into every x appearing in f(x) rather than multiplying f(x) and g(x) together.",
      "Always test a point not on the boundary line (preferably (0, 0) if the line does not pass through the origin) before shading linear inequalities.",
      "In partial variation problems, read wording carefully: 'partly constant and partly varies as x²' translates to y = a + bx², not y = a + bx.",
      "When given two non-consecutive terms of an AP (such as T₄ and T₉), write both in the form a + (n − 1)d and subtract to eliminate a immediately.",
    ],
    quickCheck: [
      {
        question: "Given f(x) = 2x + 5 and g(x) = x², find gf(3).",
        answer: "First evaluate f(3) = 2(3) + 5 = 11. Then g(11) = 11² = 121.",
      },
      {
        question: "Solve the inequality 5 − 3x ≥ 17.",
        answer:
          "Subtract 5: −3x ≥ 12. Divide by −3 and reverse the inequality sign: x ≤ −4.",
      },
      {
        question: "If y varies inversely as √x and y = 6 when x = 9, find y when x = 36.",
        answer:
          "y = k/√x → 6 = k/3 → k = 18. When x = 36, y = 18/√36 = 18/6 = 3.",
      },
      {
        question: "Find the common difference and 10th term of an AP whose 3rd term is 11 and 7th term is 27.",
        answer:
          "T₇ − T₃ = 4d = 27 − 11 = 16 → d = 4. Then a = T₃ − 2d = 11 − 8 = 3. Thus T₁₀ = 3 + 9(4) = 39.",
      },
    ],
  },

  {
    titles: ["Trigonometry, Circle Theorems, Vectors & Matrices"],
    keywords: [
      "sine and cosine rules",
      "circle theorems",
      "bearings and elevation",
      "2x2 matrices",
      "matrix transformations",
      "column vectors",
    ],
    overview:
      "Trigonometry, Euclidean circle geometry, two-dimensional vectors, and 2×2 matrices provide geometric and algebraic tools for describing angles, distances, directions, and spatial transformations. Right-angled ratios extend through the sine and cosine rules to solve general triangles and navigation bearings. Circle theorems connect chords, tangents, and inscribed angles with precision, while column vectors and matrices represent translations, reflections, rotations, enlargements, and linear equation systems.",
    keyDefinitions: [
      {
        term: "Three-Figure Bearing",
        definition:
          "The horizontal angle measured clockwise from North to a given direction line, always written with three digits from 000° to 360°.",
      },
      {
        term: "Cyclic Quadrilateral",
        definition:
          "A four-sided polygon whose four vertices all lie on the circumference of the same circle, with opposite interior angles summing to 180°.",
      },
      {
        term: "Alternate Segment",
        definition:
          "The circular segment lying on the opposite side of a chord from the acute or obtuse angle formed between that chord and a tangent at its endpoint.",
      },
      {
        term: "Position Vector",
        definition:
          "A vector OA = (x, y)ᵀ specifying the displacement of a point A relative to a fixed origin O, with displacement AB = OB − OA.",
      },
      {
        term: "Singular Matrix",
        definition:
          "A square matrix whose determinant equals zero (ad − bc = 0), meaning it has no inverse matrix.",
      },
      {
        term: "Determinant of a 2×2 Matrix",
        definition:
          "For M = [[a, b], [c, d]], the scalar det(M) = ad − bc; geometrically |det(M)| equals the area scale factor of the linear transformation represented by M.",
      },
    ],
    sections: [
      {
        heading: "1. Right-Angled Trigonometry, Sine Rule, Cosine Rule & Bearings",
        content:
          "In any right-angled triangle, the three fundamental trigonometric ratios relate an acute angle θ to side lengths via SOHCAHTOA: sin θ = Opposite/Hypotenuse, cos θ = Adjacent/Hypotenuse, and tan θ = Opposite/Adjacent. Angles of elevation (measured upward from the horizontal) and angles of depression (measured downward from the horizontal) form alternate interior angles with parallel horizontal lines, making them equal in magnitude.\n\nFor non-right-angled triangles ABC with sides a, b, c opposite angles A, B, C, the Sine Rule states a/sin A = b/sin B = c/sin C (used when an opposite side–angle pair is known), and the Cosine Rule states c² = a² + b² − 2ab cos C or cos C = (a² + b² − c²)/(2ab) (used for two sides and the included angle, or all three sides). Triangle area is given by Area = (1/2)ab sin C. In navigation problems, draw a North line at every turning point; the back bearing from B to A differs from the bearing of B from A by 180°.",
        bulletPoints: [
          "Use the Sine Rule for AAS, ASA, or SSA cases (watch for the ambiguous obtuse angle 180° − θ in SSA).",
          "Use the Cosine Rule for SAS (finding the third side) and SSS (finding any angle).",
          "Cosine of an obtuse angle (90° < C < 180°) is negative, causing −2ab cos C to become positive.",
          "If bearing of B from A is θ < 180°, back bearing of A from B is θ + 180°; if θ ≥ 180°, it is θ − 180°.",
        ],
        workedExample:
          "Problem: In triangle ABC, a = 7 cm, b = 10 cm, and angle C = 60°. Find side c, angle A, and the back bearing of A from B if the bearing of B from A is 065°.\nStep 1: Apply Cosine Rule: c² = 7² + 10² − 2(7)(10)cos 60° = 49 + 100 − 140(0.5) = 149 − 70 = 79.\nStep 2: c = √79 ≈ 8.89 cm.\nStep 3: Apply Sine Rule: sin A / 7 = sin 60° / 8.888 → sin A = (7 × 0.8660) / 8.888 = 0.6820.\nStep 4: A = arcsin(0.6820) ≈ 43.0° (acute since a < b).\nStep 5: Back bearing of A from B = 065° + 180° = 245°.",
      },
      {
        heading: "2. Circle Theorems & Cyclic Quadrilaterals",
        content:
          "Circle theorems establish exact angle and length relationships inside circles without requiring trigonometry. Key centre–circumference theorems state that: (1) the angle subtended by an arc at the centre is twice the angle subtended at the circumference; (2) the angle in a semicircle is a right angle (90°); and (3) angles subtended by the same arc in the same segment are equal. Furthermore, a radius drawn perpendicular to a chord bisects that chord.\n\nIn a cyclic quadrilateral, opposite interior angles sum to 180°, and the exterior angle formed by extending one side equals the opposite interior angle. Regarding tangents: a tangent to a circle is always perpendicular (90°) to the radius at the point of contact; two tangents drawn from an external point to a circle are equal in length; and by the Alternate Segment Theorem, the angle between a tangent and a chord through the point of contact equals the angle subtended by that chord in the alternate segment.",
        bulletPoints: [
          "Always cite the geometric reason beside each calculated angle (e.g., 'angle at centre = 2 × angle at circumference').",
          "Radii of the same circle are equal, creating isosceles triangles whenever two radii meet a chord.",
          "Check carefully whether a quadrilateral has all four vertices on the circumference—a vertex at the centre does not make it cyclic.",
          "Two tangents PA and PB from external point P form congruent right-angled triangles OAP and OBP.",
        ],
        workedExample:
          "Problem: Points A, C, B, D lie in order on a circle with centre O. Angle AOB = 136° (minor arc AB). Find angle ACB and angle ADB.\nStep 1: Angle ACB is subtended by minor arc AB at the circumference:\n  ∠ACB = (1/2) × ∠AOB = (1/2) × 136° = 68° (angle at centre is twice angle at circumference).\nStep 2: Quadrilateral ACBD has all four vertices on the circle, so it is cyclic.\nStep 3: Opposite angles of a cyclic quadrilateral sum to 180°:\n  ∠ADB = 180° − ∠ACB = 180° − 68° = 112°.\nAnswer: ∠ACB = 68° and ∠ADB = 112°.",
      },
      {
        heading: "3. Two-Dimensional Vectors & Position Vectors",
        content:
          "A vector possesses both magnitude and direction and is written in column form v = (x, y)ᵀ or component form xi + yj. Its magnitude (length) is |v| = √(x² + y²), and its direction angle with the positive x-axis satisfies tan θ = y/x. Adding vectors follows the triangle or parallelogram law by adding corresponding components, while scalar multiplication kv scales the magnitude by |k| and reverses the direction when k < 0.\n\nPosition vectors anchor geometric points to the origin O: displacement AB = OB − OA. Two non-zero vectors u and v are parallel if and only if u = kv for some non-zero scalar k. Three points A, B, and C are collinear if AB = k BC (parallel vectors sharing a common point B). The midpoint M of segment AB has position vector OM = (1/2)(OA + OB), and a point P dividing AB internally in the ratio m : n has OP = (n OA + m OB)/(m + n).",
        bulletPoints: [
          "To move along a vector path in reverse, negate the vector: BA = −AB.",
          "Two vectors (a, b)ᵀ and (c, d)ᵀ are equal if and only if a = c and b = d.",
          "To prove two lines are parallel and compare lengths in vector geometry, express both vectors in terms of the same two non-parallel base vectors a and b.",
          "A unit vector in the direction of v is v̂ = v / |v|.",
        ],
        workedExample:
          "Problem: Points A and B have position vectors OA = (3, −1)ᵀ and OB = (7, 5)ᵀ. Find AB, its magnitude |AB|, and the position vector of the midpoint M of AB.\nStep 1: Displacement AB = OB − OA = (7 − 3, 5 − (−1))ᵀ = (4, 6)ᵀ.\nStep 2: Magnitude |AB| = √(4² + 6²) = √(16 + 36) = √52 = 2√13 ≈ 7.21 units.\nStep 3: Midpoint OM = (1/2)(OA + OB) = (1/2)((3 + 7), (−1 + 5))ᵀ = (1/2)(10, 4)ᵀ = (5, 2)ᵀ.\nAnswer: AB = (4, 6)ᵀ, |AB| = 2√13, and M is (5, 2).",
      },
      {
        heading: "4. 2×2 Matrices, Determinants, Inverses & Geometric Transformations",
        content:
          "A matrix is a rectangular array of numbers arranged in rows and columns. Two matrices can be added or subtracted only if they have identical dimensions. Matrix multiplication AB is defined only when the number of columns of A equals the number of rows of B, multiplying each row of A by each column of B; matrix multiplication is not commutative (AB ≠ BA in general). The 2×2 identity matrix I = [[1, 0], [0, 1]] satisfies AI = IA = A.\n\nFor a non-singular 2×2 matrix A = [[a, b], [c, d]] with det(A) = ad − bc ≠ 0, its inverse is A⁻¹ = (1/(ad − bc))[[d, −b], [−c, a]] (swap main diagonal entries, negate off-diagonal entries, divide by determinant). Matrix equations AX = B solve directly as X = A⁻¹B. In transformation geometry, every 2×2 matrix M maps the unit basis vectors i = (1, 0)ᵀ and j = (0, 1)ᵀ to its first and second columns respectively, allowing immediate identification of reflections, rotations about the origin, enlargements, stretches, and shears.",
        bulletPoints: [
          "The area of an image shape under matrix M equals |det(M)| × (area of object shape).",
          "Rotation anticlockwise through angle θ about the origin has matrix [[cos θ, −sin θ], [sin θ, cos θ]].",
          "Enlargement centre (0, 0) with scale factor k has matrix [[k, 0], [0, k]] and determinant k².",
          "Under a composite transformation (T₁ followed by T₂), multiply matrices in reverse order: M = M₂M₁.",
        ],
        workedExample:
          "Problem: Given A = [[4, 2], [1, 3]], find A⁻¹ and hence solve the simultaneous equations 4x + 2y = 10 and x + 3y = 5.\nStep 1: Compute det(A) = (4)(3) − (2)(1) = 12 − 2 = 10 ≠ 0.\nStep 2: Write inverse: A⁻¹ = (1/10)[[3, −2], [−1, 4]].\nStep 3: Express system as A[x, y]ᵀ = [10, 5]ᵀ, so [x, y]ᵀ = A⁻¹[10, 5]ᵀ.\nStep 4: Multiply: [[3, −2], [−1, 4]][10, 5]ᵀ = [3(10) − 2(5), −1(10) + 4(5)]ᵀ = [20, 10]ᵀ.\nStep 5: Divide by 10: [x, y]ᵀ = [2, 1]ᵀ → x = 2, y = 1.\nStep 6: Check: 4(2) + 2(1) = 10 and 1(2) + 3(1) = 5.",
      },
    ],
    comparisonTable: {
      title: "Standard 2×2 Transformation Matrices (Origin Fixed)",
      headers: ["Transformation", "Matrix M", "det(M)", "Effect on Orientation"],
      rows: [
        ["Reflection in x-axis", "[[1, 0], [0, −1]]", "−1", "Reverses orientation"],
        ["Reflection in y = x", "[[0, 1], [1, 0]]", "−1", "Reverses orientation"],
        ["Rotation 90° anticlockwise", "[[0, −1], [1, 0]]", "+1", "Preserves orientation"],
        ["Enlargement scale factor k", "[[k, 0], [0, k]]", "k²", "Preserves orientation (k > 0)"],
        ["Shear parallel to x-axis", "[[1, k], [0, 1]]", "+1", "Preserves area and orientation"],
      ],
    },
    diagram: {
      type: "hierarchy",
      title: "2×2 Linear Matrix Transformations",
      caption: "Each 2×2 matrix transforms the plane by mapping unit vectors (1,0) and (0,1) to its columns.",
      root: { label: "Matrix M (2×2)", sub: "Maps origin (0,0) to itself" },
      nodes: [
        {
          label: "Reflections",
          sub: "det(M) = −1, flips shape",
          children: ["x-axis: [[1,0],[0,−1]]", "y-axis: [[−1,0],[0,1]]", "y = x: [[0,1],[1,0]]"],
        },
        {
          label: "Rotations",
          sub: "det(M) = +1, rigid turn",
          children: ["90° ACW: [[0,−1],[1,0]]", "180°: [[−1,0],[0,−1]]", "90° CW: [[0,1],[−1,0]]"],
        },
        {
          label: "Enlargement",
          sub: "det(M) = k², scales area",
          children: ["Matrix: [[k,0],[0,k]]", "Area factor = k²"],
        },
        {
          label: "Shears & Stretches",
          sub: "Distorts shape directionally",
          children: ["x-shear: [[1,k],[0,1]]", "x-stretch: [[k,0],[0,1]]"],
        },
      ],
    },
    examTips: [
      "Keep at least 4 significant figures in intermediate sine and cosine rule calculations, rounding only the final answer to 1 decimal place (angles) or 3 significant figures (lengths).",
      "To identify an unknown transformation matrix quickly, inspect where it sends (1, 0) (first column) and (0, 1) (second column) on a quick sketch.",
      "Always draw a neat sketch with North arrows at every vertex in bearing questions before choosing between Sine Rule and Cosine Rule.",
      "When multiplying matrices in AX = B, pre-multiply BOTH sides by A⁻¹ on the left (A⁻¹AX = A⁻¹B); post-multiplying gives the wrong result.",
    ],
    quickCheck: [
      {
        question: "Find the area of triangle PQR where p = 8 cm, q = 11 cm, and angle R = 30°.",
        answer: "Area = (1/2)pq sin R = (1/2)(8)(11) sin 30° = 44 × 0.5 = 22 cm².",
      },
      {
        question: "A tangent PT touches a circle of centre O and radius 5 cm at T. If OP = 13 cm, find PT.",
        answer:
          "Since radius OT ⊥ tangent PT, triangle OTP is right-angled at T. PT = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
      },
      {
        question: "For what value of k is the matrix M = [[k, 3], [4, 6]] singular?",
        answer: "Singular means det(M) = 0 → 6k − 12 = 0 → k = 2.",
      },
      {
        question: "Given vectors u = (2, −3)ᵀ and v = (−1, 5)ᵀ, compute 3u − 2v.",
        answer: "3u − 2v = (6, −9)ᵀ − (−2, 10)ᵀ = (8, −19)ᵀ.",
      },
    ],
  },

  {
    titles: ["Mensuration, Statistics & Probability"],
    keywords: [
      "surface area and volume",
      "mean median mode",
      "cumulative frequency",
      "probability trees",
      "interquartile range",
      "mensuration formulas",
    ],
    overview:
      "Mensuration, descriptive statistics, and elementary probability translate spatial measurements, numerical datasets, and uncertain events into quantitative answers. Mensuration formulas determine arc lengths, sector areas, surface areas, and volumes of prisms, cylinders, cones, pyramids, and spheres. Statistical measures summarise distributions through averages and spread via cumulative frequency curves, while probability trees model multi-stage experiments with or without replacement.",
    keyDefinitions: [
      {
        term: "Sector of a Circle",
        definition:
          "The region enclosed by two radii and an intercepted arc of central angle θ, with arc length (θ/360°)×2πr and area (θ/360°)×πr².",
      },
      {
        term: "Frustum",
        definition:
          "The lower portion of a cone or pyramid remaining after a smaller similar solid is sliced off parallel to the base.",
      },
      {
        term: "Median (Q₂)",
        definition:
          "The middle value separating the lower 50% and upper 50% of an ordered dataset, resistant to extreme outliers.",
      },
      {
        term: "Interquartile Range (IQR)",
        definition:
          "The difference Q₃ − Q₁ between the upper quartile (75th percentile) and lower quartile (25th percentile), measuring the spread of the middle 50% of data.",
      },
      {
        term: "Mutually Exclusive Events",
        definition:
          "Events A and B that cannot occur simultaneously in a single trial, so P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B).",
      },
      {
        term: "Independent Events",
        definition:
          "Events A and B where the occurrence of one does not affect the probability of the other, satisfying P(A ∩ B) = P(A) × P(B).",
      },
    ],
    sections: [
      {
        heading: "1. Perimeter, Area, Surface Area & Volume of Solids",
        content:
          "Plane mensuration builds from basic polygons (trapezium area = (1/2)(a + b)h, parallelogram = bh) to circles of radius r (circumference = 2πr, area = πr²). For a circular sector of central angle θ in degrees, the arc length is s = (θ/360) × 2πr and sector area is A = (θ/360) × πr². The area of a minor segment equals the sector area minus the area of the isosceles triangle (1/2)r² sin θ.\n\nThree-dimensional solids fall into two broad families. Uniform cross-section solids (prisms and cylinders) satisfy Volume = (Cross-sectional Area) × Length, giving V = πr²h and total surface area TSA = 2πr² + 2πrh for a closed cylinder. Tapered solids (pyramids and cones) satisfy Volume = (1/3) × (Base Area) × Perpendicular Height; a right circular cone of radius r, vertical height h, and slant height l = √(r² + h²) has curved surface area πrl and volume (1/3)πr²h. A sphere of radius r has surface area 4πr² and volume (4/3)πr³. For similar solids with linear scale factor k, surface areas scale by k² and volumes scale by k³.",
        bulletPoints: [
          "Check whether a cylinder or cone is open (no lid/base) or closed before adding circular end areas.",
          "Convert all dimensions into the same unit (cm or m) before substituting into volume formulas; 1 litre = 1,000 cm³.",
          "In frustum problems, use similar triangles (R/r = H/h) to find the height of the removed top cone, then subtract its volume.",
          "When melting and recasting metal into a new shape, equate total volumes: V_original = V_recast.",
        ],
        workedExample:
          "Problem: A solid right circular cone has base radius r = 6 cm and perpendicular height h = 8 cm. Calculate its slant height, curved surface area, total surface area, and volume (take π = 3.142).\nStep 1: Slant height l = √(r² + h²) = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.\nStep 2: Curved surface area = πrl = π(6)(10) = 60π ≈ 188.5 cm².\nStep 3: Total surface area = πrl + πr² = 60π + 36π = 96π ≈ 301.6 cm².\nStep 4: Volume = (1/3)πr²h = (1/3)π(36)(8) = 96π ≈ 301.6 cm³.",
      },
      {
        heading: "2. Measures of Central Tendency: Mean, Median & Mode",
        content:
          "Measures of central tendency locate the centre of a statistical distribution. The arithmetic mean x̄ = (Σx)/n for raw data, or x̄ = (Σfx)/(Σf) for a frequency table, uses every data point and is therefore ideal for further algebraic analysis, though it is sensitive to extreme outliers. For grouped frequency tables, each class interval is represented by its class midpoint x = (lower bound + upper bound)/2, producing an estimated mean.\n\nThe median is the ((n + 1)/2)th value once n discrete observations are arranged in ascending order (for even n, take the mean of the two middle values). The mode is the most frequently occurring value (or modal class with the highest frequency density for grouped data of unequal widths). Standard deviation s = √[(Σfx²/Σf) − x̄²] and variance s² measure spread around the mean, whereas range (max − min) measures total span.",
        bulletPoints: [
          "For grouped data with unequal class widths, histograms plot Frequency Density = Frequency ÷ Class Width on the vertical axis.",
          "In a symmetrical unimodal distribution, mean = median = mode.",
          "An assumed mean A simplifies manual calculation: x̄ = A + (Σfd)/(Σf) where d = x − A.",
          "Adding a constant c to every observation shifts the mean, median, and mode by c but leaves the range and standard deviation unchanged.",
        ],
        workedExample:
          "Problem: The daily sales (in thousand FCFA) at a Buea bookshop over 7 days were: 12, 15, 18, 18, 21, 24, 32. Find the mean, median, mode, and range.\nStep 1: Data are already ordered (n = 7).\nStep 2: Mean x̄ = (12 + 15 + 18 + 18 + 21 + 24 + 32) / 7 = 140 / 7 = 20 (thousand FCFA).\nStep 3: Median position = (7 + 1)/2 = 4th value = 18 (thousand FCFA).\nStep 4: Mode = 18 (appears twice, more than any other value).\nStep 5: Range = 32 − 12 = 20 (thousand FCFA).",
      },
      {
        heading: "3. Grouped Data, Cumulative Frequency Curves & Quartiles",
        content:
          "A cumulative frequency (CF) table keeps a running total of frequencies up to the upper class boundary of each interval. Plotting cumulative frequency on the vertical axis against upper class boundaries on the horizontal axis—anchored at zero on the lower boundary of the first class—and joining points with a smooth S-shaped curve produces an ogive (cumulative frequency curve). Never plot cumulative frequencies against class midpoints.\n\nFrom a cumulative frequency curve with total frequency N, read off positional percentiles horizontally from the vertical axis to the curve and then vertically down to the horizontal axis: the lower quartile Q₁ lies at N/4 (25%), the median Q₂ lies at N/2 (50%), and the upper quartile Q₃ lies at 3N/4 (75%). The interquartile range is IQR = Q₃ − Q₁ and the semi-interquartile range is (Q₃ − Q₁)/2. Linear interpolation within the target class provides an algebraic estimate: Q = L + [(pN − F_prev)/f_class] × w.",
        bulletPoints: [
          "Always anchor the start of the cumulative frequency curve at (lower boundary of first class, 0).",
          "To estimate how many values exceed a threshold score k, read CF at k from the graph and subtract from N.",
          "Box-and-whisker plots display five summary values: minimum, Q₁, median, Q₃, and maximum.",
          "A smaller IQR indicates greater consistency (less dispersion) among the central 50% of observations.",
        ],
        workedExample:
          "Problem: Examination marks of 40 candidates are grouped as: 0–20 (4), 20–40 (8), 40–60 (16), 60–80 (9), 80–100 (3). Construct cumulative frequencies and estimate Q₁, median Q₂, Q₃, and IQR by linear interpolation.\nStep 1: Cumulative frequencies at upper boundaries: (0,0), (20,4), (40,12), (60,28), (80,37), (100,40).\nStep 2: Q₁ is at N/4 = 10th value (class 20–40, f = 8, F_prev = 4, w = 20):\n  Q₁ = 20 + ((10 − 4)/8) × 20 = 20 + 15 = 35.\nStep 3: Median Q₂ is at N/2 = 20th value (class 40–60, f = 16, F_prev = 12, w = 20):\n  Q₂ = 40 + ((20 − 12)/16) × 20 = 40 + 10 = 50.\nStep 4: Q₃ is at 3N/4 = 30th value (class 60–80, f = 9, F_prev = 28, w = 20):\n  Q₃ = 60 + ((30 − 28)/9) × 20 = 60 + 4.44 ≈ 64.4.\nStep 5: IQR = Q₃ − Q₁ = 64.4 − 35 = 29.4 marks.",
      },
      {
        heading: "4. Probability Rules, Mutually Exclusive Events & Probability Trees",
        content:
          "The theoretical probability of an event E with equally likely outcomes is P(E) = n(E)/n(S), lying strictly between 0 (impossible) and 1 (certain). The complementary event E' satisfies P(E') = 1 − P(E), which dramatically simplifies 'at least one' questions because P(at least one) = 1 − P(none). For any two events A and B, the general addition law states P(A ∪ B) = P(A) + P(B) − P(A ∩ B), reducing to P(A) + P(B) when A and B are mutually exclusive.\n\nProbability tree diagrams visually organise sequential experiments (such as drawing balls with or without replacement). Probabilities radiating from any single node must sum to 1. To compute the probability of a specific combined outcome along a path, multiply the branch probabilities along that path (AND rule). To compute the probability of an event satisfied by several distinct paths, add the resulting path probabilities (OR rule). Without replacement, denominators and matching numerators decrease by 1 on the second draw.",
        bulletPoints: [
          "The probabilities of all terminal outcomes at the far right of a tree diagram must sum to exactly 1.",
          "Use a two-way sample space grid (possibility space) for two simultaneous trials such as rolling two dice.",
          "Expected number of occurrences in N independent trials equals N × P(E).",
          "Check carefully whether selection is 'with replacement' (independent branches) or 'without replacement' (conditional branches).",
        ],
        workedExample:
          "Problem: A bag contains 5 red and 3 blue balls. Two balls are drawn at random one after another without replacement. Find the probability that (a) both balls have the same colour, and (b) at least one ball is red.\nStep 1: Total balls = 8 on 1st draw, 7 on 2nd draw.\nStep 2: Path probabilities:\n  P(R, R) = (5/8) × (4/7) = 20/56.\n  P(B, B) = (3/8) × (2/7) = 6/56.\nStep 3: (a) P(same colour) = P(R, R) + P(B, B) = 20/56 + 6/56 = 26/56 = 13/28.\nStep 4: (b) P(at least one red) = 1 − P(B, B) = 1 − 6/56 = 50/56 = 25/28.",
      },
    ],
    comparisonTable: {
      title: "Mensuration Summary for Common 3D Solids",
      headers: ["Solid", "Curved / Lateral SA", "Total Surface Area", "Volume"],
      rows: [
        ["Cylinder (r, h)", "2πrh", "2πr² + 2πrh", "πr²h"],
        ["Cone (r, h, l)", "πrl", "πr² + πrl", "(1/3)πr²h"],
        ["Sphere (r)", "4πr²", "4πr²", "(4/3)πr³"],
        ["Hemisphere (r)", "2πr²", "3πr² (solid)", "(2/3)πr³"],
        ["Square Pyramid (b, h)", "2bl (slant height l)", "b² + 2bl", "(1/3)b²h"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Cumulative Frequency Curve (N = 40)",
      caption: "Ogive of marks showing lower quartile Q₁ = 35, median Q₂ = 50, and upper quartile Q₃ = 64.4.",
      xLabel: "Mark (Upper Bound)",
      yLabel: "Cumulative Freq.",
      xMax: 100,
      yMax: 40,
      curves: [
        {
          label: "Cumulative Freq.",
          points: [
            [0, 0],
            [20, 4],
            [40, 12],
            [60, 28],
            [80, 37],
            [100, 40],
          ],
          dashed: false,
        },
      ],
      markers: [
        { x: 35, y: 10, label: "Q1 = 35" },
        { x: 50, y: 20, label: "Median = 50" },
        { x: 64.4, y: 30, label: "Q3 = 64.4" },
      ],
    },
    examTips: [
      "Remember that a solid hemisphere has a flat circular base of area πr², so its total surface area is 3πr², not 2πr².",
      "Always leave answers in exact fractions in probability unless decimals or percentages are specifically requested; never write a probability greater than 1.",
      "When plotting a cumulative frequency curve, double-check that the final point reaches the total frequency N at the highest upper class boundary.",
      "In 'without replacement' probability problems, reduce BOTH the numerator (if the same colour was already picked) and the denominator by 1 on subsequent draws.",
    ],
    quickCheck: [
      {
        question: "Two similar containers have heights 4 cm and 6 cm. If the smaller holds 80 cm³, find the volume of the larger.",
        answer:
          "Linear scale factor k = 6/4 = 3/2. Volume scale factor k³ = 27/8. Larger volume = 80 × (27/8) = 270 cm³.",
      },
      {
        question: "Find the arc length of a sector of radius 14 cm and angle 90° (use π = 22/7).",
        answer: "Arc length = (90/360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 cm.",
      },
      {
        question: "Why is the median preferred over the mean when reporting household incomes with a few billionaires?",
        answer:
          "Extreme outliers pull the mean sharply upward, whereas the median depends only on the middle rank and better represents a typical household.",
      },
      {
        question: "A fair die is rolled twice. Find the probability of obtaining a sum equal to 9.",
        answer:
          "Favourable pairs among 36 outcomes are (3,6), (4,5), (5,4), and (6,3) — 4 outcomes. P(sum = 9) = 4/36 = 1/9.",
      },
    ],
  },

  {
    titles: ["Remainder & Factor Theorems, Series, Permutations & Logarithms"],
    keywords: [
      "remainder and factor theorems",
      "polynomial division",
      "binomial expansion",
      "permutations and combinations",
      "logarithmic equations",
      "geometric progression",
    ],
    overview:
      "Additional Mathematics bridges Ordinary Level algebra and Advanced Level analysis through polynomial theory, infinite series, combinatorics, and logarithms. The Remainder and Factor Theorems streamline factorising higher-degree polynomials without tedious trial division. Arithmetic and geometric progressions extend to convergent infinite series, binomial expansions approximate powers systematically, permutations and combinations quantify arrangements and selections, and logarithmic laws convert exponential equations into linear or quadratic problems.",
    keyDefinitions: [
      {
        term: "Remainder Theorem",
        definition:
          "When a polynomial f(x) is divided by a linear divisor (ax − b), the remainder equals f(b/a).",
      },
      {
        term: "Factor Theorem",
        definition:
          "A linear expression (ax − b) is a factor of polynomial f(x) if and only if f(b/a) = 0.",
      },
      {
        term: "Geometric Progression (GP)",
        definition:
          "A sequence in which each term after the first term a is multiplied by a fixed common ratio r, giving Tₙ = arⁿ⁻¹.",
      },
      {
        term: "Sum to Infinity (S∞)",
        definition:
          "The limiting sum a / (1 − r) of a convergent geometric series, existing if and only if |r| < 1 (i.e., −1 < r < 1).",
      },
      {
        term: "Permutation (ⁿPᵣ)",
        definition:
          "The number of ordered arrangements of r distinct objects chosen from n distinct objects, given by ⁿPᵣ = n! / (n − r)!.",
      },
      {
        term: "Combination (ⁿCᵣ)",
        definition:
          "The number of unordered selections of r objects chosen from n distinct objects, given by ⁿCᵣ = n! / [r!(n − r)!].",
      },
    ],
    sections: [
      {
        heading: "1. Polynomial Division, Remainder Theorem & Factor Theorem",
        content:
          "A polynomial of degree n has the form f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀ with aₙ ≠ 0. Dividing f(x) by a divisor d(x) yields the division identity f(x) ≡ d(x)·q(x) + r(x), where the degree of the remainder r(x) is strictly less than the degree of d(x). When dividing by a linear factor (x − c), long division or synthetic division produces the quotient q(x) of degree n − 1 and a constant remainder R = f(c).\n\nThe Factor Theorem turns root-finding into factorisation: test integer divisors of the constant term a₀ (such as ±1, ±2, ±3) until a value c satisfies f(c) = 0. Once (x − c) is identified as a factor of a cubic polynomial, divide f(x) by (x − c) (or compare coefficients of x³, x², x, and the constant term) to obtain a quadratic quotient, which is then factorised directly or solved by the quadratic formula. When a polynomial contains two unknown coefficients p and q, two remainder conditions generate simultaneous linear equations.",
        bulletPoints: [
          "For a divisor (ax − b), substitute x = b/a (not x = b) into f(x) to compute the remainder.",
          "Include 0x² or 0x placeholders for missing powers during polynomial long division to preserve column alignment.",
          "When dividing by a quadratic divisor (x − α)(x − β), write the remainder as a linear expression Ax + B and substitute x = α and x = β.",
          "The product of all roots of a monic cubic x³ + px² + qx + r = 0 equals −r, guiding trial factor tests.",
        ],
        workedExample:
          "Problem: Factorise f(x) = x³ − 4x² + x + 6 completely and solve f(x) = 0.\nStep 1: Test divisors of 6: f(1) = 1 − 4 + 1 + 6 = 4 ≠ 0; f(−1) = −1 − 4 − 1 + 6 = 0.\nStep 2: By the Factor Theorem, (x + 1) is a factor.\nStep 3: Write x³ − 4x² + x + 6 ≡ (x + 1)(x² + bx + 6).\nStep 4: Compare x² coefficients: −4 = b + 1 → b = −5 (check x-term: 6 − 5 = 1, matches).\nStep 5: Factorise the quadratic: x² − 5x + 6 = (x − 2)(x − 3).\nAnswer: f(x) = (x + 1)(x − 2)(x − 3), so roots are x = −1, 2, 3.",
      },
      {
        heading: "2. Arithmetic & Geometric Progressions (AP & GP) and Sum to Infinity",
        content:
          "While an arithmetic progression advances by constant addition (Tₙ = a + (n − 1)d), a geometric progression advances by constant multiplication: Tₙ = arⁿ⁻¹, where r = T₂/T₁ = T₃/T₂ is the common ratio. The sum of the first n terms of a GP is Sₙ = a(1 − rⁿ)/(1 − r) when |r| < 1 (or equivalently a(rⁿ − 1)/(r − 1) when r > 1, provided r ≠ 1). Sigma notation Σ compactly writes series sums, such as Σᵣ₌₁ⁿ (3r + 1).\n\nWhen the common ratio satisfies −1 < r < 1, rⁿ approaches 0 as n grows infinitely large, so the partial sums converge to a finite Sum to Infinity S∞ = a/(1 − r). Recurring decimals such as 0.363636... are exact infinite geometric series (0.36 + 0.0036 + ... with a = 36/100 and r = 1/100, yielding S∞ = 36/99 = 4/11). If three consecutive terms x, y, z form a GP, then y² = xz (the geometric mean).",
        bulletPoints: [
          "Test convergence before using S∞ = a/(1 − r): if |r| ≥ 1, the geometric series diverges and has no finite sum to infinity.",
          "Divide two GP term equations (e.g., T₅ / T₂ = r³) to eliminate a instantly and solve for r.",
          "Remember that even roots (r² = 4) yield both positive and negative common ratios (r = ±2) unless terms are stated to be positive.",
          "Compound interest at rate R% per year forms a GP with common ratio r = 1 + R/100.",
        ],
        workedExample:
          "Problem: A geometric progression has first term a = 12 and common ratio r = 1/3. Find the 4th term, the sum of the first 5 terms, and the sum to infinity.\nStep 1: 4th term T₄ = ar³ = 12 × (1/3)³ = 12 / 27 = 4/9.\nStep 2: Sum of first 5 terms S₅ = 12[1 − (1/3)⁵] / (1 − 1/3) = 12(242/243) / (2/3) = 18 × (242/243) = 484/27 ≈ 17.93.\nStep 3: Since |1/3| < 1, S∞ exists:\n  S∞ = a / (1 − r) = 12 / (1 − 1/3) = 12 / (2/3) = 18.",
      },
      {
        heading: "3. Binomial Expansion, Permutations (ⁿPᵣ) & Combinations (ⁿCᵣ)",
        content:
          "Counting principles distinguish between ordered arrangements (permutations) and unordered selections (combinations). The number of ways to arrange n distinct items in a row is n! (factorial, with 0! = 1). If n items include repeated identical objects (n₁ of one kind, n₂ of another), the distinct arrangements number n!/(n₁!n₂!...). Choosing and ordering r items from n gives ⁿPᵣ = n!/(n − r)!, whereas selecting a committee of r members where order does not matter gives ⁿCᵣ = n!/[r!(n − r)!]. Restricted arrangements—such as items that must stay together—are handled by treating the bound group as a single block and multiplying by internal arrangements.\n\nThe Binomial Theorem expands (a + b)ⁿ for any positive integer n using combination coefficients: (a + b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ aⁿ⁻ʳ bʳ. The expansion contains n + 1 terms; in each term the exponents of a and b sum to n. To find a specific term (such as the term independent of x in (x² + 2/x)⁶), write the general (r + 1)th term Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ, combine all powers of x, and equate the resulting exponent to 0.",
        bulletPoints: [
          "Symmetry property: ⁿCᵣ = ⁿCₙ₋ᵣ, and Pascal's identity: ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.",
          "When expanding (a − bx)ⁿ, keep the negative sign attached to (−bx)ʳ so signs alternate automatically.",
          "To estimate (1.02)⁵ accurately, set x = 0.02 in the expansion of (1 + x)⁵ and sum the first few terms.",
          "For 'at least' committee restrictions, either sum valid cases or subtract invalid cases from the total unconstrained selections.",
        ],
        workedExample:
          "Problem A: Expand (2 + x)⁴ completely.\nStep 1: Coefficients for n = 4 from Pascal's triangle are 1, 4, 6, 4, 1.\nStep 2: (2 + x)⁴ = 1(2⁴) + 4(2³)x + 6(2²)x² + 4(2)x³ + 1(x⁴)\n  = 16 + 32x + 24x² + 8x³ + x⁴.\nProblem B: From 7 candidates, find (i) the number of ways to award 1st, 2nd, and 3rd prizes, and (ii) the number of 3-member committees.\nStep 1: Order matters for prizes: ⁷P₃ = 7! / 4! = 7 × 6 × 5 = 210 ways.\nStep 2: Order does not matter for committees: ⁷C₃ = 7! / (3!4!) = 210 / 6 = 35 committees.",
      },
      {
        heading: "4. Laws of Logarithms, Change of Base & Exponential Equations",
        content:
          "Logarithms are the inverses of exponential functions: for base a > 0 (a ≠ 1) and x > 0, y = logₐ x is equivalent to aʸ = x. Three core algebraic laws mirror the laws of indices: the product law logₐ(MN) = logₐ M + logₐ N, the quotient law logₐ(M/N) = logₐ M − logₐ N, and the power law logₐ(Mᵏ) = k logₐ M. Useful identities include logₐ 1 = 0, logₐ a = 1, and a^(logₐ x) = x. Common logarithms use base 10 (lg x) and natural logarithms use base e ≈ 2.718 (ln x).\n\nWhen logarithms with different bases appear in one equation, convert to a single base using the change-of-base formula logₐ b = (log_c b)/(log_c a), which implies logₐ b = 1/(log_b a). Exponential equations such as 3ˣ⁺¹ = 7 are solved by taking logarithms of both sides and pulling exponents down via the power law. Equations like 2²ˣ − 5(2ˣ) + 4 = 0 reduce to quadratics via the substitution u = 2ˣ.",
        bulletPoints: [
          "Logarithms are defined strictly for positive arguments: always reject extraneous roots that make any log argument ≤ 0.",
          "Never confuse logₐ(x + y) with logₐ x + logₐ y; sums inside a logarithm cannot be split.",
          "Linearising experimental curves y = axⁿ (log y = n log x + log a) or y = abˣ (log y = x log b + log a) allows constants a, b, and n to be read from straight-line gradients and intercepts.",
          "Combine multiple log terms of the same base into a single logarithm before converting to exponential form.",
        ],
        workedExample:
          "Problem: Solve the logarithmic equation log₂(x − 1) + log₂(x + 1) = 3.\nStep 1: Apply the product law: log₂[(x − 1)(x + 1)] = 3.\nStep 2: Expand product: log₂(x² − 1) = 3.\nStep 3: Convert to exponential form: x² − 1 = 2³ = 8.\nStep 4: Solve for x: x² = 9 → x = 3 or x = −3.\nStep 5: Check domain validity: at x = −3, (x − 1) = −4 < 0 (invalid). At x = 3, both (3 − 1) = 2 > 0 and (3 + 1) = 4 > 0.\nAnswer: x = 3.",
      },
    ],
    comparisonTable: {
      title: "Arithmetic Progression (AP) vs Geometric Progression (GP)",
      headers: ["Property", "Arithmetic Progression (AP)", "Geometric Progression (GP)"],
      rows: [
        ["Generating Rule", "Add constant d", "Multiply by constant r"],
        ["nth Term (Tₙ)", "a + (n − 1)d", "arⁿ⁻¹"],
        ["Sum of n Terms (Sₙ)", "(n/2)[2a + (n − 1)d]", "a(1 − rⁿ)/(1 − r), r ≠ 1"],
        ["Sum to Infinity (S∞)", "Does not exist (for d ≠ 0)", "a/(1 − r) if and only if |r| < 1"],
        ["Mean of x and z", "Arithmetic mean = (x + z)/2", "Geometric mean = √(xz)"],
      ],
    },
    diagram: {
      type: "flow",
      title: "Factorising a Cubic Polynomial",
      caption: "Step-by-step workflow using the Factor Theorem to find all roots of a cubic polynomial f(x).",
      nodes: [
        { label: "Test Divisors", sub: "Find c with f(c) = 0" },
        { label: "Linear Factor", sub: "Deduce (x − c) divides f(x)" },
        { label: "Divide f(x)", sub: "Get quadratic quotient q(x)" },
        { label: "Factor Quadratic", sub: "Split q(x) or use formula" },
        { label: "State All Roots", sub: "List all 3 solutions cleanly" },
      ],
    },
    examTips: [
      "Always check every solution of a logarithmic equation back in the original equation to discard any value that makes an argument zero or negative.",
      "In binomial expansions of (1 + ax)ⁿ, enclose the entire term (ax) in brackets before squaring or cubing so the coefficient a is also raised to the power.",
      "When counting arrangements with two items that must NOT sit together, subtract the 'together' count from the total unconstrained permutations rather than listing cases manually.",
      "For a polynomial division remainder involving two unknowns a and b, write out both remainder substitutions cleanly before solving simultaneously.",
    ],
    quickCheck: [
      {
        question: "Find the remainder when f(x) = 2x³ − 3x² + 4x − 5 is divided by (x − 2).",
        answer: "By the Remainder Theorem, R = f(2) = 2(8) − 3(4) + 4(2) − 5 = 16 − 12 + 8 − 5 = 7.",
      },
      {
        question: "Find the coefficient of x³ in the binomial expansion of (1 − 2x)⁵.",
        answer: "T₄ = ⁵C₃ (1)² (−2x)³ = 10 × (−8x³) = −80x³. The coefficient is −80.",
      },
      {
        question: "How many distinct permutations can be formed using all letters of the word 'BANANA'?",
        answer:
          "6 letters with 3 A's and 2 N's: 6! / (3! × 2!) = 720 / (6 × 2) = 60 distinct permutations.",
      },
      {
        question: "Solve 5ˣ = 20 correct to 3 significant figures.",
        answer: "Take lg of both sides: x lg 5 = lg 20 → x = lg 20 / lg 5 ≈ 1.3010 / 0.6990 ≈ 1.86.",
      },
    ],
  },

  {
    titles: ["Introductory Differentiation, Integration & Coordinate Geometry"],
    keywords: [
      "gradient of a curve",
      "stationary points",
      "area under a curve",
      "equation of a circle",
      "trigonometric identities",
      "coordinate geometry",
    ],
    overview:
      "Introductory calculus, analytic coordinate geometry, and trigonometric identities form the analytical core of Additional Mathematics. Coordinate geometry translates straight lines, perpendicularity, and circles into exact algebraic equations. Differentiation determines instantaneous rates of change, tangents, normals, and optimal stationary points, while definite integration computes exact areas bounded by curves and axes. Trigonometric identities simplify complex expressions and unlock all angles satisfying trigonometric equations over a given interval.",
    keyDefinitions: [
      {
        term: "Derivative (dy/dx)",
        definition:
          "The instantaneous rate of change of y with respect to x, geometrically equal to the gradient of the tangent to the curve y = f(x) at any point x.",
      },
      {
        term: "Stationary Point",
        definition:
          "A point on a curve where dy/dx = 0 (horizontal tangent), classified as a local maximum, local minimum, or horizontal point of inflexion.",
      },
      {
        term: "Definite Integral",
        definition:
          "The evaluated antiderivative ∫ₐᵇ f(x) dx = F(b) − F(a), representing the net signed area between y = f(x) and the x-axis from x = a to x = b.",
      },
      {
        term: "Normal to a Curve",
        definition:
          "The straight line perpendicular to the tangent at a given point on a curve, with gradient m_N = −1 / m_T.",
      },
      {
        term: "General Equation of a Circle",
        definition:
          "The expanded equation x² + y² + 2gx + 2fy + c = 0 representing a circle with centre (−g, −f) and radius r = √(g² + f² − c).",
      },
      {
        term: "Trigonometric Identity",
        definition:
          "An equation involving trigonometric functions, such as sin²θ + cos²θ ≡ 1, that holds true for every permissible value of the angle θ.",
      },
    ],
    sections: [
      {
        heading: "1. Coordinate Geometry: Straight Lines & Equation of a Circle",
        content:
          "Between two points A(x₁, y₁) and B(x₂, y₂), the distance is d = √[(x₂ − x₁)² + (y₂ − y₁)²], the midpoint is ((x₁ + x₂)/2, (y₁ + y₂)/2), and the gradient is m = (y₂ − y₁)/(x₂ − x₁). The equation of a straight line through (x₁, y₁) with gradient m is y − y₁ = m(x − x₁). Parallel lines have equal gradients (m₁ = m₂), while perpendicular lines satisfy m₁m₂ = −1. The perpendicular bisector of AB passes through its midpoint with gradient −1/m_AB.\n\nA circle with centre (a, b) and radius r satisfies the standard Cartesian equation (x − a)² + (y − b)² = r². Expanding gives the general form x² + y² + 2gx + 2fy + c = 0, whose centre (−g, −f) and radius √(g² + f² − c) are recovered cleanly by completing the square on both x and y. A tangent at a point P on the circle is perpendicular to the radius joining the centre to P, providing its gradient immediately. To find intersections of a line and a circle, substitute the linear equation into the circle equation and examine the quadratic discriminant Δ (Δ > 0 gives two points, Δ = 0 indicates tangency, Δ < 0 means no intersection).",
        bulletPoints: [
          "To recognise a circle equation, check that coefficients of x² and y² are equal and no xy term is present.",
          "If coefficients of x² and y² equal k ≠ 1, divide the entire equation by k before completing the square.",
          "The diameter endpoints A and B define a circle with centre at the midpoint of AB and radius equal to half the length AB.",
          "Shortest distance from an external point P to a circle equals (distance from P to centre) − radius.",
        ],
        workedExample:
          "Problem: Find the centre and radius of the circle x² + y² − 6x + 4y − 12 = 0, and find the equation of the tangent at the point P(6, 2).\nStep 1: Complete the square: (x − 3)² − 9 + (y + 2)² − 4 − 12 = 0 → (x − 3)² + (y + 2)² = 25.\nStep 2: Centre C is (3, −2) and radius r = √25 = 5.\nStep 3: Gradient of radius CP = (2 − (−2)) / (6 − 3) = 4/3.\nStep 4: Tangent is perpendicular to radius, so m_tangent = −3/4.\nStep 5: Equation of tangent at (6, 2): y − 2 = −(3/4)(x − 6) → 4y − 8 = −3x + 18 → 3x + 4y = 26.",
      },
      {
        heading: "2. Differentiation from First Principles, Gradient & Stationary Points",
        content:
          "Differentiation measures the limit of chord gradients as the interval h shrinks to zero: f'(x) = lim(h→0) [f(x + h) − f(x)]/h. Applying this to powers yields the fundamental power rule: if y = axⁿ, then dy/dx = anxⁿ⁻¹ (with the derivative of any constant equal to 0). Composite, product, and quotient expressions are differentiated using the chain rule dy/dx = (dy/du)(du/dx), product rule d(uv)/dx = u(dv/dx) + v(du/dx), and quotient rule d(u/v)/dx = [v(du/dx) − u(dv/dx)]/v².\n\nAt a stationary point on y = f(x), the tangent is horizontal so dy/dx = 0. Solving dy/dx = 0 locates the x-coordinates of all turning points. The second derivative test classifies each stationary point: if d²y/dx² < 0 it is a local maximum; if d²y/dx² > 0 it is a local minimum; if d²y/dx² = 0 check the sign change of dy/dx across the point to distinguish a maximum, minimum, or point of inflexion. In optimisation problems (maximising volume or minimising surface area), express the target quantity in terms of a single variable before setting its derivative to zero.",
        bulletPoints: [
          "Rewrite roots and fractions as fractional or negative powers (e.g., 3/x² = 3x⁻², √x = x^(1/2)) before differentiating.",
          "A function is increasing where dy/dx > 0 and decreasing where dy/dx < 0.",
          "For related rates of change, connect rates via the chain rule: dV/dt = (dV/dr)(dr/dt).",
          "Always compute BOTH x and y coordinates when asked for the coordinates of a stationary point.",
        ],
        workedExample:
          "Problem: Find and classify the stationary points of the curve y = x³ − 3x² − 9x + 5.\nStep 1: Differentiate: dy/dx = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).\nStep 2: Set dy/dx = 0 → x = −1 or x = 3.\nStep 3: Find y-coordinates:\n  At x = −1: y = (−1)³ − 3(−1)² − 9(−1) + 5 = −1 − 3 + 9 + 5 = 10 → (−1, 10).\n  At x = 3: y = 27 − 27 − 27 + 5 = −22 → (3, −22).\nStep 4: Compute second derivative d²y/dx² = 6x − 6:\n  At x = −1: d²y/dx² = −12 < 0 → (−1, 10) is a local maximum.\n  At x = 3: d²y/dx² = 12 > 0 → (3, −22) is a local minimum.",
      },
      {
        heading: "3. Indefinite & Definite Integration and Area Under a Curve",
        content:
          "Integration reverses differentiation: ∫ axⁿ dx = [axⁿ⁺¹ / (n + 1)] + C for all n ≠ −1, where C is the arbitrary constant of integration determined whenever a boundary point (x₀, y₀) on the curve is known. Linear composite powers integrate via ∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + C. Always expand brackets or divide polynomial fractions term-by-term before integrating.\n\nA definite integral ∫ₐᵇ f(x) dx = [F(x)]ₐᵇ = F(b) − F(a) eliminates C and calculates the signed area between the curve y = f(x) and the x-axis from x = a to x = b. Regions lying below the x-axis yield negative integral values; therefore, if a curve crosses the x-axis inside [a, b], split the integral at every x-intercept and add the absolute values to obtain total geometric area. The area enclosed between an upper curve y = f(x) and lower curve y = g(x) between their intersection points x = a and x = b is ∫ₐᵇ [f(x) − g(x)] dx.",
        bulletPoints: [
          "Never forget the '+ C' on indefinite integrals; omitting it loses accuracy marks in GCE examinations.",
          "Sketch the curve first to see whether any portion dips below the x-axis within the limits of integration.",
          "Volume of revolution formed by rotating y = f(x) around the x-axis from a to b is V = π ∫ₐᵇ y² dx.",
          "In kinematics, velocity v = ds/dt and acceleration a = dv/dt; inversely, s = ∫ v dt and v = ∫ a dt.",
        ],
        workedExample:
          "Problem: Find the exact area enclosed between the curve y = 6x − x², the x-axis, and the vertical lines x = 1 and x = 4.\nStep 1: Check sign on [1, 4]: y = x(6 − x) > 0 for all x ∈ (0, 6), so the curve lies entirely above the x-axis.\nStep 2: Set up definite integral: Area = ∫₁⁴ (6x − x²) dx.\nStep 3: Integrate term-by-term: [3x² − x³/3]₁⁴.\nStep 4: Evaluate at upper limit x = 4: 3(16) − 64/3 = 48 − 64/3 = 80/3.\nStep 5: Evaluate at lower limit x = 1: 3(1) − 1/3 = 8/3.\nStep 6: Subtract: Area = 80/3 − 8/3 = 72/3 = 24 square units.",
      },
      {
        heading: "4. Trigonometric Identities, Double Angles & Trigonometric Equations",
        content:
          "Fundamental trigonometric identities link the six circular functions (sin, cos, tan, cosec = 1/sin, sec = 1/cos, cot = 1/tan). The quotient identity tan θ ≡ sin θ / cos θ and the three Pythagorean identities sin²θ + cos²θ ≡ 1, 1 + tan²θ ≡ sec²θ, and 1 + cot²θ ≡ cosec²θ allow any squared trigonometric term to be rewritten in terms of another. Compound-angle formulas sin(A ± B) = sin A cos B ± cos A sin B and cos(A ± B) = cos A cos B ∓ sin A sin B generate the double-angle identities sin 2A ≡ 2 sin A cos A and cos 2A ≡ cos²A − sin²A ≡ 2cos²A − 1 ≡ 1 − 2sin²A.\n\nTo solve a trigonometric equation over an interval such as 0° ≤ θ ≤ 360°, first use identities to express the equation in a single trigonometric function of a single angle, factorise or solve quadratically, find the acute principal reference angle α, and use the ASTC (All–Sin–Tan–Cos) quadrant rule to list every angle in the specified domain. For equations involving multiple angles like sin 2θ = k, adjust the search range to 0° ≤ 2θ ≤ 720° BEFORE dividing final angles by 2.",
        bulletPoints: [
          "To prove an identity LHS ≡ RHS, work on one side at a time (usually the more complex side) without moving terms across the equals sign.",
          "Quadrant angles from acute α: Q1 = α, Q2 = 180° − α, Q3 = 180° + α, Q4 = 360° − α.",
          "Never divide both sides of a trigonometric equation by sin θ or cos θ; instead bring all terms to one side and factorise so roots like sin θ = 0 are not lost.",
          "Exact values for 30°, 45°, and 60° (sin 30° = 1/2, cos 30° = √3/2, tan 45° = 1) should be recalled without a calculator.",
        ],
        workedExample:
          "Problem: Solve 2cos²θ + sin θ − 1 = 0 for 0° ≤ θ ≤ 360°.\nStep 1: Replace cos²θ with 1 − sin²θ: 2(1 − sin²θ) + sin θ − 1 = 0.\nStep 2: Simplify: 2 − 2sin²θ + sin θ − 1 = 0 → 2sin²θ − sin θ − 1 = 0.\nStep 3: Factorise: (2sin θ + 1)(sin θ − 1) = 0.\nStep 4: Solve each factor:\n  sin θ = 1 → θ = 90°.\n  sin θ = −1/2 → acute reference angle α = 30°; sine is negative in Q3 and Q4 → θ = 180° + 30° = 210° and θ = 360° − 30° = 330°.\nAnswer: θ = 90°, 210°, 330°.",
      },
    ],
    comparisonTable: {
      title: "Standard Introductory Differentiation & Integration Rules",
      headers: ["Function f(x)", "Derivative f'(x)", "Indefinite Integral ∫ f(x) dx"],
      rows: [
        ["k (constant)", "0", "kx + C"],
        ["xⁿ (n ≠ −1)", "nxⁿ⁻¹", "xⁿ⁺¹ / (n + 1) + C"],
        ["(ax + b)ⁿ (n ≠ −1)", "an(ax + b)ⁿ⁻¹", "(ax + b)ⁿ⁺¹ / [a(n + 1)] + C"],
        ["sin(ax)", "a cos(ax)", "−(1/a) cos(ax) + C"],
        ["cos(ax)", "−a sin(ax)", "(1/a) sin(ax) + C"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Area Under Curve y = 6x − x²",
      caption: "Definite integral ∫₁⁴ (6x − x²) dx = 24 sq. units shaded under the parabola with peak at (3, 9).",
      xLabel: "x",
      yLabel: "y",
      xMax: 6,
      yMax: 10,
      curves: [
        {
          label: "y = 6x − x²",
          points: [
            [0, 0],
            [0.5, 2.75],
            [1, 5],
            [1.5, 6.75],
            [2, 8],
            [2.5, 8.75],
            [3, 9],
            [3.5, 8.75],
            [4, 8],
            [4.5, 6.75],
            [5, 5],
            [5.5, 2.75],
            [6, 0],
          ],
          dashed: false,
        },
      ],
      markers: [{ x: 3, y: 9, label: "Max (3, 9)" }],
      shade: { curve: 0, from: 1, to: 4 },
    },
    examTips: [
      "Always state clearly whether a stationary point is a maximum or minimum by showing the numerical sign of d²y/dx² (or a gradient sign table) rather than merely guessing.",
      "When evaluating a definite integral with negative lower limits, wrap every substituted value in brackets to avoid sign mistakes when subtracting F(a) from F(b).",
      "In trigonometric equations involving 2θ or 3θ, expand the domain BEFORE finding all angles and divide by 2 or 3 only at the very last step.",
      "For circle–tangent questions, check first that the given point actually lies on the circle; if it is external, use the discriminant Δ = 0 condition on the line y = mx + c.",
    ],
    quickCheck: [
      {
        question: "Find the equation of the line perpendicular to y = 2x − 5 passing through (4, 1).",
        answer:
          "Perpendicular gradient m = −1/2. Equation: y − 1 = −(1/2)(x − 4) → y = −(1/2)x + 3 (or x + 2y = 6).",
      },
      {
        question: "Differentiate y = (3x − 2)⁴ using the chain rule.",
        answer: "dy/dx = 4(3x − 2)³ × 3 = 12(3x − 2)³.",
      },
      {
        question: "Evaluate ∫₀² (3x² + 2) dx.",
        answer: "[x³ + 2x]₀² = (8 + 4) − 0 = 12.",
      },
      {
        question: "Express cos 2θ entirely in terms of sin θ and hence find cos 2θ when sin θ = 3/5.",
        answer: "cos 2θ = 1 − 2sin²θ = 1 − 2(9/25) = 1 − 18/25 = 7/25.",
      },
    ],
  },

  {
    titles: ["Differentiation, Integration, Partial Fractions & ODEs"],
    keywords: [
      "implicit and parametric differentiation",
      "integration by parts",
      "partial fractions",
      "separable differential equations",
      "maclaurin series",
      "advanced calculus",
    ],
    overview:
      "Advanced Level Pure Mathematics deepens calculus to handle implicit curves, parametric paths, rational functions, power-series expansions, and differential equations. Implicit and parametric differentiation find gradients where y cannot be isolated explicitly. Partial fractions decompose complex rational integrands into elementary logarithmic and power forms, while substitution and integration by parts unlock non-standard integrals. Maclaurin series approximate transcendental functions as polynomials, and separable ordinary differential equations (ODEs) model exponential growth, radioactive decay, and cooling processes.",
    keyDefinitions: [
      {
        term: "Implicit Differentiation",
        definition:
          "Differentiating an equation F(x, y) = 0 directly with respect to x using the chain rule d[g(y)]/dx = g'(y)·(dy/dx) without first isolating y.",
      },
      {
        term: "Parametric Equations",
        definition:
          "Expressions x = f(t) and y = g(t) defining coordinates in terms of an auxiliary parameter t, with gradient dy/dx = (dy/dt) / (dx/dt).",
      },
      {
        term: "Partial Fractions",
        definition:
          "The decomposition of a proper rational function P(x)/Q(x) into a sum of simpler fractions whose denominators are the linear or irreducible quadratic factors of Q(x).",
      },
      {
        term: "Integration by Parts",
        definition:
          "The integration formula ∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx, derived by integrating the product rule of differentiation.",
      },
      {
        term: "Maclaurin Series",
        definition:
          "The power series expansion of an infinitely differentiable function about x = 0: f(x) = f(0) + f'(0)x + [f''(0)/2!]x² + [f'''(0)/3!]x³ + ...",
      },
      {
        term: "Separable Differential Equation",
        definition:
          "A first-order ODE of the form dy/dx = f(x)g(y) that can be rearranged into [1/g(y)] dy = f(x) dx and solved by integrating both sides.",
      },
    ],
    sections: [
      {
        heading: "1. Implicit & Parametric Differentiation and Higher Derivatives",
        content:
          "Many geometric curves such as circles, ellipses, and rotated conics (e.g., x² + 3xy + y² = 5) cannot easily be rewritten as y = f(x). Implicit differentiation differentiates each term with respect to x, treating y as a function of x: d(yⁿ)/dx = nyⁿ⁻¹(dy/dx), and product terms like xy require the product rule d(xy)/dx = x(dy/dx) + y. After differentiating, collect all dy/dx terms on one side and factor out dy/dx. Logarithmic differentiation—taking ln of both sides before differentiating—handles variable powers such as y = xˣ cleanly.\n\nFor a curve defined parametrically by x = x(t) and y = y(t), the chain rule yields the first derivative dy/dx = (dy/dt) ÷ (dx/dt) (provided dx/dt ≠ 0). Critically, the second derivative is NOT (d²y/dt²)/(d²x/dt²); instead, differentiate dy/dx with respect to t and divide again by dx/dt: d²y/dx² = [d/dt (dy/dx)] ÷ (dx/dt). Horizontal tangents occur where dy/dt = 0 (with dx/dt ≠ 0), and vertical tangents occur where dx/dt = 0 (with dy/dt ≠ 0).",
        bulletPoints: [
          "Standard A-Level derivatives: d(eᵏˣ)/dx = keᵏˣ, d(ln x)/dx = 1/x, d(tan x)/dx = sec²x, d(arcsin x)/dx = 1/√(1 − x²), d(arctan x)/dx = 1/(1 + x²).",
          "At any given point (x₀, y₀), substitute numbers immediately after differentiating implicitly to find the numerical gradient faster.",
          "For parametric curves, express tangent and normal equations using the coordinates (x(t₀), y(t₀)) and gradient evaluated at t = t₀.",
          "Remember d(aˣ)/dx = aˣ ln a for any positive constant base a.",
        ],
        workedExample:
          "Problem A: Find dy/dx at (1, 1) on the implicit curve x² + 3xy + y² = 5.\nStep 1: Differentiate term-by-term w.r.t. x: 2x + [3x(dy/dx) + 3y] + 2y(dy/dx) = 0.\nStep 2: Group dy/dx terms: (3x + 2y)(dy/dx) = −(2x + 3y) → dy/dx = −(2x + 3y)/(3x + 2y).\nStep 3: At (1, 1): dy/dx = −(2 + 3)/(3 + 2) = −5/5 = −1.\nProblem B: Given x = t² and y = t³ − 3t, find dy/dx at t = 2.\nStep 1: dx/dt = 2t and dy/dt = 3t² − 3.\nStep 2: dy/dx = (3t² − 3)/(2t). At t = 2: dy/dx = (12 − 3)/4 = 9/4.",
      },
      {
        heading: "2. Partial Fractions & Advanced Integration (Substitution & By Parts)",
        content:
          "Before decomposing P(x)/Q(x) into partial fractions, check that the fraction is proper (degree of P < degree of Q); if improper, perform polynomial long division first. Denominator factors dictate the template: distinct linear factors (x − a)(x − b) split as A/(x − a) + B/(x − b); a repeated linear factor (x − a)² needs A/(x − a) + B/(x − a)²; and an irreducible quadratic factor (x² + c) requires (Bx + C)/(x² + c). Integrating linear partial fractions immediately produces natural logarithms via ∫ f'(x)/f(x) dx = ln|f(x)| + C.\n\nTwo further pillars handle non-rational integrals. Substitution replaces a composite inner expression u = g(x) with du = g'(x) dx (and converts limits u(a), u(b) for definite integrals so back-substitution is unnecessary); trigonometric substitutions such as x = a sin θ handle √(a² − x²) and x = a tan θ handles 1/(a² + x²). Integration by parts ∫ u(dv/dx) dx = uv − ∫ v(du/dx) dx follows the LIATE priority order for choosing u (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential). Notably, ∫ ln x dx is integrated by setting u = ln x and dv/dx = 1.",
        bulletPoints: [
          "Always include absolute value bars in ∫ (1/x) dx = ln|x| + C.",
          "For ∫ eᵃˣ sin(bx) dx, apply integration by parts twice and solve algebraically for the original integral I.",
          "Recognise reverse chain-rule patterns instantly: ∫ f'(x)[f(x)]ⁿ dx = [f(x)]ⁿ⁺¹/(n + 1) + C.",
          "Use trigonometric double-angle identities sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2 to integrate even powers of sine and cosine.",
        ],
        workedExample:
          "Problem A: Express (5x + 1)/[(x − 1)(x + 2)] in partial fractions and hence integrate it.\nStep 1: Set (5x + 1)/[(x − 1)(x + 2)] ≡ A/(x − 1) + B/(x + 2) → 5x + 1 ≡ A(x + 2) + B(x − 1).\nStep 2: Put x = 1: 6 = 3A → A = 2. Put x = −2: −9 = −3B → B = 3.\nStep 3: ∫ [2/(x − 1) + 3/(x + 2)] dx = 2 ln|x − 1| + 3 ln|x + 2| + C.\nProblem B: Find ∫ x e²ˣ dx using integration by parts.\nStep 1: Choose u = x (du/dx = 1) and dv/dx = e²ˣ (v = (1/2)e²ˣ).\nStep 2: Apply formula: (1/2)x e²ˣ − ∫ (1/2)e²ˣ dx = (1/2)x e²ˣ − (1/4)e²ˣ + C.",
      },
      {
        heading: "3. Maclaurin Series Expansions & Small-Angle Approximations",
        content:
          "Maclaurin's Theorem approximates smooth functions near x = 0 by an infinite polynomial series: f(x) = f(0) + x f'(0) + (x²/2!)f''(0) + (x³/3!)f'''(0) + ... Provided the series converges for a given range of x (its interval of convergence), truncating after the first few terms yields accurate numerical approximations and enables integration of functions lacking elementary antiderivatives (such as e^(−x²)).\n\nStandard GCE Maclaurin expansions include: eˣ = 1 + x + x²/2! + x³/3! + ... (all real x); sin x = x − x³/3! + x⁵/5! − ... (all real x, radians); cos x = 1 − x²/2! + x⁴/4! − ... (all real x, radians); ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... (−1 < x ≤ 1); and the general binomial series (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + ... (|x| < 1 for non-integer n). Taking the leading terms gives the small-angle approximations (for θ in radians): sin θ ≈ θ, tan θ ≈ θ, and cos θ ≈ 1 − θ²/2.",
        bulletPoints: [
          "All angles in Maclaurin series for sin x, cos x, and tan x MUST be in radians, never degrees.",
          "Compound series like eˣ sin x or ln[(1 + x)/(1 − x)] are obtained faster by multiplying or subtracting standard series than by repeated differentiation.",
          "To expand (a + bx)ⁿ for non-integer n, first factor out aⁿ to obtain aⁿ(1 + bx/a)ⁿ, valid for |bx/a| < 1.",
          "Check alternating signs and factorials carefully: ln(1 + x) has denominators n (not n!).",
        ],
        workedExample:
          "Problem: Derive the Maclaurin series for f(x) = ln(1 + x) up to x³ and use it to estimate ln(1.1).\nStep 1: Evaluate derivatives at x = 0:\n  f(x) = ln(1 + x) → f(0) = 0.\n  f'(x) = (1 + x)⁻¹ → f'(0) = 1.\n  f''(x) = −(1 + x)⁻² → f''(0) = −1.\n  f'''(x) = 2(1 + x)⁻³ → f'''(0) = 2.\nStep 2: Substitute into Maclaurin formula:\n  ln(1 + x) ≈ 0 + 1·x + (−1/2!)x² + (2/3!)x³ = x − x²/2 + x³/3.\nStep 3: Put x = 0.1 (valid since |0.1| < 1):\n  ln(1.1) ≈ 0.1 − (0.01)/2 + (0.001)/3 = 0.1 − 0.005 + 0.000333 = 0.09533 (to 5 d.p.).",
      },
      {
        heading: "4. First-Order Separable Differential Equations & Modelling",
        content:
          "A differential equation relates an unknown function to one or more of its derivatives. In a first-order separable ODE, dy/dx = f(x)g(y), all y-terms can be moved to the left with dy and all x-terms to the right with dx: ∫ [1/g(y)] dy = ∫ f(x) dx. Integrating both sides introduces a single arbitrary constant C (often written ln A when logarithmic terms dominate, allowing clean exponentiation), producing the general solution representing a family of curves.\n\nApplying a boundary or initial condition (such as y = y₀ when x = x₀) fixes the exact value of C and yields the particular solution. Differential equations underpin physical and biological modelling: radioactive decay and population growth obey dN/dt = kN → N = N₀ eᵏᵗ; Newton's Law of Cooling states dθ/dt = −k(θ − θ_room), showing exponential approach to ambient temperature; and logistic growth dP/dt = kP(M − P) is solved by separating variables and applying partial fractions.",
        bulletPoints: [
          "Write the constant of integration C on only ONE side of the separated integral equation.",
          "When both sides integrate to logarithms (e.g., ln|y| = kx + ln A), exponentiate neatly to y = Aeᵏˣ.",
          "In proportionality statements like 'rate of decrease is proportional to excess temperature', include a negative sign: dθ/dt = −k(θ − θ₀) with k > 0.",
          "Always express the final particular solution explicitly as y = f(x) whenever algebraically possible.",
        ],
        workedExample:
          "Problem: Solve the differential equation dy/dx = 2xy² given that y = 1 when x = 0.\nStep 1: Separate variables: y⁻² dy = 2x dx.\nStep 2: Integrate both sides: ∫ y⁻² dy = ∫ 2x dx → −y⁻¹ = x² + C.\nStep 3: Apply initial condition x = 0, y = 1:\n  −(1)⁻¹ = 0² + C → C = −1.\nStep 4: Substitute C = −1: −1/y = x² − 1 → 1/y = 1 − x².\nStep 5: Isolate y: y = 1 / (1 − x²).\nStep 6: Check: dy/dx = −(−2x)/(1 − x²)² = 2x · [1/(1 − x²)]² = 2xy².",
      },
    ],
    comparisonTable: {
      title: "Partial Fraction Templates for Proper Rational Functions P(x)/Q(x)",
      headers: ["Denominator Factor Type", "Example Denominator", "Partial Fraction Form", "Typical Integral Term"],
      rows: [
        ["Distinct linear", "(x − a)(x − b)", "A/(x − a) + B/(x − b)", "A ln|x − a| + B ln|x − b|"],
        ["Repeated linear", "(x − a)²", "A/(x − a) + B/(x − a)²", "A ln|x − a| − B/(x − a)"],
        ["Irreducible quadratic", "(x − a)(x² + c²)", "A/(x − a) + (Bx + C)/(x² + c²)", "ln and arctan(x/c) terms"],
        ["Improper (deg P ≥ deg Q)", "x² / (x − 1)", "Long divide first: Q_poly + R/(x − 1)", "Polynomial + logarithmic term"],
      ],
    },
    diagram: {
      type: "hierarchy",
      title: "Advanced Integration Techniques",
      caption: "Decision map for selecting the fastest integration technique based on the structure of the integrand.",
      root: { label: "∫ f(x) dx Strategy", sub: "Match integrand pattern to method" },
      nodes: [
        {
          label: "Substitution",
          sub: "Composite f'(x)·g(f(x))",
          children: ["Set u = inner function", "Replace dx = du/u'", "Change definite limits"],
        },
        {
          label: "Partial Fractions",
          sub: "Rational P(x)/Q(x)",
          children: ["Divide if improper", "Factorise Q(x)", "Integrate to ln|...|"],
        },
        {
          label: "By Parts (LIATE)",
          sub: "Products like x·eˣ, ln x",
          children: ["Pick u via LIATE", "uv − ∫ v du", "Repeat for eˣ sin x"],
        },
        {
          label: "Trig Identities",
          sub: "Powers of sin, cos, tan",
          children: ["sin²x = (1−cos 2x)/2", "sec²x integrates to tan x"],
        },
      ],
    },
    examTips: [
      "Always check the degree of numerator versus denominator before writing partial fractions—forgetting to perform polynomial division on an improper fraction invalidates the entire solution.",
      "When evaluating definite integrals by substitution, convert the x-limits into u-limits immediately and write the new limits cleanly on the integral sign.",
      "In parametric second derivatives, never divide d²y/dt² by d²x/dt²; always compute [d(dy/dx)/dt] ÷ (dx/dt).",
      "For Maclaurin expansions, explicitly state the range of validity (e.g., |x| < 1/2) whenever the binomial or logarithmic series is used.",
    ],
    quickCheck: [
      {
        question: "Find dy/dx for the implicit curve x² + y² = 25.",
        answer: "Differentiating w.r.t. x gives 2x + 2y(dy/dx) = 0 → dy/dx = −x/y.",
      },
      {
        question: "Use integration by parts to find ∫ ln x dx.",
        answer:
          "Let u = ln x (du/dx = 1/x) and dv/dx = 1 (v = x). Then ∫ ln x dx = x ln x − ∫ x(1/x) dx = x ln x − x + C.",
      },
      {
        question: "State the first three non-zero terms of the Maclaurin expansion of cos(2x).",
        answer:
          "Replacing x by 2x in cos x = 1 − x²/2! + x⁴/4! − ... gives cos(2x) = 1 − 2x² + (2/3)x⁴.",
      },
      {
        question: "Solve dy/dx = 3y given y(0) = 4.",
        answer:
          "∫ (1/y) dy = ∫ 3 dx → ln|y| = 3x + C → y = Ae³ˣ. At x = 0, y = 4 gives A = 4, so y = 4e³ˣ.",
      },
    ],
  },

  {
    titles: ["Complex Numbers, Vectors & Mechanics (Dynamics & Statics)"],
    keywords: [
      "argand diagrams",
      "de moivre theorem",
      "3d vectors",
      "projectile motion",
      "friction and rigid bodies",
      "impulse and momentum",
    ],
    overview:
      "This Pure Mathematics with Mechanics module pairs complex analysis and three-dimensional vector geometry with classical Newtonian dynamics and statics. Complex numbers expand algebra beyond the real line through Argand diagrams, polar form, and De Moivre's Theorem. Three-dimensional vectors use the scalar product to determine angles, lines, and planes in space. Mechanics applies Newton's laws to two-dimensional projectile trajectories, direct collisions via impulse and momentum, and rigid-body equilibrium under friction and moments.",
    keyDefinitions: [
      {
        term: "Modulus & Argument",
        definition:
          "For z = x + iy, the modulus is |z| = r = √(x² + y²) (distance from origin on the Argand diagram) and the principal argument θ = arg(z) ∈ (−π, π] is the angle measured from the positive real axis.",
      },
      {
        term: "De Moivre's Theorem",
        definition:
          "For any real angle θ and integer (or rational) power n, (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).",
      },
      {
        term: "Scalar (Dot) Product",
        definition:
          "For 3D vectors a and b, a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ; two non-zero vectors are perpendicular if and only if a · b = 0.",
      },
      {
        term: "Projectile Trajectory",
        definition:
          "The parabolic path followed by a particle launched under constant downward gravitational acceleration g with zero air resistance, combining uniform horizontal velocity with vertical SUVAT motion.",
      },
      {
        term: "Impulse (J)",
        definition:
          "The vector product of force and contact duration J = Ft (or ∫ F dt), equal to the change in linear momentum mv − mu (measured in N s or kg m/s).",
      },
      {
        term: "Limiting Friction",
        definition:
          "The maximum static frictional force F_max = μR opposing impending relative motion between rough surfaces, where μ is the coefficient of friction and R is the normal reaction.",
      },
    ],
    sections: [
      {
        heading: "1. Complex Numbers, Argand Diagrams & De Moivre's Theorem",
        content:
          "A complex number has Cartesian form z = x + iy where x, y ∈ ℝ and i² = −1. Addition and subtraction combine real and imaginary parts separately; division multiplies numerator and denominator by the complex conjugate z* = x − iy so that zz* = x² + y² is purely real. By the Conjugate Root Theorem, non-real roots of any polynomial equation with real coefficients always occur in complex conjugate pairs a ± ib.\n\nRepresenting z = x + iy as the point (x, y) on an Argand diagram introduces polar (modulus–argument) form z = r(cos θ + i sin θ) = re^(iθ). Multiplying two complex numbers multiplies their moduli and adds their arguments; dividing divides moduli and subtracts arguments. De Moivre's Theorem [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ) computes large powers instantly, derives multiple-angle trigonometric identities (like cos 3θ), and finds all n distinct nth roots of a complex number spaced evenly by 2π/n around a circle of radius r^(1/n). Common Argand loci include |z − z₀| = R (circle centre z₀, radius R), |z − z₁| = |z − z₂| (perpendicular bisector), and arg(z − z₀) = α (half-line from z₀).",
        bulletPoints: [
          "Always sketch z on an Argand diagram before computing arg(z) so the angle lies in the correct quadrant within (−π, π].",
          "Euler's identities link trig and powers: z + 1/z = 2 cos θ and z − 1/z = 2i sin θ when |z| = 1.",
          "The n distinct nth roots of r cis θ are r^(1/n) cis[(θ + 2kπ)/n] for k = 0, 1, ..., n − 1.",
          "In a locus |z − (a + ib)| = R, rewrite any plus sign inside as a minus: |z + 2 − 3i| = |z − (−2 + 3i)|.",
        ],
        workedExample:
          "Problem: Express z = 1 + i√3 in modulus–argument form and use De Moivre's Theorem to evaluate z⁶.\nStep 1: Modulus r = |z| = √(1² + (√3)²) = √4 = 2.\nStep 2: Both x > 0 and y > 0 (first quadrant), so arg(z) = arctan(√3 / 1) = π/3.\nStep 3: Polar form: z = 2(cos(π/3) + i sin(π/3)).\nStep 4: Apply De Moivre's Theorem for n = 6:\n  z⁶ = 2⁶ [cos(6 × π/3) + i sin(6 × π/3)] = 64(cos 2π + i sin 2π) = 64(1 + 0i) = 64.",
      },
      {
        heading: "2. 3D Vectors, Scalar (Dot) Product, Vector Lines & Planes",
        content:
          "In three-dimensional Cartesian space, vectors are expressed in terms of mutually perpendicular unit vectors i, j, k as a = a₁i + a₂j + a₃k with magnitude |a| = √(a₁² + a₂² + a₃²). The scalar product a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ directly determines the angle θ between two vectors and tests orthogonality (a · b = 0). A straight line passing through point A (position vector a) in direction d has vector equation r = a + λd (where λ ∈ ℝ), or Cartesian form (x − a₁)/d₁ = (y − a₂)/d₂ = (z − a₃)/d₃.\n\nTwo lines in 3D can intersect (consistent simultaneous equations for λ and μ), be parallel (direction vectors are scalar multiples), or be skew (neither parallel nor intersecting). A plane with normal vector n = (n₁, n₂, n₃)ᵀ passing through point a satisfies the scalar-product equation r · n = a · n, expanding to Cartesian form n₁x + n₂y + n₃z = d. The angle between two planes equals the acute angle between their normal vectors, while the angle α between a line (direction d) and a plane (normal n) satisfies sin α = |d · n| / (|d||n|).",
        bulletPoints: [
          "To find the intersection of a line r = a + λd and a plane r · n = p, substitute (a + λd) · n = p and solve for the scalar λ.",
          "The shortest distance from a point P to a line occurs at the foot of the perpendicular F where PF · d = 0.",
          "Always take the acute angle between two lines using cos θ = |d₁ · d₂| / (|d₁||d₂|).",
          "In 3D skew-line checks, solve any two component equations for λ and μ, then substitute both into the third component equation to test consistency.",
        ],
        workedExample:
          "Problem: Find the angle between the 3D vectors a = 2i − j + 2k and b = i + 2j − 2k.\nStep 1: Compute scalar product: a · b = (2)(1) + (−1)(2) + (2)(−2) = 2 − 2 − 4 = −4.\nStep 2: Compute magnitudes:\n  |a| = √(2² + (−1)² + 2²) = √9 = 3.\n  |b| = √(1² + 2² + (−2)²) = √9 = 3.\nStep 3: Apply cos θ = (a · b) / (|a||b|) = −4 / (3 × 3) = −4/9.\nStep 4: θ = arccos(−4/9) ≈ 116.4°.",
      },
      {
        heading: "3. Projectile Motion, Impulse, Momentum & Direct Impact",
        content:
          "A projectile launched from the origin with initial speed u at elevation angle θ decomposes into independent horizontal and vertical motions: horizontally, acceleration is zero so v_x = u cos θ and x = (u cos θ)t; vertically, constant downward gravity gives v_y = u sin θ − gt and y = (u sin θ)t − (1/2)gt². Eliminating t produces the Cartesian trajectory equation y = x tan θ − [gx² / (2u²)] sec²θ. Maximum height H = (u² sin²θ)/(2g) occurs when v_y = 0; total time of flight on level ground is T = (2u sin θ)/g; and horizontal range is R = (u² sin 2θ)/g, maximised at θ = 45°.\n\nIn linear dynamics, Newton's Second Law F = ma leads to the Principle of Conservation of Linear Momentum for isolated collisions: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (taking one direction as strictly positive). Impulse J = m(v − u) equals the force–time integral. For direct elastic or inelastic impacts between smooth spheres, Newton's Experimental Law of Restitution relates relative separation speed to relative approach speed: v₂ − v₁ = e(u₁ − u₂), where the coefficient of restitution e lies in [0, 1] (e = 1 perfectly elastic, e = 0 perfectly inelastic coalescence). Kinetic energy lost during impact equals initial KE minus final KE.",
        bulletPoints: [
          "Speed at any instant during projectile flight is v = √(v_x² + v_y²), with direction angle tan φ = v_y / v_x.",
          "Standard GCE acceleration due to gravity is g = 9.8 m/s² (or 10 m/s² when explicitly specified by the question).",
          "In collision equations, choose one positive direction arrow at the top of the working and attach negative signs to all reversed velocities.",
          "For oblique or direct rebound against a fixed smooth wall, v = −eu (speed multiplied by e in the reverse direction).",
        ],
        workedExample:
          "Problem: A ball is projected from level ground with speed u = 20 m/s at 45° above the horizontal (take g = 10 m/s²). Find the trajectory equation, time of flight, maximum height, and horizontal range.\nStep 1: Initial components: u_x = 20 cos 45° = 10√2 m/s, u_y = 20 sin 45° = 10√2 m/s.\nStep 2: Trajectory: y = x tan 45° − [10 x² / (2 × 400 × cos²45°)] = x − (10 x²)/(400) = x − x²/40.\nStep 3: Maximum height (when v_y = 0): H = (u_y)² / (2g) = 200 / 20 = 10 m (at x = 20 m).\nStep 4: Time of flight: T = 2u_y / g = (20√2) / 10 = 2√2 ≈ 2.83 s.\nStep 5: Horizontal range: R = u² sin 90° / g = 400 / 10 = 40 m.",
      },
      {
        heading: "4. Statics of Rigid Bodies, Friction & Moments in Equilibrium",
        content:
          "A rigid body remains in static equilibrium if and only if two vector conditions hold simultaneously: (1) the resultant force in any two perpendicular directions is zero (ΣF_x = 0 and ΣF_y = 0), and (2) the algebraic sum of moments about ANY chosen pivot point is zero (ΣM_clockwise = ΣM_anticlockwise). The moment of a force F about a pivot is M = Fd where d is the perpendicular distance from the pivot to the line of action of F. Uniform rods and ladders have their weight W acting vertically downward through their geometric midpoint.\n\nWhen a body rests on a rough surface, friction F opposes the direction of potential slipping and satisfies F ≤ μR, reaching its maximum value F = μR only in limiting equilibrium (on the point of sliding). At a smooth wall or peg, no friction acts, so the contact reaction is purely perpendicular to the surface. Choosing the pivot at a point where two unknown forces act (such as the foot of a ladder where both normal reaction R and friction F act) immediately eliminates both unknowns from the moment equation.",
        bulletPoints: [
          "Draw a clear free-body diagram marking every weight, normal reaction, tension, and friction arrow before writing equations.",
          "Resolve forces parallel and perpendicular to an inclined plane of angle α: weight components are mg sin α down the slope and mg cos α into the slope.",
          "Never assume F = μR unless the question states the body is 'in limiting equilibrium', 'about to slip', or asks for the 'least value of μ'.",
          "For a hinged rod, represent the unknown hinge force by horizontal and vertical components X and Y, then find total magnitude √(X² + Y²).",
        ],
        workedExample:
          "Problem: A uniform ladder AB of length 4 m and mass 20 kg (g = 10 m/s², weight W = 200 N) leans against a smooth vertical wall at 60° to rough horizontal ground in limiting equilibrium. Find the reactions and the coefficient of friction μ.\nStep 1: Vertical equilibrium: normal reaction at ground R = W = 200 N.\nStep 2: Horizontal equilibrium: friction at ground F = S (normal reaction at smooth wall).\nStep 3: Take moments about the base A (eliminating R and F):\n  Clockwise moment of weight = W × (2 cos 60°) = 200 × 1 = 200 N m.\n  Anticlockwise moment of S = S × (4 sin 60°) = S × 2√3 N m.\nStep 4: Equate moments: 2√3 S = 200 → S = 100/√3 ≈ 57.7 N, so F = 57.7 N.\nStep 5: Limiting friction F = μR → μ = (100/√3) / 200 = 1 / (2√3) = √3/6 ≈ 0.289.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Mechanical Collision Types & Equilibrium Conditions",
      headers: ["Concept / Case", "Governing Equation", "Restitution / Friction", "Energy / Force Behaviour"],
      rows: [
        ["Perfectly Elastic Impact", "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂", "e = 1", "Total kinetic energy conserved"],
        ["Inelastic Impact", "v₂ − v₁ = e(u₁ − u₂)", "0 < e < 1", "Some KE converted to heat/sound"],
        ["Coalescence (Stick)", "m₁u₁ + m₂u₂ = (m₁ + m₂)v", "e = 0", "Maximum kinetic energy lost"],
        ["Limiting Static Equilibrium", "ΣF_x = 0, ΣF_y = 0, ΣM = 0", "F = μR", "Body on the point of slipping"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Projectile Trajectory (u = 20 m/s, 45°)",
      caption: "Parabolic path y = x − x²/40 (g = 10 m/s²) reaching maximum height 10 m at x = 20 m and range 40 m.",
      xLabel: "Horizontal Distance x (m)",
      yLabel: "Height y (m)",
      xMax: 45,
      yMax: 12,
      curves: [
        {
          label: "y = x − x²/40",
          points: [
            [0, 0],
            [5, 4.38],
            [10, 7.5],
            [15, 9.38],
            [20, 10],
            [25, 9.38],
            [30, 7.5],
            [35, 4.38],
            [40, 0],
          ],
          dashed: false,
        },
      ],
      markers: [
        { x: 20, y: 10, label: "Max H = 10 m" },
        { x: 40, y: 0, label: "Range = 40 m" },
      ],
    },
    examTips: [
      "In complex number polar form, write r(cos θ + i sin θ) with a PLUS sign between real and imaginary parts—if an expression has cos θ − i sin θ, rewrite it as cos(−θ) + i sin(−θ) before applying De Moivre's Theorem.",
      "Always state clearly which point you are taking moments about (e.g., 'Taking moments about A') and indicate the positive direction in every mechanics calculation.",
      "For a projectile launched from a cliff of height h above the ground, set y = −h (not y = 0) to find the total time until impact.",
      "Remember that the angle between a line and a plane uses sin α = |d · n|/(|d||n|), NOT cos α, because n is perpendicular to the plane.",
    ],
    quickCheck: [
      {
        question: "Find the modulus and principal argument of z = −1 + i.",
        answer:
          "|z| = √((−1)² + 1²) = √2. Since z lies in the second quadrant, arg(z) = π − π/4 = 3π/4.",
      },
      {
        question: "Find the value of k so that vectors u = 3i − 2j + k and v = 2i + kj − 4k are perpendicular.",
        answer: "u · v = 0 → 3(2) + (−2)(k) + 1(−4) = 0 → 6 − 2k − 4 = 0 → 2k = 2 → k = 1.",
      },
      {
        question: "A 2 kg particle moving at 6 m/s collides head-on and sticks to a stationary 4 kg particle. Find their common speed.",
        answer:
          "By conservation of momentum: 2(6) + 4(0) = (2 + 4)v → 12 = 6v → v = 2 m/s.",
      },
      {
        question: "A 5 kg block rests on a rough horizontal table with μ = 0.4 (g = 10 m/s²). Find the maximum horizontal pull before it moves.",
        answer: "R = mg = 50 N. Limiting friction F_max = μR = 0.4 × 50 = 20 N.",
      },
    ],
  },

  {
    titles: ["Probability Distributions: Binomial, Poisson & Normal"],
    keywords: [
      "conditional probability",
      "probability density function",
      "binomial and poisson",
      "normal approximation",
      "expectation and variance",
      "continuity correction",
    ],
    overview:
      "Advanced Level Statistics models random phenomena through discrete and continuous probability distributions. Conditional probability and Bayes' Theorem update beliefs when partial evidence is observed, while expectation and variance summarise the centre and dispersion of random variables. The Binomial distribution models fixed-trial success counts, the Poisson distribution models rare random events in time or space, and the continuous Normal distribution underpins statistical inference as well as continuity-corrected approximations to discrete models.",
    keyDefinitions: [
      {
        term: "Conditional Probability P(A|B)",
        definition:
          "The probability that event A occurs given that event B has already occurred, defined by P(A|B) = P(A ∩ B) / P(B) for P(B) > 0.",
      },
      {
        term: "Probability Density Function (PDF)",
        definition:
          "A non-negative function f(x) for a continuous random variable X such that ∫₋∞^∞ f(x) dx = 1 and P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.",
      },
      {
        term: "Expectation E(X)",
        definition:
          "The long-run theoretical mean μ of a random variable, computed as Σ x P(X = x) for discrete X or ∫ x f(x) dx for continuous X.",
      },
      {
        term: "Variance Var(X)",
        definition:
          "The expected squared deviation from the mean, σ² = E[(X − μ)²] = E(X²) − [E(X)]², measuring spread of the distribution.",
      },
      {
        term: "Standard Normal Variable (Z)",
        definition:
          "A Normal random variable with mean 0 and variance 1, obtained from X ~ N(μ, σ²) via standardisation Z = (X − μ) / σ.",
      },
      {
        term: "Continuity Correction",
        definition:
          "The adjustment of ±0.5 applied to integer endpoints when approximating a discrete Binomial or Poisson probability by a continuous Normal curve.",
      },
    ],
    sections: [
      {
        heading: "1. Conditional Probability, Bayes' Theorem & Discrete Random Variables",
        content:
          "Conditional probability restricts the sample space to an observed condition B: P(A|B) = P(A ∩ B)/P(B), rearranging to the general multiplication rule P(A ∩ B) = P(A|B)P(B). Two events are statistically independent if and only if P(A|B) = P(A), equivalently P(A ∩ B) = P(A)P(B). When the sample space is partitioned into mutually exclusive causes B₁, B₂, ..., Bₖ, the Law of Total Probability gives P(A) = Σ P(Bᵢ)P(A|Bᵢ), and Bayes' Theorem inverts the conditioning: P(Bᵢ|A) = [P(Bᵢ)P(A|Bᵢ)] / P(A).\n\nA discrete random variable X takes countable numerical values with probabilities pᵢ = P(X = xᵢ) satisfying pᵢ ≥ 0 and Σ pᵢ = 1. Its mean is E(X) = Σ xᵢpᵢ and its variance is Var(X) = E(X²) − [E(X)]² where E(X²) = Σ xᵢ²pᵢ. Under any linear transformation Y = aX + b, expectation scales and shifts via E(aX + b) = aE(X) + b, whereas variance ignores the shift and scales quadratically via Var(aX + b) = a²Var(X).",
        bulletPoints: [
          "Adding a constant b shifts a distribution without altering its spread, so Var(X + b) = Var(X).",
          "For independent random variables X and Y, E(aX ± bY) = aE(X) ± bE(Y) and Var(aX ± bY) = a²Var(X) + b²Var(Y) (variances ALWAYS add).",
          "The cumulative distribution function (CDF) of a discrete variable is F(x) = P(X ≤ x), rising in flat steps from 0 to 1.",
          "Tree diagrams make Bayes' Theorem calculations transparent: divide the single matching branch product by the sum of all branches leading to the observed event.",
        ],
        workedExample:
          "Problem: A Douala factory runs Machine A (60% of output, 2% defective) and Machine B (40% of output, 5% defective). An item selected at random is found defective (D). Find P(D) and P(A|D).\nStep 1: Apply Law of Total Probability:\n  P(D) = P(A)P(D|A) + P(B)P(D|B) = (0.60)(0.02) + (0.40)(0.05) = 0.012 + 0.020 = 0.032.\nStep 2: Apply Bayes' Theorem:\n  P(A|D) = P(A ∩ D) / P(D) = 0.012 / 0.032 = 12 / 32 = 3/8 = 0.375.",
      },
      {
        heading: "2. Continuous Probability Density Functions, Expectation & Variance",
        content:
          "For a continuous random variable X, the probability at any single exact point is zero (P(X = c) = 0), so strict and inclusive inequalities yield identical probabilities: P(a < X < b) = P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx. Every valid PDF must satisfy f(x) ≥ 0 everywhere and total area ∫ f(x) dx = 1, which is used to determine unknown normalising constants k. The cumulative distribution function F(x) = ∫₋∞ˣ f(t) dt differentiates back to the density f(x) = F'(x).\n\nExpectation and variance extend directly from discrete sums to integrals: E(X) = ∫ x f(x) dx, E(X²) = ∫ x² f(x) dx, and Var(X) = E(X²) − [E(X)]². The median m satisfies F(m) = 0.5 (half the area lies below m), while the mode is the x-value within the domain where f(x) attains its global maximum (checked at stationary points f'(x) = 0 and domain endpoints). For a continuous uniform distribution U(a, b), f(x) = 1/(b − a) on [a, b], with mean (a + b)/2 and variance (b − a)²/12.",
        bulletPoints: [
          "Always confirm that a symmetrical PDF f(x) about x = c immediately has mean = median = c.",
          "When F(x) is defined piecewise across two intervals, ensure continuity at the join point and integrate from the start of each sub-interval adding prior accumulated area.",
          "Lower quartile Q₁ solves F(Q₁) = 0.25 and upper quartile Q₃ solves F(Q₃) = 0.75.",
          "Standard deviation σ = √Var(X) carries the same physical units as X.",
        ],
        workedExample:
          "Problem: A continuous random variable X has PDF f(x) = k(2x − x²) for 0 ≤ x ≤ 2, and 0 elsewhere. Find k, E(X), and Var(X).\nStep 1: Total area equals 1: ∫₀² k(2x − x²) dx = k[x² − x³/3]₀² = k(4 − 8/3) = 4k/3 = 1 → k = 3/4.\nStep 2: E(X) = (3/4) ∫₀² (2x² − x³) dx = (3/4)[2x³/3 − x⁴/4]₀² = (3/4)(16/3 − 4) = (3/4)(4/3) = 1.\nStep 3: E(X²) = (3/4) ∫₀² (2x³ − x⁴) dx = (3/4)[x⁴/2 − x⁵/5]₀² = (3/4)(8 − 32/5) = (3/4)(8/5) = 1.2.\nStep 4: Var(X) = E(X²) − [E(X)]² = 1.2 − 1² = 0.2.",
      },
      {
        heading: "3. Binomial Distribution B(n, p) & Poisson Distribution Po(λ)",
        content:
          "A Binomial distribution X ~ B(n, p) models the number of successes in a fixed number n of independent Bernoulli trials, each with identical success probability p (and failure probability q = 1 − p). Its probability mass function is P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ for r = 0, 1, ..., n, with exact mean E(X) = np and variance Var(X) = npq. Typical applications include defective items in a fixed batch or multiple-choice guesses.\n\nA Poisson distribution Y ~ Po(λ) models the count of independent random events occurring at a constant average rate λ per fixed unit of time, length, area, or volume (such as telephone calls per hour or flaws per metre of fabric). Its probability function is P(Y = r) = (e⁻λ λʳ)/r! for r = 0, 1, 2, ..., with the distinctive hallmark that both mean and variance equal λ: E(Y) = Var(Y) = λ. If an interval doubles in length, the parameter doubles to 2λ. Moreover, the sum of two independent Poisson variables Po(λ₁) + Po(λ₂) follows Po(λ₁ + λ₂). When n is large (n ≥ 50) and p is very small (np ≤ 5), B(n, p) is accurately approximated by Po(λ = np).",
        bulletPoints: [
          "State all four Binomial assumptions clearly: fixed n, independent trials, two outcomes (success/failure), and constant p.",
          "State Poisson assumptions: events occur singly, independently, randomly, and at a constant average rate λ.",
          "Compute 'at least one' probabilities via the complement: P(X ≥ 1) = 1 − P(X = 0).",
          "Check equality of sample mean and sample variance as a practical indicator for whether a Poisson model is suitable.",
        ],
        workedExample:
          "Problem A: If X ~ B(10, 0.2), find P(X = 2), E(X), and Var(X).\nStep 1: P(X = 2) = ¹⁰C₂ (0.2)²(0.8)⁸ = 45 × 0.04 × 0.16777 ≈ 0.3020.\nStep 2: E(X) = np = 10 × 0.2 = 2; Var(X) = npq = 10 × 0.2 × 0.8 = 1.6.\nProblem B: Calls arrive at a Bamenda office at rate λ = 3 per hour, Y ~ Po(3). Find P(Y ≤ 1).\nStep 1: P(Y ≤ 1) = P(Y = 0) + P(Y = 1) = e⁻³(3⁰/0!) + e⁻³(3¹/1!) = e⁻³(1 + 3) = 4e⁻³ ≈ 0.1991.",
      },
      {
        heading: "4. Normal Distribution N(μ, σ²) & Continuity-Corrected Approximations",
        content:
          "The Normal distribution X ~ N(μ, σ²) is a continuous, bell-shaped distribution symmetric about its mean μ (where mean = median = mode), with inflection points at μ ± σ. Approximately 68.3% of values fall within μ ± 1σ, 95.4% within μ ± 2σ, and 99.7% within μ ± 3σ. Every Normal variable is converted to the Standard Normal Z ~ N(0, 1) via Z = (X − μ)/σ so probabilities can be read from the cumulative Normal table Φ(z) = P(Z ≤ z), using symmetry Φ(−z) = 1 − Φ(z).\n\nNormal approximations simplify heavy discrete sums. A Binomial X ~ B(n, p) is well approximated by N(np, npq) whenever both np > 5 and nq > 5; a Poisson Y ~ Po(λ) is well approximated by N(λ, λ) whenever λ > 15. Because an integer k in a discrete histogram occupies the continuous interval [k − 0.5, k + 0.5], a continuity correction is mandatory: P(X ≤ k) → P(Y < k + 0.5), P(X < k) → P(Y < k − 0.5), P(X ≥ k) → P(Y > k − 0.5), and P(X = k) → P(k − 0.5 < Y < k + 0.5).",
        bulletPoints: [
          "Pay careful attention to notation: N(50, 64) means σ² = 64 so σ = 8 (NOT σ = 64); always take the square root of the second parameter.",
          "Sketch a quick bell curve and shade the target tail before looking up Φ(z) to avoid subtracting from 1 incorrectly.",
          "For inverse Normal questions (finding μ or σ given two percentile probabilities), write two z-equations and solve simultaneously.",
          "By the Central Limit Theorem, the sample mean X̄ of n observations from ANY population with mean μ and variance σ² approaches N(μ, σ²/n) for large n.",
        ],
        workedExample:
          "Problem A: Given X ~ N(50, 8²), find P(42 < X < 62).\nStep 1: Standardise endpoints: z₁ = (42 − 50)/8 = −1.0 and z₂ = (62 − 50)/8 = 1.5.\nStep 2: Read Φ(1.5) = 0.9332 and Φ(−1.0) = 1 − Φ(1.0) = 1 − 0.8413 = 0.1587.\nStep 3: P(42 < X < 62) = 0.9332 − 0.1587 = 0.7745.\nProblem B: Approximate P(X ≥ 45) for X ~ B(100, 0.4).\nStep 1: np = 40 > 5 and nq = 60 > 5 → approximate by Y ~ N(40, 24) with σ = √24 ≈ 4.899.\nStep 2: Apply continuity correction: P(X ≥ 45) ≈ P(Y > 44.5).\nStep 3: z = (44.5 − 40) / 4.899 ≈ 0.919 → P(Z > 0.919) = 1 − 0.821 = 0.179.",
      },
    ],
    comparisonTable: {
      title: "Summary of Major Probability Distributions",
      headers: ["Distribution", "Type", "Mean E(X)", "Variance Var(X)", "Approximation Condition"],
      rows: [
        ["Binomial B(n, p)", "Discrete", "np", "np(1 − p)", "→ Po(np) if n large, p small"],
        ["Poisson Po(λ)", "Discrete", "λ", "λ", "→ N(λ, λ) if λ > 15"],
        ["Normal N(μ, σ²)", "Continuous", "μ", "σ²", "Exact via Z = (X − μ)/σ"],
        ["Uniform U(a, b)", "Continuous", "(a + b)/2", "(b − a)²/12", "Constant density 1/(b − a)"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Normal Distribution N(50, 8²)",
      caption: "Bell curve centred at μ = 50 with σ = 8; shaded central band [42, 58] encloses 68.3% of total area.",
      xLabel: "Score x (μ = 50, σ = 8)",
      yLabel: "Density f(x) (×10⁻³)",
      xMax: 80,
      yMax: 55,
      curves: [
        {
          label: "N(50, 8²)",
          points: [
            [26, 0.6],
            [30, 2.2],
            [34, 6.7],
            [38, 16.2],
            [42, 30.2],
            [46, 44.0],
            [50, 49.9],
            [54, 44.0],
            [58, 30.2],
            [62, 16.2],
            [66, 6.7],
            [70, 2.2],
            [74, 0.6],
          ],
          dashed: false,
        },
      ],
      markers: [{ x: 50, y: 49.9, label: "Mean μ = 50" }],
      shade: { curve: 0, from: 42, to: 58 },
    },
    examTips: [
      "Always distinguish carefully between variance σ² and standard deviation σ inside N(μ, σ²) notation before computing z = (x − μ)/σ.",
      "For continuity corrections, test which integer is included: 'at least 10' includes 10, so start at 9.5; 'more than 10' starts at 11, so start at 10.5.",
      "Remember that Var(X − Y) = Var(X) + Var(Y) for independent variables—never subtract variances.",
      "When scaling a Poisson rate to a new time period (e.g., from 15 minutes to 1 hour), adjust λ first before substituting into e⁻λ λʳ/r!.",
    ],
    quickCheck: [
      {
        question: "If P(A) = 0.5, P(B) = 0.4, and P(A ∩ B) = 0.2, determine whether A and B are independent.",
        answer: "P(A) × P(B) = 0.5 × 0.4 = 0.2 = P(A ∩ B), so events A and B are independent.",
      },
      {
        question: "Given E(X) = 5 and Var(X) = 4, find E(3X − 2) and Var(3X − 2).",
        answer: "E(3X − 2) = 3(5) − 2 = 13; Var(3X − 2) = 3² × 4 = 36.",
      },
      {
        question: "State the mean and variance of X ~ B(80, 0.25).",
        answer: "Mean = np = 80(0.25) = 20; Variance = npq = 20(0.75) = 15.",
      },
      {
        question: "For X ~ N(100, 25), find the z-score corresponding to x = 112.",
        answer: "Here μ = 100 and σ = √25 = 5. Thus z = (112 − 100) / 5 = 12 / 5 = 2.4.",
      },
    ],
  },

  {
    titles: ["Hypothesis Testing, Chi-Squared & Regression"],
    keywords: [
      "z-test and t-test",
      "confidence intervals",
      "chi-squared goodness of fit",
      "correlation and regression",
      "type i and type ii errors",
      "least squares regression",
    ],
    overview:
      "Statistical inference enables evidence-based decisions about entire populations using sample data. Confidence intervals quantify estimation precision around a sample mean, while z-tests and t-tests evaluate claims about population means at chosen significance levels. Chi-squared tests assess whether observed categorical frequencies fit a theoretical distribution or show association across contingency tables, and product-moment correlation with least-squares regression measures and models linear relationships between bivariate measurements.",
    keyDefinitions: [
      {
        term: "Null Hypothesis (H₀)",
        definition:
          "The baseline statement of no effect, no difference, or status quo assumed true until sample evidence justifies rejecting it.",
      },
      {
        term: "Significance Level (α)",
        definition:
          "The pre-selected threshold probability (commonly 5% or 1%) of rejecting H₀ when H₀ is actually true, defining the size of the critical rejection region.",
      },
      {
        term: "Type I & Type II Errors",
        definition:
          "A Type I error rejects a true null hypothesis (probability α); a Type II error fails to reject a false null hypothesis (probability β).",
      },
      {
        term: "Confidence Interval",
        definition:
          "An interval calculated from sample data (such as x̄ ± z_(α/2) σ/√n) constructed by a procedure that captures the true population parameter in a stated percentage (e.g., 95%) of repeated samples.",
      },
      {
        term: "Chi-Squared Statistic (χ²)",
        definition:
          "The discrepancy measure Σ [(Oᵢ − Eᵢ)² / Eᵢ] comparing observed categorical counts Oᵢ against expected counts Eᵢ under H₀.",
      },
      {
        term: "Least-Squares Regression Line",
        definition:
          "The line of best fit y = a + bx that minimises the sum of squared vertical residuals Σ(yᵢ − a − bxᵢ)² between observed points and predicted values.",
      },
    ],
    sections: [
      {
        heading: "1. Confidence Intervals & Hypothesis Testing (z-Test and t-Test)",
        content:
          "When estimating an unknown population mean μ from a sample of size n with sample mean x̄, the standard error of the mean is σ/√n. If the population standard deviation σ is known (or n ≥ 30 so sample standard deviation s approximates σ by the Central Limit Theorem), a (1 − α)100% confidence interval is x̄ ± z_(α/2)(σ/√n), where z₀.₀₂₅ = 1.96 for 95% confidence and z₀.₀₀₅ = 2.576 for 99% confidence. For a small sample (n < 30) drawn from a Normal population with unknown σ, replace z with the t-distribution critical value t_(n−1, α/2) using the unbiased sample variance s² = [1/(n − 1)] Σ(xᵢ − x̄)².\n\nHypothesis testing compares a sample test statistic against a critical region determined by the alternative hypothesis H₁. A two-tailed test (H₁: μ ≠ μ₀) splits α equally into both tails (α/2 each), whereas a one-tailed test (H₁: μ > μ₀ or H₁: μ < μ₀) places all α in one tail. The test statistic is z = (x̄ − μ₀)/(σ/√n) for a z-test or t = (x̄ − μ₀)/(s/√n) with ν = n − 1 degrees of freedom for a t-test. Reject H₀ whenever the test statistic falls inside the critical region (or equivalently when the p-value < α), and always express the final conclusion in plain contextual language.",
        bulletPoints: [
          "Always use the unbiased variance divisor (n − 1), NOT n, when estimating unknown population variance σ² from a sample.",
          "Increasing sample size n by a factor of 4 halves the width of a confidence interval because width is proportional to 1/√n.",
          "A 95% confidence interval that excludes μ₀ is mathematically equivalent to rejecting H₀: μ = μ₀ in a two-tailed test at the 5% level.",
          "For testing a population proportion p on large samples, use z = (p̂ − p₀) / √[p₀(1 − p₀)/n].",
        ],
        workedExample:
          "Problem: A random sample of 36 bags of Bafoussam coffee has mean mass x̄ = 496 g. Population standard deviation is known to be σ = 12 g. (a) Find a 95% confidence interval for μ. (b) Test H₀: μ = 500 vs H₁: μ ≠ 500 at α = 5%.\nStep 1: Standard error SE = σ/√n = 12/√36 = 2 g.\nStep 2: (a) 95% CI = 496 ± 1.96(2) = 496 ± 3.92 → (492.08 g, 499.92 g).\nStep 3: (b) Test statistic z = (496 − 500) / 2 = −2.00.\nStep 4: Two-tailed critical values at 5% are ±1.96.\nStep 5: Since |−2.00| > 1.96 (and 500 lies outside the 95% CI), reject H₀. There is sufficient evidence at the 5% level that the true mean mass differs from 500 g.",
      },
      {
        heading: "2. Significance Levels, p-Values, Type I & Type II Errors",
        content:
          "Every statistical decision carries inherent uncertainty. Rejecting H₀ when H₀ is actually true commits a Type I error with probability P(Type I) = α; failing to reject H₀ when a specific alternative H₁ is true commits a Type II error with probability β. The power of a test, defined as 1 − β, is the probability of correctly detecting a genuine effect when H₁ holds. Lowering α (for instance, from 5% to 1%) shrinks the rejection region, which reduces Type I risk but simultaneously increases Type II risk β unless sample size n is increased.\n\nThe p-value measures the strength of sample evidence directly: it is the probability, assuming H₀ is true, of obtaining a test statistic at least as extreme as the observed value. A small p-value (p < α) leads to rejecting H₀, while p ≥ α means insufficient evidence to reject H₀. Crucially, failing to reject H₀ never 'proves' H₀ is true—it merely indicates that the observed sample is compatible with H₀ at the chosen significance level.",
        bulletPoints: [
          "For discrete tests (Binomial or Poisson), the actual probability of a Type I error may be strictly less than nominal α because probabilities jump in discrete steps.",
          "To compute β = P(Type II error), first determine the acceptance region in terms of x̄, then calculate the probability of falling inside that region under the true alternative value μ₁.",
          "Power = 1 − β increases when sample size n increases, when |μ₁ − μ₀| is larger, or when α is larger.",
          "For a one-tailed t-test with n = 9 (df = 8), compare t_calc directly against t_(8, 0.05) = 1.860.",
        ],
        workedExample:
          "Problem: A small sample of n = 9 readings from a Normal distribution has mean x̄ = 22.4 and unbiased standard deviation s = 3.0. Test H₀: μ = 20 against H₁: μ > 20 at the 5% significance level.\nStep 1: Degrees of freedom ν = n − 1 = 8.\nStep 2: Compute test statistic t = (22.4 − 20) / (3.0 / √9) = 2.4 / 1.0 = 2.40.\nStep 3: One-tailed critical value from t-tables at α = 0.05 with ν = 8 is t_crit = 1.860.\nStep 4: Since 2.40 > 1.860, reject H₀. There is significant evidence at the 5% level that the population mean exceeds 20.",
      },
      {
        heading: "3. Chi-Squared (χ²) Tests: Goodness of Fit & Contingency Tables",
        content:
          "The Chi-squared test evaluates categorical count data using the test statistic χ²_calc = Σ [(Oᵢ − Eᵢ)² / Eᵢ]. Because squared discrepancies are always non-negative, χ² tests are strictly upper-tailed: large χ² values signify poor agreement with H₀, causing rejection when χ²_calc > χ²_crit. A crucial validity rule requires every expected frequency Eᵢ ≥ 5; whenever any cell has Eᵢ < 5, merge adjacent classes and reduce the category count accordingly before computing degrees of freedom.\n\nIn a Goodness-of-Fit test (testing whether data follow a Uniform, Binomial, Poisson, or Normal distribution), degrees of freedom equal ν = k − 1 − m, where k is the number of classes after merging and m is the number of distribution parameters estimated from the sample (e.g., m = 1 if λ is estimated from data for a Poisson fit, m = 0 if parameters were pre-specified). In an r × c Contingency Table testing independence between two categorical attributes, expected cell counts are E_ij = (Row Total × Column Total) / Grand Total, with degrees of freedom ν = (r − 1)(c − 1). For 2 × 2 tables (ν = 1), Yates' continuity correction replaces (O − E)² with (|O − E| − 0.5)².",
        bulletPoints: [
          "Confirm ΣOᵢ = ΣEᵢ before squaring differences—any discrepancy signals an arithmetic error.",
          "Degrees of freedom are always calculated AFTER combining any categories whose expected frequency is less than 5.",
          "For a contingency table, H₀ always states that the two classifications are independent (no association).",
          "Use observed counts (frequencies), NEVER percentages or proportions, inside the χ² formula.",
        ],
        workedExample:
          "Problem: A six-sided die is rolled 60 times with observed face counts: 1→8, 2→12, 3→15, 4→7, 5→10, 6→8. Test at the 5% level whether the die is fair.\nStep 1: H₀: Die is fair (uniform, Eᵢ = 60/6 = 10 for every face); H₁: Die is biased. All Eᵢ = 10 ≥ 5.\nStep 2: Compute (O − E)² / E for each face:\n  (8−10)²/10 = 0.4; (12−10)²/10 = 0.4; (15−10)²/10 = 2.5;\n  (7−10)²/10 = 0.9; (10−10)²/10 = 0.0; (8−10)²/10 = 0.4.\nStep 3: χ²_calc = 0.4 + 0.4 + 2.5 + 0.9 + 0.0 + 0.4 = 4.6.\nStep 4: Degrees of freedom ν = 6 − 1 = 5 (no parameters estimated). Critical value χ²₀.₀₅(5) = 11.07.\nStep 5: Since 4.6 < 11.07, do not reject H₀. There is no evidence at the 5% level that the die is biased.",
      },
      {
        heading: "4. Product-Moment Correlation (r) & Least-Squares Regression Line",
        content:
          "Bivariate data pairs (xᵢ, yᵢ) are first inspected on a scatter diagram to check linearity and outliers. Pearson's product-moment correlation coefficient r measures the strength and direction of the linear relationship: r = S_xy / √(S_xx · S_yy), where S_xx = Σx² − (Σx)²/n, S_yy = Σy² − (Σy)²/n, and S_xy = Σxy − (Σx)(Σy)/n. Always −1 ≤ r ≤ 1: values near +1 denote strong positive linear correlation, near −1 strong negative linear correlation, and near 0 little or no linear association. Correlation does not imply causation. For ranked or non-linear monotonic data, Spearman's rank correlation coefficient r_s = 1 − [6Σd² / (n(n² − 1))] is used.\n\nThe least-squares regression line of y on x, written y = a + bx, predicts the dependent variable y from the independent (controlled) variable x: slope b = S_xy / S_xx and intercept a = ȳ − b x̄, guaranteeing that the regression line always passes through the mean point (x̄, ȳ). The coefficient of determination r² gives the proportion of variation in y explained by linear regression on x. Interpolation inside the observed x-range is reliable when |r| is high, whereas extrapolation far beyond the data range is unreliable because the linear trend may not persist.",
        bulletPoints: [
          "The regression line of y on x (y = a + bx) is distinct from the line of x on y (x = c + dy); they coincide only when |r| = 1.",
          "Linear coding (shifting and scaling x and y) leaves Pearson's r unchanged in magnitude.",
          "The slope b and correlation coefficient r always share the exact same sign (+ or −).",
          "Only use y on x to estimate y for a given x; estimating x from y using the y-on-x line is valid only when x is the controlled non-random variable.",
        ],
        workedExample:
          "Problem: Five observations (x, y) are (1, 3), (2, 5), (3, 7), (4, 8), (5, 12). Calculate Pearson's r and the least-squares regression line of y on x.\nStep 1: Summary totals (n = 5): Σx = 15 (x̄ = 3), Σy = 35 (ȳ = 7), Σx² = 55, Σy² = 291, Σxy = 126.\nStep 2: Sum of squares:\n  S_xx = 55 − 15²/5 = 55 − 45 = 10.\n  S_yy = 291 − 35²/5 = 291 − 245 = 46.\n  S_xy = 126 − (15 × 35)/5 = 126 − 105 = 21.\nStep 3: Correlation r = 21 / √(10 × 46) = 21 / √460 ≈ 0.979 (very strong positive linear correlation).\nStep 4: Regression coefficients: b = S_xy / S_xx = 21 / 10 = 2.1; a = ȳ − b x̄ = 7 − 2.1(3) = 0.7.\nAnswer: Regression line is y = 0.7 + 2.1x.",
      },
    ],
    comparisonTable: {
      title: "Choosing the Correct Statistical Hypothesis Test",
      headers: ["Test", "Condition / Data Type", "Test Statistic", "Degrees of Freedom"],
      rows: [
        ["One-sample z-test", "σ known OR large n ≥ 30", "z = (x̄ − μ₀)/(σ/√n)", "None (Standard Normal)"],
        ["One-sample t-test", "Normal pop., σ unknown, n < 30", "t = (x̄ − μ₀)/(s/√n)", "ν = n − 1"],
        ["χ² Goodness of Fit", "1D categorical counts (Eᵢ ≥ 5)", "Σ (O − E)² / E", "ν = k − 1 − m"],
        ["χ² Independence", "r × c contingency table", "Σ (O − E)² / E", "ν = (r − 1)(c − 1)"],
      ],
    },
    diagram: {
      type: "flow",
      title: "Hypothesis Testing Workflow",
      caption: "Standard five-stage statistical inference procedure for z, t, and chi-squared significance tests.",
      nodes: [
        { label: "1. State H₀ & H₁", sub: "Define parameter & tail type" },
        { label: "2. Pick α & Test", sub: "Select z, t, or χ² & df" },
        { label: "3. Compute Stat", sub: "Calculate from sample data" },
        { label: "4. Compare Crit.", sub: "Check rejection region / p" },
        { label: "5. Conclude", sub: "Interpret decision in context" },
      ],
    },
    examTips: [
      "Never write 'Accept H₀' as your final sentence; write 'Insufficient evidence to reject H₀ at the 5% significance level' and relate it explicitly to the problem context.",
      "Double-check whether the wording ('differs from' → two-tailed; 'exceeds' or 'less than' → one-tailed) calls for α or α/2 when reading critical values from statistical tables.",
      "In chi-squared goodness-of-fit questions, always scan the expected frequency column first and pool any adjacent classes with Eᵢ < 5 before counting k.",
      "When computing S_xx, S_yy, and S_xy, keep full calculator precision until the final rounding of r, a, and b to avoid cumulative rounding drift.",
    ],
    quickCheck: [
      {
        question: "What is the 99% critical z-value for a two-tailed hypothesis test?",
        answer:
          "Splitting α = 0.01 into two tails of 0.005 gives Φ(z) = 0.995, so z_crit = ±2.576.",
      },
      {
        question: "Distinguish between a Type I error and a Type II error.",
        answer:
          "A Type I error occurs when a true null hypothesis H₀ is rejected (probability α); a Type II error occurs when a false null hypothesis H₀ is not rejected (probability β).",
      },
      {
        question: "Find the degrees of freedom for a 3 × 4 contingency table testing independence.",
        answer: "ν = (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6.",
      },
      {
        question: "If a regression line is y = 4.2 + 1.5x and x̄ = 6, find ȳ.",
        answer:
          "Since the least-squares regression line passes through (x̄, ȳ), ȳ = 4.2 + 1.5(6) = 4.2 + 9.0 = 13.2.",
      },
    ],
  },

  {
    titles: ["Group Theory, Eigenvalues, Polar Curves & Second-Order ODEs"],
    keywords: [
      "group axioms and lagrange",
      "eigenvalues and eigenvectors",
      "hyperbolic functions",
      "polar coordinates area",
      "second-order odes",
      "auxiliary equation",
    ],
    overview:
      "Further Mathematics elevates mathematical maturity into abstract algebra, linear operator theory, non-Cartesian geometry, and higher-order differential equations. Group theory extracts the structural essence of symmetry and modular arithmetic via four axioms and Lagrange's Theorem. Eigenvalues and eigenvectors diagonalise 3×3 matrices and expose invariant directions of linear transformations. Hyperbolic functions and polar coordinates model catenaries, cardioids, and spiral areas, while second-order linear differential equations describe damped and forced mechanical oscillations and RLC electrical circuits.",
    keyDefinitions: [
      {
        term: "Group (G, *)",
        definition:
          "A non-empty set G equipped with a binary operation * satisfying four axioms: Closure, Associativity, Identity element e, and Inverse element a⁻¹ for every a ∈ G.",
      },
      {
        term: "Lagrange's Theorem",
        definition:
          "For any finite group G and any subgroup H ≤ G, the order of the subgroup |H| divides the order of the group |G|; consequently the order of every element divides |G|.",
      },
      {
        term: "Eigenvalue & Eigenvector",
        definition:
          "A scalar λ and non-zero vector v satisfying Mv = λv for a square matrix M, found from the characteristic equation det(M − λI) = 0.",
      },
      {
        term: "Hyperbolic Functions",
        definition:
          "Exponential analogues of circular functions defined by sinh x = (eˣ − e⁻ˣ)/2, cosh x = (eˣ + e⁻ˣ)/2, and tanh x = sinh x / cosh x, linked by cosh²x − sinh²x ≡ 1.",
      },
      {
        term: "Polar Coordinates (r, θ)",
        definition:
          "A coordinate system locating a point by its radial distance r from the pole O and angle θ from the initial line, linked to Cartesian coordinates via x = r cos θ, y = r sin θ.",
      },
      {
        term: "Complementary Function & Particular Integral",
        definition:
          "In a non-homogeneous linear ODE ay'' + by' + cy = f(x), the general solution is y = y_c + y_p, summing the homogeneous complementary function y_c and a particular integral y_p matching f(x).",
      },
    ],
    sections: [
      {
        heading: "1. Group Axioms, Subgroups, Isomorphism & Lagrange's Theorem",
        content:
          "A set G with binary operation * forms a group (G, *) when four axioms hold: (1) Closure: a * b ∈ G for all a, b ∈ G; (2) Associativity: (a * b) * c = a * (b * c); (3) Identity: there exists e ∈ G with a * e = e * a = a; (4) Inverses: for each a ∈ G there exists a⁻¹ ∈ G with a * a⁻¹ = a⁻¹ * a = e. If additionally a * b = b * a for all elements, the group is Abelian (commutative). The order |G| is the number of elements in G, and the order of an element g is the smallest positive integer k such that gᵏ = e.\n\nA non-empty subset H ⊆ G is a subgroup (H ≤ G) if H forms a group under the same operation (for finite subsets, closure alone implies identity and inverses). By Lagrange's Theorem, |H| divides |G|, implying that any group of prime order p has no proper non-trivial subgroups and must be cyclic (generated by a single element g so G = {e, g, g², ..., gᵖ⁻¹}). Two groups (G, *) and (H, ∘) are isomorphic (G ≅ H) if there exists a bijection φ: G → H preserving operations: φ(a * b) = φ(a) ∘ φ(b). Isomorphic groups share identical order, commutativity, and identical counts of elements of each order.",
        bulletPoints: [
          "Every row and column of a finite group's Cayley table contains each element of G exactly once (Latin square property).",
          "Abelian groups exhibit symmetry across the main diagonal of their Cayley table.",
          "There are exactly two non-isomorphic groups of order 4: the cyclic group C₄ (has elements of order 4) and the Klein four-group V₄ (all non-identity elements have order 2).",
          "To disprove isomorphism between two groups of the same order, show one is Abelian while the other is not, or compare element-order frequencies.",
        ],
        workedExample:
          "Problem: Show that G = {1, 3, 5, 7} under multiplication modulo 8 forms an Abelian group, find the order of each element, and list all proper subgroups using Lagrange's Theorem.\nStep 1: Products mod 8: 3×3=1, 5×5=1, 7×7=1, 3×5=7, 3×7=5, 5×7=3. All products lie in G (Closure holds).\nStep 2: Multiplication modulo 8 is associative and commutative; identity is e = 1.\nStep 3: Every element is its own inverse (1⁻¹=1, 3⁻¹=3, 5⁻¹=5, 7⁻¹=7). Thus (G, ×₈) is an Abelian group of order 4.\nStep 4: Element orders: ord(1) = 1; ord(3) = ord(5) = ord(7) = 2.\nStep 5: By Lagrange's Theorem, proper non-trivial subgroups must have order 2 (dividing 4): {1, 3}, {1, 5}, and {1, 7}. Since no element has order 4, G is not cyclic (G ≅ V₄).",
      },
      {
        heading: "2. 3×3 Matrices, Determinants, Eigenvalues & Eigenvectors",
        content:
          "For a 3×3 matrix M, expanding the determinant along the first row gives det(M) = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ using cofactors with alternating checkerboard signs (+ − +). Whenever det(M) ≠ 0, the inverse is M⁻¹ = [1/det(M)] · adj(M), where the adjugate adj(M) is the transpose of the matrix of cofactors. Three-variable linear systems MX = B have a unique solution X = M⁻¹B when det(M) ≠ 0; when det(M) = 0, the three planes either intersect along a line (infinitely many solutions, consistent) or form a prism/parallel planes (no solution, inconsistent).\n\nEigenvalues λ of a square matrix M solve the characteristic equation det(M − λI) = 0, a cubic polynomial in λ for 3×3 matrices. Useful checks are that the sum of eigenvalues equals the trace (sum of main diagonal entries) and the product of eigenvalues equals det(M). For each eigenvalue λᵢ, solving the homogeneous system (M − λᵢI)v = 0 yields the corresponding eigenvector vᵢ (defined up to non-zero scalar multiples). When M has three linearly independent eigenvectors forming columns of P, M diagonalises as M = PDP⁻¹ where D = diag(λ₁, λ₂, λ₃), enabling rapid computation of high powers via Mⁿ = PDⁿP⁻¹. By the Cayley–Hamilton Theorem, every square matrix satisfies its own characteristic equation.",
        bulletPoints: [
          "Row operations simplify 3×3 determinants rapidly: adding a multiple of one row to another leaves det(M) unchanged; swapping two rows negates det(M).",
          "An eigenvector v can NEVER be the zero vector (0, 0, 0)ᵀ.",
          "Eigenvectors of a real symmetric matrix (Mᵀ = M) corresponding to distinct eigenvalues are mutually orthogonal.",
          "If M has eigenvalue λ, then Mᵏ has eigenvalue λᵏ and M⁻¹ has eigenvalue 1/λ with the same eigenvector.",
        ],
        workedExample:
          "Problem: Find all eigenvalues and corresponding eigenvectors of M = [[2, 0, 0], [1, 3, 0], [0, 2, 1]].\nStep 1: Form det(M − λI) = det([[2−λ, 0, 0], [1, 3−λ, 0], [0, 2, 1−λ]]) = (2 − λ)(3 − λ)(1 − λ) = 0.\nStep 2: Eigenvalues are λ₁ = 1, λ₂ = 2, λ₃ = 3. (Check: sum = 6 = trace; product = 6 = det(M)).\nStep 3: For λ = 1: (M − I)v = 0 → x = 0, x + 2y = 0 → y = 0, z free → v₁ = (0, 0, 1)ᵀ.\nStep 4: For λ = 2: (M − 2I)v = 0 → x + y = 0 (x = −y) and 2y − z = 0 (z = 2y) → v₂ = (−1, 1, 2)ᵀ.\nStep 5: For λ = 3: (M − 3I)v = 0 → −x = 0 (x = 0) and 2y − 2z = 0 (y = z) → v₃ = (0, 1, 1)ᵀ.",
      },
      {
        heading: "3. Hyperbolic Functions & Polar Coordinates (Area & Curves)",
        content:
          "Hyperbolic functions are built from eˣ and e⁻ˣ: sinh x = (eˣ − e⁻ˣ)/2 (odd, range ℝ) and cosh x = (eˣ + e⁻ˣ)/2 (even, range [1, ∞)). Osborn's Rule converts any standard trigonometric identity into its hyperbolic counterpart by replacing sin→sinh, cos→cosh, and flipping the sign of every product (or implied product) of two sines: thus cosh²x − sinh²x ≡ 1, 1 − tanh²x ≡ sech²x, and cosh 2x ≡ cosh²x + sinh²x. Derivatives are straightforward: d(sinh x)/dx = cosh x, d(cosh x)/dx = sinh x, and d(tanh x)/dx = sech²x. Inverse hyperbolic functions express explicitly as logarithms: arsinh x = ln[x + √(x² + 1)] and arcosh x = ln[x + √(x² − 1)] for x ≥ 1.\n\nPolar curves specify radius r = f(θ) as a function of angle θ. Converting between polar and Cartesian uses x = r cos θ, y = r sin θ, r² = x² + y², and tan θ = y/x. Common curves include circles r = 2a cos θ, cardioids r = a(1 + cos θ), and rose curves r = a cos(nθ). The sector area enclosed by a polar curve r = f(θ) between rays θ = α and θ = β is A = (1/2) ∫_α^β r² dθ. Tangents parallel to the initial line occur where dy/dθ = d(r sin θ)/dθ = 0, and tangents perpendicular to the initial line occur where dx/dθ = d(r cos θ)/dθ = 0.",
        bulletPoints: [
          "Always confirm cosh x ≥ 1 when solving quadratic hyperbolic equations—reject any root giving cosh x < 1.",
          "Useful hyperbolic integrals: ∫ 1/√(x² + a²) dx = arsinh(x/a) + C and ∫ 1/√(x² − a²) dx = arcosh(x/a) + C.",
          "Exploit symmetry in polar area integrals: if a curve is symmetric about the initial line θ = 0, integrate from 0 to π and double.",
          "Points where r = 0 define tangents at the pole (rays θ where f(θ) = 0).",
        ],
        workedExample:
          "Problem A: Solve 2cosh²x − 5sinh x − 5 = 0 in exact logarithmic form.\nStep 1: Replace cosh²x with 1 + sinh²x: 2(1 + sinh²x) − 5sinh x − 5 = 0 → 2sinh²x − 5sinh x − 3 = 0.\nStep 2: Factorise: (2sinh x + 1)(sinh x − 3) = 0 → sinh x = 3 or sinh x = −1/2.\nStep 3: Apply arsinh u = ln[u + √(u² + 1)]:\n  x = ln(3 + √10) ≈ 1.818, or x = ln(−1/2 + √5/2) = ln[(√5 − 1)/2] ≈ −0.481.\nProblem B: Find the total area enclosed by the cardioid r = a(1 + cos θ) for 0 ≤ θ ≤ 2π.\nStep 1: A = (1/2) ∫₀²π a²(1 + 2cos θ + cos²θ) dθ.\nStep 2: Substitute cos²θ = (1 + cos 2θ)/2:\n  A = (a²/2) ∫₀²π (3/2 + 2cos θ + (1/2)cos 2θ) dθ = (a²/2)[3θ/2 + 2sin θ + (1/4)sin 2θ]₀²π = (a²/2)(3π) = (3/2)πa².",
      },
      {
        heading: "4. Second-Order Linear Differential Equations (Homogeneous & Non-Homogeneous)",
        content:
          "A second-order linear ODE with constant coefficients has the form a(d²y/dx²) + b(dy/dx) + cy = f(x). First solve the associated homogeneous equation ay'' + by' + cy = 0 by forming the auxiliary (characteristic) quadratic equation am² + bm + c = 0. Its roots m₁, m₂ govern three cases of the Complementary Function (CF): (1) Distinct real roots m₁ ≠ m₂ → y_c = Ae^(m₁x) + Be^(m₂x) (heavy damping); (2) Repeated real root m₁ = m₂ = m → y_c = (A + Bx)e^(mx) (critical damping); (3) Complex conjugate roots p ± iq → y_c = e^(px)(A cos qx + B sin qx) (light damped oscillation).\n\nWhen f(x) ≠ 0, find a Particular Integral (PI) y_p by choosing a trial function matching the form of f(x): polynomial of degree n for a degree-n polynomial, ke^(rx) for e^(rx), and P cos(ωx) + Q sin(ωx) for sin(ωx) or cos(ωx). Crucially, if the standard trial function already appears inside the complementary function (resonance/failure case), multiply the trial function by x (or x² if repeated). Substitute y_p, y_p', and y_p'' into the ODE and equate coefficients to find the constants. Finally, form the general solution y = y_c + y_p and apply two initial/boundary conditions (such as y(0) and y'(0)) to determine A and B.",
        bulletPoints: [
          "Apply boundary conditions ONLY to the full general solution y = y_c + y_p, NEVER to y_c alone.",
          "Simple harmonic motion d²x/dt² + ω²x = 0 has purely imaginary auxiliary roots ±iω, yielding x = A cos(ωt) + B sin(ωt).",
          "Even if f(x) contains only cos(ωx) (no sine term), the trial PI must include BOTH P cos(ωx) + Q sin(ωx) whenever the b(dy/dx) term is non-zero.",
          "For Euler–Cauchy equations x²y'' + axy' + by = f(x), substitute x = eᵗ to transform into a constant-coefficient ODE in t.",
        ],
        workedExample:
          "Problem: Find the general solution of d²y/dx² − 3(dy/dx) + 2y = 4e³ˣ.\nStep 1: Auxiliary equation: m² − 3m + 2 = 0 → (m − 1)(m − 2) = 0 → m = 1, 2.\nStep 2: Complementary function: y_c = Aeˣ + Be²ˣ.\nStep 3: Since e³ˣ is not part of y_c, try PI: y_p = ke³ˣ → y_p' = 3ke³ˣ, y_p'' = 9ke³ˣ.\nStep 4: Substitute into ODE: (9k − 9k + 2k)e³ˣ = 4e³ˣ → 2k = 4 → k = 2.\nStep 5: Combine y = y_c + y_p:\nAnswer: y = Aeˣ + Be²ˣ + 2e³ˣ.",
      },
    ],
    comparisonTable: {
      title: "Complementary Function & Physical Damping Regimes (am² + bm + c = 0)",
      headers: ["Discriminant b² − 4ac", "Auxiliary Roots", "Complementary Function y_c", "Physical Damping Type"],
      rows: [
        ["Δ > 0", "Distinct real m₁, m₂", "Ae^(m₁x) + Be^(m₂x)", "Heavy (overdamped)"],
        ["Δ = 0", "Repeated real m", "(A + Bx)e^(mx)", "Critical damping"],
        ["Δ < 0 (b ≠ 0)", "Complex p ± iq", "e^(px)(A cos qx + B sin qx)", "Light (underdamped)"],
        ["Δ < 0 (b = 0)", "Purely imaginary ±iω", "A cos(ωx) + B sin(ωx)", "Undamped SHM"],
      ],
    },
    diagram: {
      type: "hierarchy",
      title: "Second-Order Linear ODE Solution Map",
      caption: "Complete classification of complementary functions y_c and particular integral trial forms y_p.",
      root: { label: "ay'' + by' + cy = f(x)", sub: "General solution y = y_c + y_p" },
      nodes: [
        {
          label: "Real Distinct (Δ>0)",
          sub: "Roots m₁ ≠ m₂",
          children: ["y_c = Ae^(m₁x)+Be^(m₂x)", "Heavy damping"],
        },
        {
          label: "Repeated Root (Δ=0)",
          sub: "Single root m",
          children: ["y_c = (A + Bx)e^(mx)", "Critical damping"],
        },
        {
          label: "Complex (Δ<0)",
          sub: "Roots p ± iq",
          children: ["e^(px)(A cos qx+B sin qx)", "Light oscillation"],
        },
        {
          label: "Particular Integral",
          sub: "Matches RHS f(x)",
          children: ["ke^(rx) or kx·e^(rx)", "P cos ωx + Q sin ωx", "Polynomial of deg n"],
        },
      ],
    },
    examTips: [
      "When proving a set forms a group, explicitly address ALL FOUR axioms (closure, associativity, identity, inverse) in separate labelled steps—omitting associativity costs marks.",
      "Always check eigenvalues by confirming Σλᵢ = trace(M) and Πλᵢ = det(M) before proceeding to compute eigenvectors.",
      "In second-order ODEs, compare your RHS f(x) against y_c BEFORE differentiating your trial PI so you catch resonance cases (requiring multiplication by x) immediately.",
      "For polar curves with negative r values, check the problem convention on whether r ≥ 0 is restricted when setting integration limits for loop areas.",
    ],
    quickCheck: [
      {
        question: "A group G has order 15. What are the possible orders of its subgroups?",
        answer:
          "By Lagrange's Theorem, subgroup orders must divide 15, so the possible orders are 1, 3, 5, and 15.",
      },
      {
        question: "A 2×2 matrix A has trace 7 and determinant 10. Find its eigenvalues.",
        answer:
          "λ₁ + λ₂ = 7 and λ₁λ₂ = 10 → λ² − 7λ + 10 = 0 → (λ − 2)(λ − 5) = 0, so eigenvalues are 2 and 5.",
      },
      {
        question: "Convert the polar equation r = 4 cos θ into Cartesian form and identify the curve.",
        answer:
          "Multiply by r: r² = 4r cos θ → x² + y² = 4x → (x − 2)² + y² = 4, a circle with centre (2, 0) and radius 2.",
      },
      {
        question: "Write down the trial particular integral for d²y/dx² − 4y = 3e²ˣ.",
        answer:
          "Auxiliary roots are m = ±2, so e²ˣ already appears in y_c = Ae²ˣ + Be⁻²ˣ. Multiply by x: trial PI is y_p = kx e²ˣ.",
      },
    ],
  },
];
