export default [
  {
    titles: ["Binary, Hexadecimal, Logic Gates & Computer Hardware"],
    keywords: [
      "binary hexadecimal conversion",
      "two's complement arithmetic",
      "logic gates truth tables",
      "cpu fetch execute cycle",
      "von neumann architecture",
    ],
    overview:
      "Digital computers represent every instruction, number, character, and multimedia signal as patterns of binary digits (bits), because electronic transistors reliably switch between two voltage states. Hexadecimal provides a compact base-16 shorthand for long binary strings, while two's complement encoding enables signed integer arithmetic using standard addition circuitry. At the hardware level, Boolean logic gates combine binary inputs to perform arithmetic and control operations inside the Central Processing Unit (CPU), which executes stored programs continuously through the fetch-decode-execute cycle.",
    keyDefinitions: [
      {
        term: "Binary Number System (Base-2)",
        definition:
          "A positional number system using only digits 0 and 1, where each column represents an increasing power of 2 (1, 2, 4, 8, 16, 32, 64, 128).",
      },
      {
        term: "Hexadecimal Number System (Base-16)",
        definition:
          "A positional system using digits 0–9 and letters A–F (representing 10–15), where each hexadecimal digit maps exactly to a 4-bit binary nibble.",
      },
      {
        term: "Two's Complement",
        definition:
          "A signed binary representation in which the most significant bit carries a negative weight (−2ⁿ⁻¹), obtained for negative integers by inverting all bits and adding 1.",
      },
      {
        term: "Logic Gate",
        definition:
          "An electronic circuit implementing a fundamental Boolean operation (such as AND, OR, NOT, NAND, NOR, or XOR) on one or more binary inputs to produce a single binary output.",
      },
      {
        term: "Truth Table",
        definition:
          "A systematic table listing all 2ⁿ possible binary input combinations for n variables alongside the resulting Boolean output of a gate or logic circuit.",
      },
      {
        term: "Fetch-Decode-Execute Cycle",
        definition:
          "The continuous machine cycle by which the CPU retrieves an instruction from main memory, interprets its opcode and operands, and carries out the required operation.",
      },
    ],
    sections: [
      {
        heading: "1. Binary and Hexadecimal Number Representations",
        content:
          "Computers store data in groups of 8 bits called bytes, because physical memory cells hold high or low electrical charges corresponding to 1 and 0. Converting a denary (base-10) integer to binary involves either repeated division by 2 (reading remainders from bottom to top) or subtracting the largest powers of 2 that fit into the number. Conversely, converting binary to denary sums the place values of every column containing a 1.\n\nHexadecimal is widely used in memory dumps, MAC addresses, error codes, and HTML colour definitions because 16 = 2⁴, allowing four binary bits (one nibble) to be replaced by a single hexadecimal character without loss of precision. This compactness reduces human transcription errors when reading 32-bit or 64-bit addresses while remaining trivial for hardware tools to translate back into binary.",
        bulletPoints: [
          "1 byte = 8 bits; 1 nibble = 4 bits; 1 KiB = 1,024 bytes (2¹⁰ bytes).",
          "Hexadecimal digits A, B, C, D, E, F correspond to denary 10, 11, 12, 13, 14, and 15.",
          "Binary-to-hexadecimal conversion groups bits in fours from right to left, padding leading zeros if needed.",
          "Binary addition rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10₂ (0 carry 1), and 1 + 1 + 1 = 11₂ (1 carry 1).",
        ],
        workedExample:
          "Convert denary 213 to 8-bit binary and hexadecimal:\nStep 1: Match powers of 2 (128, 64, 32, 16, 8, 4, 2, 1):\n213 − 128 = 85 (bit 128 = 1)\n85 − 64 = 21 (bit 64 = 1)\n32 > 21 (bit 32 = 0)\n21 − 16 = 5 (bit 16 = 1)\n8 > 5 (bit 8 = 0)\n5 − 4 = 1 (bit 4 = 1)\n2 > 1 (bit 2 = 0)\n1 − 1 = 0 (bit 1 = 1)\nStep 2: 8-bit binary = 11010101₂.\nStep 3: Split into 4-bit nibbles: 1101₂ and 0101₂.\nStep 4: Convert each nibble: 1101₂ = 8 + 4 + 1 = 13 = D₁₆; 0101₂ = 4 + 1 = 5₁₆.\nResult: 213₁₀ = 11010101₂ = D5₁₆.",
      },
      {
        heading: "2. Two's Complement and Signed Binary Arithmetic",
        content:
          "Unsigned 8-bit binary represents integers from 0 to 255, but real programs require negative values for temperatures, bank overdrafts, and coordinates. Two's complement solves this elegantly by assigning the most significant bit (MSB) a negative place value (−128 in an 8-bit system), yielding a range from −128 to +127 with a single unique representation for zero (00000000₂).\n\nA major hardware advantage of two's complement is that subtraction A − B is executed as addition A + (−B) using the exact same adder circuit inside the Arithmetic Logic Unit (ALU). Care must be taken to detect arithmetic overflow, which occurs when the true mathematical result falls outside the representable range (for instance, adding two positive 8-bit numbers whose sum exceeds +127, producing a negative sign bit).",
        bulletPoints: [
          "In n-bit two's complement, the representable range is −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1).",
          "Positive integers always begin with MSB = 0; negative integers always begin with MSB = 1.",
          "Quick negation method: flip every bit (one's complement), then add 1; discard any carry beyond the fixed bit width.",
          "Overflow occurs when two operands of the same sign produce a sum with the opposite sign bit.",
        ],
        workedExample:
          "Compute 45 − 62 using 8-bit two's complement:\nStep 1: Represent +45 in 8-bit binary: 00101101₂.\nStep 2: Represent +62 in 8-bit binary: 00111110₂.\nStep 3: Form −62 by inverting bits and adding 1:\nOne's complement of 00111110₂ = 11000001₂\nAdd 1: 11000001₂ + 1 = 11000010₂ (check: −128 + 64 + 2 = −62).\nStep 4: Add 45 + (−62):\n  00101101₂\n+ 11000010₂\n= 11101111₂ (no carry out).\nStep 5: Interpret 11101111₂: −128 + 64 + 32 + 8 + 4 + 2 + 1 = −17.\nResult: 45 − 62 = −17 (11101111₂).",
      },
      {
        heading: "3. Logic Gates, Boolean Expressions, and Truth Tables",
        content:
          "Logic gates are the microscopic building blocks of processors and memory controllers, constructed from complementary metal-oxide-semiconductor (CMOS) transistors. The three basic gates are NOT (inverter, output ¬A), AND (output A · B, high only when all inputs are 1), and OR (output A + B, high when at least one input is 1). Combining these yields derived gates: NAND (¬(A · B)), NOR (¬(A + B)), and XOR (A ⊕ B, high only when inputs differ).\n\nNAND and NOR are termed universal gates because any Boolean expression or logic circuit can be built using only NAND gates or only NOR gates, simplifying integrated circuit fabrication. Truth tables provide an exhaustive specification of a combinational circuit, allowing engineers to derive Boolean expressions, test circuit equivalence, and apply algebraic laws such as De Morgan's Laws: ¬(A · B) = ¬A + ¬B and ¬(A + B) = ¬A · ¬B.",
        bulletPoints: [
          "AND outputs 1 only when both inputs are 1; OR outputs 0 only when both inputs are 0.",
          "XOR outputs 1 when inputs are unequal (0,1 or 1,0) and forms the sum bit of a binary half-adder.",
          "A combinational circuit with n inputs has exactly 2ⁿ rows in its truth table (e.g., 3 inputs → 8 rows).",
          "Intermediate columns in a truth table reduce arithmetic and sign errors when evaluating multi-gate expressions.",
        ],
        workedExample:
          "Construct the truth table for Q = (A AND B) XOR (NOT C) when C = 0 and C = 1 (showing key rows):\nRow 1: A=0, B=0, C=0 → A·B=0, ¬C=1 → Q = 0 XOR 1 = 1\nRow 2: A=0, B=0, C=1 → A·B=0, ¬C=0 → Q = 0 XOR 0 = 0\nRow 3: A=0, B=1, C=0 → A·B=0, ¬C=1 → Q = 0 XOR 1 = 1\nRow 4: A=0, B=1, C=1 → A·B=0, ¬C=0 → Q = 0 XOR 0 = 0\nRow 5: A=1, B=0, C=0 → A·B=0, ¬C=1 → Q = 0 XOR 1 = 1\nRow 6: A=1, B=0, C=1 → A·B=0, ¬C=0 → Q = 0 XOR 0 = 0\nRow 7: A=1, B=1, C=0 → A·B=1, ¬C=1 → Q = 1 XOR 1 = 0\nRow 8: A=1, B=1, C=1 → A·B=1, ¬C=0 → Q = 1 XOR 0 = 1",
      },
      {
        heading: "4. Von Neumann Architecture and the CPU Fetch-Execute Cycle",
        content:
          "Most general-purpose computers follow the Von Neumann architecture, where program instructions and data share a single main memory (RAM) and travel across shared system buses: the unidirectional address bus, bidirectional data bus, and bidirectional control bus. Inside the CPU, the Control Unit (CU) coordinates timing and bus signals, the Arithmetic Logic Unit (ALU) performs calculations and logical comparisons, and high-speed registers temporarily hold addresses, instructions, and intermediate values.\n\nExecution proceeds through the Fetch-Decode-Execute (FDE) cycle driven by the system clock. During Fetch, the address in the Program Counter (PC) is copied into the Memory Address Register (MAR), the instruction at that RAM location is transferred into the Memory Data Register (MDR) and then into the Current Instruction Register (CIR), while the PC increments by 1. During Decode, the CU interprets the opcode and identifies operand locations; during Execute, the ALU or memory subsystem performs the operation and stores any result in the Accumulator (ACC) or RAM.",
        bulletPoints: [
          "Special-purpose registers: PC (next instruction address), MAR (memory address), MDR (fetched data/instruction), CIR (active instruction), ACC (ALU result).",
          "CPU performance depends on clock speed (GHz), number of cores, cache size (L1/L2/L3 SRAM), and bus word width.",
          "Von Neumann bottleneck: sharing one bus for instructions and data limits throughput, mitigated by on-chip cache memory.",
          "Pipelining overlaps fetching one instruction while decoding the previous and executing an earlier one.",
        ],
        workedExample:
          "Trace one Fetch-Decode-Execute cycle for instruction ADD #15 stored at RAM address 200 (initial PC = 200, ACC = 40):\nStep 1 (Fetch): MAR ← [PC] (MAR = 200). Control bus sends Memory Read signal.\nStep 2 (Fetch): MDR ← RAM[200] (MDR = 'ADD #15'); PC ← PC + 1 (PC = 201).\nStep 3 (Fetch): CIR ← [MDR] (CIR = 'ADD #15').\nStep 4 (Decode): CU splits CIR into opcode ADD (immediate addressing) and operand 15.\nStep 5 (Execute): ALU computes ACC + 15 = 40 + 15 = 55; ACC ← 55.\nResult: ACC now holds 55 and PC points to address 201 for the next cycle.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Primary Memory Types and Logic Gate Families",
      headers: ["Memory / Component", "Volatility", "Typical Role in Hardware", "Relative Speed"],
      rows: [
        ["CPU Registers", "Volatile", "Hold active instruction, addresses, and ALU operands", "Fastest (sub-nanosecond)"],
        ["Cache (SRAM)", "Volatile", "Store frequently accessed instructions/data near CPU", "Very fast (1–10 ns)"],
        ["Main RAM (DRAM)", "Volatile", "Hold running operating system and open application data", "Fast (50–80 ns)"],
        ["ROM / EEPROM", "Non-volatile", "Store permanent bootstrap firmware (BIOS / UEFI)", "Moderate"],
        ["SSD (NAND Flash)", "Non-volatile", "Secondary storage for files and software", "Slower than RAM, much faster than HDD"],
      ],
    },
    diagram: {
      type: "preset",
      preset: "logic_gates",
      title: "Standard Boolean Logic Gates",
      caption: "Symbols and Boolean functions for fundamental gates (AND, OR, NOT, NAND, NOR, XOR).",
    },
    examTips: [
      "Always state the bit width (usually 8 bits) when writing two's complement answers, and check that the leftmost bit is 1 for negative integers and 0 for positive integers.",
      "When drawing logic circuits from Boolean expressions, apply operator precedence strictly: brackets first, then NOT, then AND, then OR/XOR.",
      "In CPU register-transfer traces, clearly distinguish MAR (holds an address) from MDR (holds the data or instruction fetched from that address) and remember to increment the PC during Fetch.",
      "Double-check binary-to-hexadecimal groupings by starting from the rightmost bit; grouping from the left produces wrong nibble values whenever bit length is not a multiple of 4.",
    ],
    quickCheck: [
      {
        question: "Convert the hexadecimal value 3F₁₆ into 8-bit binary and denary.",
        answer:
          "3₁₆ = 0011₂ and F₁₆ (15) = 1111₂, giving 00111111₂. In denary: (3 × 16) + 15 = 48 + 15 = 63₁₀.",
      },
      {
        question: "What is the denary value of the 8-bit two's complement number 11101000₂?",
        answer:
          "Using place values (−128, 64, 32, 16, 8, 4, 2, 1): −128 + 64 + 32 + 8 = −24. Alternatively, invert and add 1: 00010111₂ + 1 = 00011000₂ = 24, so the value is −24.",
      },
      {
        question: "Why does adding SRAM cache improve CPU performance in a Von Neumann computer?",
        answer:
          "SRAM cache is much faster than main DRAM and sits directly on the CPU die. Keeping frequently used instructions and data in cache reduces wait states caused by the slower system bus (Von Neumann bottleneck).",
      },
      {
        question: "State the output of an XOR gate when both inputs are 1, and explain how it differs from an OR gate.",
        answer:
          "An XOR gate outputs 0 when both inputs are 1 because XOR is true only when inputs differ; a standard inclusive OR gate outputs 1 when both inputs are 1.",
      },
    ],
  },
  {
    titles: ["Algorithms, Pseudocode, Flowcharts & Relational Databases"],
    keywords: [
      "flowcharts pseudocode design",
      "loops arrays programming",
      "trace table dry run",
      "primary foreign keys",
      "relational database tables",
    ],
    overview:
      "Every reliable software application begins with a clear, unambiguous algorithm that defines the finite sequence of steps needed to transform inputs into desired outputs. Programmers express and test algorithms using flowcharts, structured pseudocode, arrays, loops, and manual trace tables before writing executable code. Alongside procedural logic, modern applications persist structured records inside relational databases, where tables linked by primary and foreign keys enforce accuracy and eliminate duplication.",
    keyDefinitions: [
      {
        term: "Algorithm",
        definition:
          "A finite, ordered, and unambiguous sequence of well-defined instructions that solves a specific problem and terminates after a finite number of steps.",
      },
      {
        term: "Pseudocode",
        definition:
          "A language-independent, structured plain-English notation for designing algorithms using standard constructs (SEQUENCE, SELECTION, ITERATION) without strict compiler syntax.",
      },
      {
        term: "Flowchart",
        definition:
          "A diagrammatic representation of an algorithm using standardised geometric symbols (terminators, processes, inputs/outputs, decisions) joined by directional flow lines.",
      },
      {
        term: "Trace Table",
        definition:
          "A tabular dry-run technique that records the value of every variable, condition, and output at each step of an algorithm to locate logic errors.",
      },
      {
        term: "Primary Key (PK)",
        definition:
          "An attribute (or minimal combination of attributes) that uniquely identifies every record in a relational table and can never contain NULL or duplicate values.",
      },
      {
        term: "Foreign Key (FK)",
        definition:
          "An attribute in one table that references the primary key of another table to establish a link and enforce referential integrity between related entities.",
      },
    ],
    sections: [
      {
        heading: "1. Flowcharts and Structured Pseudocode Design",
        content:
          "Algorithm design separates problem-solving logic from programming language syntax. Standard flowcharts use ovals for Start/Stop terminators, parallelograms for Input/Output operations, rectangles for Process assignments, and diamonds for binary Decision branches labelled Yes/No or True/False. Every decision diamond must have one entry arrow and two clearly labelled exit paths to prevent ambiguous control flow.\n\nPseudocode mirrors the three fundamental structured programming constructs: sequence (executing statements line by line), selection (IF...THEN...ELSE...ENDIF or CASE OF), and iteration (FOR, WHILE, and REPEAT...UNTIL loops). Clear indentation, descriptive variable names, and explicit data types (INTEGER, REAL, STRING, BOOLEAN) make pseudocode easy to translate into Python, Pascal, C, or Java.",
        bulletPoints: [
          "Top-down design (stepwise refinement) breaks complex problems into smaller, independent subroutines or modules.",
          "Input validation checks (range, presence, format, length, and type checks) reject invalid entries before processing.",
          "Every flowchart path must eventually lead to an End/Stop terminator to avoid unintended infinite loops.",
          "Constants are declared for fixed values (such as VAT_RATE ← 0.1925 in Cameroon) to simplify later updates.",
        ],
        workedExample:
          "Design pseudocode to compute electricity billing in FCFA (first 100 kWh at 50 FCFA/kWh; excess at 85 FCFA/kWh):\nINPUT Units\nIF Units < 0 THEN\n    OUTPUT 'Invalid reading'\nELSE\n    IF Units ≤ 100 THEN\n        Bill ← Units × 50\n    ELSE\n        Bill ← (100 × 50) + ((Units − 100) × 85)\n    ENDIF\n    OUTPUT 'Total Bill (FCFA): ', Bill\nENDIF\nTest with Units = 140: Bill = 5,000 + (40 × 85) = 5,000 + 3,400 = 8,400 FCFA.",
      },
      {
        heading: "2. Iteration Loops and One-Dimensional Arrays",
        content:
          "Iteration repeats a block of instructions automatically until a terminating condition is satisfied. Count-controlled FOR loops are chosen when the exact number of repetitions is known beforehand, whereas condition-controlled WHILE loops test the condition before entering the loop body (pre-test, zero or more executions) and REPEAT...UNTIL loops test at the end (post-test, guaranteed at least one execution).\n\nAn array is a static, indexed data structure storing a fixed number of elements of the same data type under one identifier. Combining arrays with FOR loops enables efficient batch operations such as computing totals, finding maximum or minimum scores, counting occurrences above a threshold, and executing linear search across hundreds of records.",
        bulletPoints: [
          "Array elements are accessed in constant time using an index, e.g., Marks[i] (either 0-based or 1-based; state the convention clearly).",
          "Pre-test loop: WHILE Count ≤ N DO ... ENDWHILE; Post-test loop: REPEAT ... UNTIL Count > N.",
          "Finding a maximum value should initialise MaxVal to the first array element (Array[1]) rather than 0, so negative datasets work correctly.",
          "Linear search checks elements sequentially from index 1 to N until the target is found or the array ends.",
        ],
        workedExample:
          "Pseudocode to find the highest score and average across an array Scores[1..5] = [64, 78, 52, 91, 70]:\nTotal ← 0\nHighest ← Scores[1]\nFOR i ← 1 TO 5 DO\n    Total ← Total + Scores[i]\n    IF Scores[i] > Highest THEN\n        Highest ← Scores[i]\n    ENDIF\nNEXT i\nAverage ← Total / 5\nOUTPUT 'Highest: ', Highest, ' Average: ', Average\nExecution: Total = 64 + 78 + 52 + 91 + 70 = 355; Highest = 91; Average = 355 / 5 = 71.0.",
      },
      {
        heading: "3. Dry Running Algorithms with Trace Tables",
        content:
          "A trace table provides a disciplined manual simulation (dry run) of an algorithm on concrete test data. Each variable, loop counter, array update, Boolean condition, and output statement receives its own column, and a new row is recorded whenever a variable changes value or a loop iteration advances. By tracking intermediate states rather than guessing mentally, programmers quickly catch off-by-one errors, uninitialised accumulators, and faulty loop exit conditions.\n\nEffective testing pairs trace tables with structured test data categories: normal data (typical valid inputs), boundary/extreme data (values exactly at and immediately adjacent to allowed limits), and erroneous/abnormal data (invalid types or out-of-range inputs that must be rejected gracefully).",
        bulletPoints: [
          "Initialise every accumulator (Sum ← 0, Count ← 0) before entering a loop; otherwise results are unpredictable.",
          "An off-by-one error occurs when a loop runs one time too few or too many (e.g., < instead of ≤).",
          "Trace tables expose infinite loops when loop control variables fail to progress toward the terminating condition.",
          "Always test normal, boundary (e.g., 0 and 100 for percentages), and erroneous data (e.g., −5 or 'abc').",
        ],
        workedExample:
          "Trace the algorithm for input N = 4:\nSum ← 0; K ← 1\nWHILE K ≤ N DO\n    Sum ← Sum + (K × K)\n    K ← K + 1\nENDWHILE\nOUTPUT Sum\nTrace Table:\nInitial: N=4 | K=1 | Sum=0 | K≤N? True  | Output: —\nIter 1:  N=4 | K=2 | Sum=1 | K≤N? True  | Output: —\nIter 2:  N=4 | K=3 | Sum=5 | K≤N? True  | Output: —\nIter 3:  N=4 | K=4 | Sum=14| K≤N? True  | Output: —\nIter 4:  N=4 | K=5 | Sum=30| K≤N? False | Output: 30\nFinal Output: 30 (sum of squares 1² + 2² + 3² + 4²).",
      },
      {
        heading: "4. Relational Database Concepts, Keys, and Integrity",
        content:
          "A flat-file database stores all records in a single table, causing severe data redundancy, wasted storage, and update, insertion, and deletion anomalies. A relational database eliminates these flaws by splitting data into separate tables (relations), where each table models one real-world entity type, each row is a record (tuple), and each column is an attribute (field) with a strict data type.\n\nTables are connected through primary and foreign keys. In a one-to-many (1:M) relationship—such as one Department employing many Staff members—the primary key of the 'one' table (DeptID) is placed as a foreign key in the 'many' table (Staff). Many-to-many (M:N) relationships—such as Customers buying multiple Products—are resolved using an intermediate junction (link) table whose composite primary key combines both foreign keys. Referential integrity ensures that every foreign key value matches an existing primary key in the parent table.",
        bulletPoints: [
          "Entity integrity rule: no primary key attribute may ever be NULL or duplicated.",
          "Referential integrity rule: a foreign key must either match an existing parent primary key or be NULL if optional.",
          "Composite key: two or more attributes combined to uniquely identify each row (e.g., OrderID + ProductID).",
          "Candidate key: any attribute eligible to serve as a primary key; unused candidates are alternate keys (e.g., NationalID).",
        ],
        workedExample:
          "Resolve a M:N relationship between CANDIDATE and SUBJECT for GCE registration:\nTable CANDIDATE (CandidateID [PK], FullName, CentreCode)\nTable SUBJECT (SubjectCode [PK], SubjectTitle, Level)\nJunction Table REGISTRATION (CandidateID [PK, FK], SubjectCode [PK, FK], ExamYear)\nSample Records:\nCANDIDATE: (C101, 'Ndi Paul', 'BUE04')\nSUBJECT: ('0795', 'Computer Science', 'A-Level'), ('0765', 'Mathematics', 'A-Level')\nREGISTRATION: (C101, '0795', 2026), (C101, '0765', 2026)\nResult: Referential integrity prevents registering a non-existent SubjectCode or CandidateID.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Loop Constructs in Structured Programming",
      headers: ["Loop Type", "Condition Test Timing", "Minimum Executions", "Best Use Case"],
      rows: [
        ["FOR ... NEXT", "Count-controlled at top", "0 (if start > end)", "Iterating over an array of known fixed size N"],
        ["WHILE ... ENDWHILE", "Pre-test (before body)", "0", "Reading records until end-of-file when file may be empty"],
        ["REPEAT ... UNTIL", "Post-test (after body)", "1", "Menu display or input validation requiring at least one prompt"],
      ],
    },
    diagram: {
      type: "flow",
      title: "Algorithm Design & Testing Pipeline",
      caption: "From problem specification to validated executable code and database persistence.",
      nodes: [
        { label: "Problem Analysis", sub: "Define inputs, outputs, constraints" },
        { label: "Flowchart / Pseudo", sub: "Design sequence, loops, decisions" },
        { label: "Trace Table", sub: "Dry-run with normal & boundary data" },
        { label: "Implementation", sub: "Code program & relational tables" },
        { label: "Testing", sub: "Validate outputs & key integrity" },
      ],
    },
    examTips: [
      "Always label both exit branches (Yes/No or True/False) leaving every decision diamond in a flowchart.",
      "Distinguish WHILE (loops while condition is TRUE) from REPEAT...UNTIL (loops while condition is FALSE and stops once TRUE).",
      "When completing a trace table, write values on the exact row where each change happens and never skip iterations.",
      "State both entity integrity (PK not NULL, unique) and referential integrity (FK matches existing parent PK) when explaining relational keys.",
    ],
    quickCheck: [
      {
        question: "State two differences between a WHILE loop and a REPEAT...UNTIL loop.",
        answer:
          "A WHILE loop tests its condition before executing the loop body (so it may run zero times) and continues while the condition is true. A REPEAT...UNTIL loop tests its condition after executing the body (so it always runs at least once) and stops when the condition becomes true.",
      },
      {
        question: "Why should a relational database be preferred over a single flat-file table for a Douala wholesale business?",
        answer:
          "A relational database eliminates repeated customer and product details across order rows, prevents update/insertion/deletion anomalies, saves storage space, and enforces referential integrity through primary and foreign keys.",
      },
      {
        question: "What is a composite primary key, and when is it required?",
        answer:
          "A composite primary key combines two or more attributes to uniquely identify a record. It is commonly used in junction tables that decompose a many-to-many (M:N) relationship into two one-to-many relationships.",
      },
    ],
  },
  {
    titles: ["Stacks, Queues, Trees, Recursion & Complexity Analysis"],
    keywords: [
      "stacks queues linked lists",
      "binary search trees traversal",
      "sorting searching algorithms",
      "recursion base case",
      "big o complexity analysis",
    ],
    overview:
      "Choosing the right abstract data type and algorithm determines whether software scales smoothly from tens of records to millions. Linear dynamic structures such as stacks, queues, and linked lists manage ordered collections with predictable pointer operations, while hierarchical binary search trees accelerate lookups and ordered traversal. Coupled with recursive decomposition and asymptotic Big-O analysis, these foundations allow software engineers to evaluate time and memory efficiency rigorously.",
    keyDefinitions: [
      {
        term: "Stack (LIFO)",
        definition:
          "A linear abstract data type operating on a Last-In, First-Out principle where insertions (Push) and removals (Pop) occur exclusively at the Top pointer.",
      },
      {
        term: "Queue (FIFO)",
        definition:
          "A linear abstract data type operating on a First-In, First-Out principle where elements enter at the Rear (Enqueue) and leave from the Front (Dequeue).",
      },
      {
        term: "Linked List",
        definition:
          "A dynamic data structure consisting of nodes, each containing a data payload and a pointer (reference) to the next node in the sequence, ending with a NULL pointer.",
      },
      {
        term: "Binary Search Tree (BST)",
        definition:
          "A rooted binary tree in which every node's left subtree holds strictly smaller keys and its right subtree holds strictly greater keys.",
      },
      {
        term: "Recursion",
        definition:
          "A programming technique in which a subroutine calls itself on progressively smaller subproblems until reaching a terminating base case.",
      },
      {
        term: "Big-O Notation",
        definition:
          "An asymptotic upper bound describing how an algorithm's worst-case running time or space requirement grows as input size n approaches infinity.",
      },
    ],
    sections: [
      {
        heading: "1. Stacks, Queues, and Linked Lists",
        content:
          "Stacks follow Last-In, First-Out (LIFO) ordering and are vital for CPU call frames during subroutine invocation, undo histories in editors, expression parsing, and backtracking searches. Pushing onto a full static stack raises a Stack Overflow error, while popping an empty stack triggers Stack Underflow. Queues follow First-In, First-Out (FIFO) ordering and govern print spoolers, network packet buffers, and CPU ready queues; circular queues wrap front and rear pointers modulo array size ((Rear + 1) MOD MaxSize) to reclaim freed slots without shifting elements.\n\nUnlike contiguous arrays, a linked list allocates nodes dynamically in heap memory and connects them via pointers. Inserting or deleting a node at a known position requires updating only one or two pointers in O(1) time without shifting remaining elements. However, linked lists cannot perform O(1) random index access and require extra memory for pointer fields.",
        bulletPoints: [
          "Stack core operations: Push(item), Pop(), Peek()/Top(), IsEmpty(), and IsFull() — all run in O(1) time.",
          "Circular queue avoids false 'queue full' conditions by wrapping Rear back to index 0 when space exists at the front.",
          "Linked list traversal starts at the Head pointer and follows Next pointers until encountering NULL.",
          "Doubly linked lists store both Prev and Next pointers, enabling bidirectional traversal at the cost of extra memory.",
        ],
        workedExample:
          "Trace a stack of max size 4 through operations Push(10), Push(25), Push(40), Pop(), Push(15), Peek():\nInitial: Top = −1, Stack = []\n1. Push(10) → Top = 0, Stack = [10]\n2. Push(25) → Top = 1, Stack = [10, 25]\n3. Push(40) → Top = 2, Stack = [10, 25, 40]\n4. Pop()    → returns 40, Top = 1, Stack = [10, 25]\n5. Push(15) → Top = 2, Stack = [10, 25, 15]\n6. Peek()   → returns 15 without changing Top (Top remains 2).",
      },
      {
        heading: "2. Binary Search Trees and Tree Traversals",
        content:
          "A tree is a connected acyclic hierarchical graph starting at a single Root node, with internal nodes linked to child nodes and terminal Leaf nodes having no children. In a Binary Search Tree (BST), each node has at most two children (Left and Right) obeying the ordering invariant: Left < Parent < Right. Searching for a key compares against the current node and discards half the remaining tree at each step, achieving O(log n) search time when the tree is balanced.\n\nDepth-first tree traversals visit all nodes systematically in three canonical orders: Pre-order (Root → Left → Right, useful for copying or serialising a tree), In-order (Left → Root → Right, which outputs all keys of a BST in ascending sorted order), and Post-order (Left → Right → Root, useful for evaluating postfix arithmetic expressions and safely freeing child nodes before parents).",
        bulletPoints: [
          "In-order traversal of any valid BST always produces elements in sorted ascending sequence.",
          "Inserting already-sorted data into an unbalanced BST creates a degenerate linked-list shape with O(n) worst-case lookup.",
          "Height of a balanced binary tree with n nodes is approximately ⌊log₂ n⌋.",
          "Breadth-first (level-order) traversal uses a Queue, whereas depth-first traversals use recursion or an explicit Stack.",
        ],
        workedExample:
          "Insert keys [50, 30, 70, 20, 40, 60, 80] into an empty BST and list all three traversals:\nTree structure: Root 50; Left child 30 (children 20, 40); Right child 70 (children 60, 80).\n1. In-order (L, Root, R):   20, 30, 40, 50, 60, 70, 80 (sorted!)\n2. Pre-order (Root, L, R):  50, 30, 20, 40, 70, 60, 80\n3. Post-order (L, R, Root): 20, 40, 30, 60, 80, 70, 50\nSearching for 60: 60 > 50 (go right) → 60 < 70 (go left) → found 60 in 3 comparisons.",
      },
      {
        heading: "3. Searching, Sorting Algorithms, and Recursion",
        content:
          "Searching locates a target record in a collection. Linear search works on unsorted arrays in O(n) worst-case time, whereas Binary Search requires a sorted array and halves the search interval on every comparison, achieving O(log n) time. Sorting orders data prior to searching or reporting: Bubble Sort and Insertion Sort are simple in-place O(n²) algorithms suitable for small or nearly sorted datasets, while divide-and-conquer algorithms like Merge Sort and Quick Sort achieve O(n log n) performance on large datasets.\n\nRecursion expresses divide-and-conquer logic naturally, as seen in Merge Sort, Quick Sort, tree traversals, and factorial computation. Every valid recursive routine requires two parts: a base case that returns directly without further recursive calls, and a general (recursive) case that moves closer to the base case. Each active recursive call pushes a stack frame (parameters, local variables, return address) onto the runtime call stack; missing base cases cause infinite recursion and Stack Overflow.",
        bulletPoints: [
          "Binary Search computes Mid ← (Low + High) DIV 2 and stops when Target = A[Mid] or Low > High.",
          "Merge Sort guarantees O(n log n) worst-case time and stability, but requires O(n) auxiliary memory.",
          "Quick Sort runs in O(n log n) average time in-place, but degrades to O(n²) if poor pivots (e.g., already sorted ends) are repeatedly chosen.",
          "Tail recursion or iterative loops save call-stack memory when deep recursion depths are expected.",
        ],
        workedExample:
          "Trace recursive Factorial(4) showing call-stack unwinding:\nFUNCTION Fact(n)\n    IF n = 0 THEN RETURN 1\n    ELSE RETURN n × Fact(n − 1)\nENDFUNCTION\nPush phase:\nFact(4) → waits for 4 × Fact(3)\nFact(3) → waits for 3 × Fact(2)\nFact(2) → waits for 2 × Fact(1)\nFact(1) → waits for 1 × Fact(0)\nFact(0) → hits base case, returns 1\nUnwind phase:\nFact(1) = 1 × 1 = 1 → Fact(2) = 2 × 1 = 2 → Fact(3) = 3 × 2 = 6 → Fact(4) = 4 × 6 = 24.",
      },
      {
        heading: "4. Asymptotic Time and Space Complexity (Big-O)",
        content:
          "Measuring algorithm speed in seconds is unreliable because hardware clock speeds, compilers, and background processes vary across machines. Big-O notation instead counts how the dominant number of primitive operations grows as input size n increases, dropping lower-order terms and constant multipliers (so 4n² + 12n + 9 simplifies to O(n²)).\n\nUnderstanding the hierarchy of growth classes is essential for scalable engineering: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). For n = 1,024 records, binary search takes at most log₂(1024) = 10 comparisons, whereas a quadratic sort requires roughly 1,048,576 operations. Exponential O(2ⁿ) problems such as brute-force Travelling Salesperson quickly become intractable even on supercomputers, motivating heuristic or approximation algorithms.",
        bulletPoints: [
          "O(1) constant time: array element lookup, stack Push/Pop, hash table average lookup.",
          "O(log n) logarithmic time: binary search and balanced BST search.",
          "O(n) linear time: linear search, summing an array; O(n log n): Merge Sort, Heap Sort.",
          "O(n²) quadratic time: nested loops over n items (Bubble Sort, Insertion Sort, Selection Sort).",
        ],
        workedExample:
          "Determine the Big-O time complexity of nested loops:\nFOR i ← 1 TO n DO\n    FOR j ← 1 TO n DO\n        Total ← Total + Matrix[i][j]\n    NEXT j\nNEXT i\nStep 1: Inner loop performs 1 addition per iteration, running n times for each outer iteration.\nStep 2: Outer loop runs n times → total additions = n × n = n².\nStep 3: Even if 3 extra O(1) setup lines exist, T(n) = n² + 3.\nStep 4: Drop constants and lower terms → Time Complexity = O(n²); Space Complexity = O(1) extra space.",
      },
    ],
    comparisonTable: {
      title: "Time & Space Complexity of Classic Searching and Sorting Algorithms",
      headers: ["Algorithm", "Best Case", "Average Case", "Worst Case", "Extra Space"],
      rows: [
        ["Linear Search", "O(1)", "O(n)", "O(n)", "O(1)"],
        ["Binary Search (sorted)", "O(1)", "O(log n)", "O(log n)", "O(1) iterative"],
        ["Bubble Sort (flagged)", "O(n)", "O(n²)", "O(n²)", "O(1)"],
        ["Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
        ["Merge Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(n)"],
      ],
    },
    diagram: {
      type: "graph",
      title: "Big-O Asymptotic Growth Curves",
      caption: "Operations count versus input size n for O(log n), O(n), O(n log n), and O(n²).",
      xLabel: "Input Size (n)",
      yLabel: "Operations",
      xMax: 10,
      yMax: 100,
      curves: [
        {
          label: "O(n²)",
          points: [
            [1, 1],
            [2, 4],
            [3, 9],
            [4, 16],
            [5, 25],
            [6, 36],
            [7, 49],
            [8, 64],
            [9, 81],
            [10, 100],
          ],
          dashed: false,
        },
        {
          label: "O(n log₂ n)",
          points: [
            [1, 0],
            [2, 2],
            [3, 5],
            [4, 8],
            [5, 12],
            [6, 16],
            [7, 20],
            [8, 24],
            [9, 29],
            [10, 33],
          ],
          dashed: false,
        },
        {
          label: "O(n)",
          points: [
            [1, 1],
            [2, 2],
            [4, 4],
            [6, 6],
            [8, 8],
            [10, 10],
          ],
          dashed: true,
        },
        {
          label: "O(log₂ n)",
          points: [
            [1, 0],
            [2, 1],
            [4, 2],
            [6, 2.6],
            [8, 3],
            [10, 3.3],
          ],
          dashed: true,
        },
      ],
      markers: [
        { x: 8, y: 64, label: "Quadratic rise" },
        { x: 8, y: 24, label: "Merge Sort" },
      ],
    },
    examTips: [
      "Always name both the base case and the recursive step when explaining or tracing a recursive function, and draw the call stack frames during unwinding.",
      "To produce sorted ascending output from a Binary Search Tree, always use In-order traversal (Left → Root → Right).",
      "When comparing algorithms using Big-O, explicitly state whether the dataset is sorted (Binary Search fails on unsorted arrays) and mention worst-case vs average-case behaviour.",
      "For circular queue implementations, remember to check queue fullness using (Rear + 1) MOD Size = Front or a separate Count variable.",
    ],
    quickCheck: [
      {
        question: "Why does Binary Search require O(log n) time in the worst case, and what precondition must hold?",
        answer:
          "Each comparison divides the remaining search space in half (n → n/2 → n/4 → ... → 1), requiring at most ⌊log₂ n⌋ + 1 comparisons. The dataset must already be sorted in ascending or descending order.",
      },
      {
        question: "What happens if a recursive function lacks a reachable base case?",
        answer:
          "The function calls itself indefinitely, pushing new activation frames onto the call stack until allocated stack memory is exhausted, terminating the program with a Stack Overflow error.",
      },
      {
        question: "Compare an array and a singly linked list for inserting an element in the middle of a 10,000-item list.",
        answer:
          "In an array, inserting at the middle requires shifting roughly 5,000 elements right in O(n) time. In a linked list, once the predecessor node pointer is located, insertion requires only two pointer updates in O(1) time, though traversing to that node still takes O(n).",
      },
      {
        question: "Simplify the time expression T(n) = 5n² + 100n log n + 500 into Big-O notation.",
        answer:
          "O(n²), because as n grows very large, the n² term dominates n log n and the constant 500, and constant coefficients are dropped.",
      },
    ],
  },
  {
    titles: ["Operating Systems, Networking & Relational SQL Databases"],
    keywords: [
      "operating system process scheduling",
      "deadlock coffman conditions",
      "osi tcp ip layers",
      "database normalisation 3nf",
      "sql inner left joins",
    ],
    overview:
      "Modern computing infrastructure rests on three integrated pillars: operating systems that multiplex CPU and memory safely among competing processes, layered network protocols that deliver data reliably across global links, and normalised relational databases queried through Structured Query Language (SQL). Mastering process scheduling, deadlock prevention, OSI/TCP-IP encapsulation, Third Normal Form (3NF), and multi-table SQL JOINs enables engineers to build responsive, fault-tolerant enterprise systems.",
    keyDefinitions: [
      {
        term: "Operating System (OS)",
        definition:
          "Core system software that manages hardware resources (CPU, memory, storage, I/O devices), provides a user interface, and offers a secure execution environment for applications.",
      },
      {
        term: "Process Scheduling",
        definition:
          "The OS kernel mechanism that decides which Ready process receives CPU time next, aiming to maximise throughput and utilisation while minimising turnaround and waiting time.",
      },
      {
        term: "Deadlock",
        definition:
          "A permanent blocking state in which two or more processes each hold a resource while waiting indefinitely for a resource held by another process in the set.",
      },
      {
        term: "OSI Reference Model",
        definition:
          "A seven-layer conceptual framework (Physical, Data Link, Network, Transport, Session, Presentation, Application) standardising network communication functions.",
      },
      {
        term: "Third Normal Form (3NF)",
        definition:
          "A relational schema state where a table is in 2NF and contains no transitive functional dependencies, meaning every non-key attribute depends solely on the primary key.",
      },
      {
        term: "SQL JOIN",
        definition:
          "A relational query clause that combines rows from two or more tables based on a matching related column, typically linking a foreign key to its referenced primary key.",
      },
    ],
    sections: [
      {
        heading: "1. Operating System Process Scheduling and Deadlocks",
        content:
          "In a multitasking operating system, each running program exists as a process transitioning among states: New, Ready (waiting for CPU), Running (executing on CPU), Blocked/Waiting (awaiting slow I/O), and Terminated. The scheduler selects Ready processes using policies such as First-Come First-Served (FCFS, simple but vulnerable to the convoy effect), Shortest Job First (SJF, optimal average waiting time but risks starvation), Priority Scheduling, and Round Robin (pre-emptive time-slicing with a fixed quantum ideal for interactive systems).\n\nDeadlock occurs if and only if all four Coffman conditions hold simultaneously: Mutual Exclusion (non-shareable resources), Hold and Wait (holding one resource while requesting another), No Pre-emption (resources cannot be forcibly reclaimed), and Circular Wait (a closed cycle of waiting processes). Operating systems prevent deadlocks by breaking at least one condition—such as enforcing a global resource ordering to eliminate circular wait—or avoid them dynamically using Banker's Algorithm.",
        bulletPoints: [
          "Turnaround Time = Completion Time − Arrival Time; Waiting Time = Turnaround Time − Burst Time.",
          "Pre-emptive scheduling (e.g., Round Robin) interrupts running tasks via timer interrupts; non-pre-emptive scheduling lets a process run until completion or I/O block.",
          "Virtual memory uses paging (fixed-size frames/pages) to run programs larger than physical RAM; excessive page swapping causes disk thrashing.",
          "Breaking Circular Wait by numbering resources and requiring requests in ascending order prevents deadlock reliably.",
        ],
        workedExample:
          "Compute average waiting time under Round Robin (Time Quantum q = 4 ms) for three processes arriving at t = 0:\nP1 burst = 9 ms, P2 burst = 4 ms, P3 burst = 5 ms.\nGantt Timeline:\n0–4 ms: P1 runs (5 ms left)\n4–8 ms: P2 runs (0 ms left → P2 finishes at t = 8)\n8–12 ms: P3 runs (1 ms left)\n12–16 ms: P1 runs (1 ms left)\n16–17 ms: P3 runs (0 ms left → P3 finishes at t = 17)\n17–18 ms: P1 runs (0 ms left → P1 finishes at t = 18)\nWaiting Times (Completion − Burst):\nP1 = 18 − 9 = 9 ms; P2 = 8 − 4 = 4 ms; P3 = 17 − 5 = 12 ms.\nAverage Waiting Time = (9 + 4 + 12) / 3 = 25 / 3 = 8.33 ms.",
      },
      {
        heading: "2. OSI Seven-Layer Model vs TCP/IP Protocol Suite",
        content:
          "Layered networking architectures divide complex communication tasks into modular layers where each layer provides services to the layer above and hides implementation details. On the sender side, data undergoes encapsulation as each layer prepends its own header (forming segments at Transport, packets at Network, and frames at Data Link) before Physical transmission as electrical, optical, or radio signals; the receiver reverses this process through decapsulation.\n\nWhile the OSI model defines seven theoretical layers, the practical Internet runs on the four-layer TCP/IP stack (Application, Transport, Internet, Network Access). TCP provides reliable, connection-oriented byte streams using a three-way handshake (SYN, SYN-ACK, ACK), sequence numbers, and retransmission, whereas UDP offers lightweight connectionless datagrams preferred for live voice/video streaming and DNS lookups where low latency outweighs occasional packet loss.",
        bulletPoints: [
          "Layer 2 (Data Link) uses 48-bit MAC addresses and switches to deliver frames inside a local LAN.",
          "Layer 3 (Network / Internet) uses logical IP addresses and routers to forward packets across multiple networks.",
          "Layer 4 (Transport) uses 16-bit port numbers (e.g., HTTP 80, HTTPS 443, SMTP 25) to multiplex applications.",
          "TCP guarantees ordered, error-checked delivery; UDP sacrifices reliability for minimal header overhead and speed.",
        ],
        workedExample:
          "Trace encapsulation of an HTTP request from a Yaoundé browser to a web server:\nStep 1 (Application Layer): Browser builds HTTP GET /results HTTP/1.1 payload.\nStep 2 (Transport Layer): TCP adds Source Port 51420, Dest Port 443, and sequence number → Segment.\nStep 3 (Network Layer): IP adds Source IP 192.168.1.15 and Dest IP 102.244.18.9 → Packet.\nStep 4 (Data Link Layer): Ethernet adds local NIC MAC, default gateway router MAC, and CRC trailer → Frame.\nStep 5 (Physical Layer): NIC encodes frame into binary voltage pulses/Wi-Fi radio waves onto the medium.",
      },
      {
        heading: "3. Relational Database Normalisation (1NF, 2NF, 3NF)",
        content:
          "Normalisation is a formal step-by-step decomposition of poorly structured relations into clean tables that eliminate redundancy and modification anomalies. First Normal Form (1NF) requires atomic (indivisible) cell values, no repeating groups, and a defined primary key. Second Normal Form (2NF) requires 1NF plus the removal of partial dependencies—meaning no non-key attribute may depend on only part of a composite primary key.\n\nThird Normal Form (3NF) requires 2NF plus the removal of transitive dependencies, where a non-key attribute determines another non-key attribute (A → B → C). Every non-key column in 3NF depends on 'the key, the whole key, and nothing but the key.' Splitting offending attributes into their own lookup tables ensures that updating a single fact (such as a supplier's phone number or department location) requires editing exactly one row.",
        bulletPoints: [
          "UNF → 1NF: Remove repeating groups and ensure every cell contains a single atomic value.",
          "1NF → 2NF: Move attributes dependent on only one part of a composite key into a separate table.",
          "2NF → 3NF: Move non-key attributes dependent on another non-key attribute into a new referenced table.",
          "Over-normalisation can increase the number of JOINs needed in read-heavy reports, occasionally motivating controlled denormalisation.",
        ],
        workedExample:
          "Normalise OrderLine(OrderID, ProductID, ProductName, UnitPrice, Qty, CustomerID, CustomerCity) to 3NF:\nPrimary Key = (OrderID, ProductID) [already atomic → 1NF].\nStep 1 (To 2NF — remove partial dependencies):\n- ProductName and UnitPrice depend only on ProductID.\n- CustomerID and CustomerCity depend only on OrderID.\nResulting 2NF tables:\n  PRODUCT(ProductID [PK], ProductName, UnitPrice)\n  ORDER(OrderID [PK], CustomerID, CustomerCity)\n  ORDER_LINE(OrderID [PK, FK], ProductID [PK, FK], Qty)\nStep 2 (To 3NF — remove transitive dependency OrderID → CustomerID → CustomerCity):\n  CUSTOMER(CustomerID [PK], CustomerCity)\n  ORDER(OrderID [PK], CustomerID [FK])\n  PRODUCT(ProductID [PK], ProductName, UnitPrice)\n  ORDER_LINE(OrderID [PK, FK], ProductID [PK, FK], Qty)",
      },
      {
        heading: "4. Relational Queries with SQL DDL, DML, and JOINs",
        content:
          "Structured Query Language (SQL) is the standard declarative language for defining schemas (DDL: CREATE TABLE, ALTER, DROP) and manipulating or retrieving records (DML: SELECT, INSERT, UPDATE, DELETE). Aggregate functions (COUNT, SUM, AVG, MIN, MAX) combine with GROUP BY and HAVING clauses to generate management summaries directly inside the database engine.\n\nBecause normalised 3NF schemas distribute related attributes across multiple tables, SQL JOIN operations recombine them dynamically at query time. An INNER JOIN returns only rows with matching keys in both tables, while a LEFT JOIN returns every row from the left table along with matched right-table columns (inserting NULL where no match exists). Proper indexing on primary and foreign keys keeps multi-table joins fast even on millions of rows.",
        bulletPoints: [
          "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.",
          "INNER JOIN discards unmatched rows; LEFT OUTER JOIN preserves all left-table rows.",
          "Always qualify ambiguous column names with table aliases (e.g., o.OrderID, c.CustomerName).",
          "Use ORDER BY column ASC/DESC to sort final query output deterministically.",
        ],
        workedExample:
          "List each Douala customer's name and total order value above 50,000 FCFA:\nSELECT c.FullName, SUM(ol.Qty * p.UnitPrice) AS TotalSpent\nFROM CUSTOMER c\nINNER JOIN ORDERS o ON c.CustomerID = o.CustomerID\nINNER JOIN ORDER_LINE ol ON o.OrderID = ol.OrderID\nINNER JOIN PRODUCT p ON ol.ProductID = p.ProductID\nWHERE c.City = 'Douala'\nGROUP BY c.CustomerID, c.FullName\nHAVING SUM(ol.Qty * p.UnitPrice) > 50000\nORDER BY TotalSpent DESC;",
      },
    ],
    comparisonTable: {
      title: "Mapping Between the OSI Model and the TCP/IP Stack",
      headers: ["OSI Layer", "TCP/IP Layer", "Protocol Data Unit (PDU)", "Key Protocols / Hardware"],
      rows: [
        ["7. Application / 6. Presentation / 5. Session", "Application", "Data", "HTTP, HTTPS, DNS, SMTP, FTP"],
        ["4. Transport", "Transport", "Segment / Datagram", "TCP, UDP (Port numbers)"],
        ["3. Network", "Internet", "Packet", "IPv4, IPv6, ICMP, Routers"],
        ["2. Data Link", "Network Access", "Frame", "Ethernet, Wi-Fi (802.11), Switches, MAC"],
        ["1. Physical", "Network Access", "Bits", "Fibre optic, UTP copper, Radio signals"],
      ],
    },
    diagram: {
      type: "cycle",
      title: "Operating System Process Lifecycle",
      caption: "State transitions controlled by the OS scheduler and I/O interrupt handlers.",
      center: "OS Kernel",
      nodes: [
        { label: "New", sub: "Process created in memory" },
        { label: "Ready", sub: "Queued waiting for CPU slice" },
        { label: "Running", sub: "Executing instructions on CPU" },
        { label: "Blocked / Wait", sub: "Suspended awaiting disk or I/O" },
        { label: "Terminated", sub: "Completed; resources released" },
      ],
    },
    examTips: [
      "Always name all four Coffman conditions (Mutual Exclusion, Hold and Wait, No Pre-emption, Circular Wait) when explaining deadlocks.",
      "In 3NF normalisation questions, clearly show intermediate 1NF and 2NF steps, underline primary keys, and mark foreign keys with (FK) or an asterisk.",
      "Remember the exact difference between WHERE (filters raw rows before aggregation) and HAVING (filters grouped totals after GROUP BY).",
      "When contrasting TCP and UDP, link each protocol to a concrete real-world application (e.g., TCP for banking/web pages; UDP for VoIP calls or online gaming).",
    ],
    quickCheck: [
      {
        question: "Why can Round Robin scheduling prevent starvation whereas strict Priority Scheduling can cause it?",
        answer:
          "Round Robin grants every Ready process a fixed CPU time slice in cyclic order, guaranteeing progress for all jobs. In strict Priority Scheduling, continuously arriving high-priority jobs can delay a low-priority process indefinitely unless aging is applied.",
      },
      {
        question: "What distinguishes a partial dependency (violating 2NF) from a transitive dependency (violating 3NF)?",
        answer:
          "A partial dependency occurs when a non-key attribute depends on only part of a composite primary key. A transitive dependency occurs when a non-key attribute depends on another non-key attribute rather than directly on the primary key.",
      },
      {
        question: "Explain the difference between an INNER JOIN and a LEFT JOIN in SQL.",
        answer:
          "An INNER JOIN returns only rows that have matching key values in both joined tables. A LEFT JOIN returns all rows from the left table plus matching rows from the right table, filling unmatched right-table columns with NULL.",
      },
      {
        question: "Which OSI layers are responsible for MAC addressing and IP routing respectively?",
        answer:
          "Layer 2 (Data Link layer) handles physical MAC addressing within a local segment, while Layer 3 (Network layer) performs logical IP addressing and packet routing across interconnected networks.",
      },
    ],
  },
  {
    titles: ["Computer Networks, Internet Protocols & Cybersecurity"],
    keywords: [
      "lan wan network topologies",
      "star bus ring topology",
      "tcp ip http protocols",
      "malware firewalls cybersecurity",
      "symmetric asymmetric encryption",
    ],
    overview:
      "Interconnected computer networks allow schools, banks, hospitals, and mobile platforms across Cameroon and the wider world to share hardware, exchange messages, and access cloud services instantaneously. Choosing appropriate network scales, physical topologies, and Internet protocols ensures high availability and throughput. Because open connectivity also exposes devices to unauthorised access and malicious software, layered cybersecurity defences—combining firewalls, anti-malware controls, strong authentication, and cryptography—are indispensable.",
    keyDefinitions: [
      {
        term: "Local Area Network (LAN)",
        definition:
          "A high-speed network linking computers and peripherals within a single confined geographical site such as a school lab, office building, or hospital campus.",
      },
      {
        term: "Wide Area Network (WAN)",
        definition:
          "A telecommunications network spanning cities, regions, or continents by interconnecting multiple LANs through public or leased transmission links and routers.",
      },
      {
        term: "Network Topology",
        definition:
          "The physical or logical geometric arrangement of nodes (workstations, servers, switches) and interconnecting communication links in a network.",
      },
      {
        term: "Firewall",
        definition:
          "A hardware appliance or software security barrier that monitors and filters incoming and outgoing network traffic according to predefined security rules.",
      },
      {
        term: "Malware",
        definition:
          "Malicious software—including viruses, worms, Trojans, spyware, and ransomware—designed to disrupt operations, steal confidential data, or extort payment.",
      },
      {
        term: "Encryption",
        definition:
          "The mathematical process of scrambling readable plaintext into unreadable ciphertext using a cryptographic algorithm and key so only authorised recipients can decrypt it.",
      },
    ],
    sections: [
      {
        heading: "1. LAN vs WAN and Transmission Media",
        content:
          "Networks are classified primarily by geographic coverage and ownership. A Local Area Network (LAN) covers a small area—such as a secondary school ICT laboratory in Bamenda—using privately owned Ethernet switches, Unshielded Twisted Pair (UTP) cables, or Wi-Fi access points, delivering high bandwidth (100 Mbps to 10 Gbps) with very low latency. A Wide Area Network (WAN) connects branch offices in Douala, Yaoundé, and Garoua via telecommunications infrastructure operated by ISPs using fibre-optic backbones, cellular 4G/5G links, or satellites.\n\nSelecting transmission media balances bandwidth, distance, electromagnetic interference (EMI) immunity, and cost. Twisted-pair copper cable is inexpensive for short LAN runs up to 100 metres; fibre-optic cable transmits light pulses over tens of kilometres at multi-gigabit speeds with complete immunity to electrical interference; wireless radio (Wi-Fi) provides mobility but suffers from signal attenuation through thick walls and requires WPA3 encryption to prevent eavesdropping.",
        bulletPoints: [
          "LANs feature private ownership, lower setup cost per bit, higher speeds, and fewer transmission errors.",
          "WANs rely on routers and ISP leased lines/fibre backbones to interconnect distant LANs across the Internet.",
          "A Switch forwards Ethernet frames intelligently to the specific destination MAC port, reducing collisions compared with a legacy Hub.",
          "A Router operates at the IP layer to connect different networks and direct packets along optimal paths.",
        ],
        workedExample:
          "Calculate file transfer time for a 120 MB video over a 40 Mbps LAN link:\nStep 1: Convert file size from megabytes (MB) to megabits (Mb):\n1 byte = 8 bits → 120 MB × 8 = 960 Mb.\nStep 2: Apply Time = Data Size / Bandwidth:\nTime = 960 Mb / 40 Mbps = 24 seconds (theoretical minimum ignoring protocol header overhead).\nNote: Over a slower 8 Mbps WAN link, the same file takes 960 / 8 = 120 seconds (2 minutes).",
      },
      {
        heading: "2. Star, Bus, and Ring Network Topologies",
        content:
          "Physical topology strongly influences fault tolerance, cabling cost, and expansion flexibility. In a Star topology, every workstation connects via its own dedicated cable to a central switch; if a single workstation cable breaks, only that device goes offline, making fault isolation effortless—though failure of the central switch brings down the entire segment. Because switches provide dedicated full-duplex links, Star is the dominant topology in modern Ethernet LANs.\n\nIn a Bus topology, all devices attach to a single shared backbone cable fitted with terminators at both ends to absorb signals and prevent reflections; it uses minimal cable but suffers from packet collisions under heavy load, and a single break in the backbone halts the whole network. In a Ring topology, each node connects to exactly two neighbours in a closed loop, passing data in one direction (often using a token to avoid collisions); adding a workstation requires temporarily interrupting the ring unless a dual-ring design is used.",
        bulletPoints: [
          "Star: highest reliability per cable, easy node addition, zero collisions with a switch, higher cable length required.",
          "Bus: cheapest cable outlay for small setups, severe performance degradation as traffic increases, single point of failure on backbone.",
          "Ring: predictable performance under high load (no collisions), but one broken cable or faulty node disrupts a single ring.",
          "Mesh topology links nodes with multiple redundant paths—ideal for critical WAN backbones despite high cost.",
        ],
        workedExample:
          "Compare cabling links needed for 12 workstations in Star vs Full Mesh topologies:\n1. Star topology: each of the 12 workstations needs 1 link to the central switch → 12 cables total.\n2. Full Mesh topology: links = n(n − 1) / 2 = 12 × 11 / 2 = 66 cables total.\nConclusion: Star requires 54 fewer cables than Full Mesh, explaining why LANs adopt Star while Mesh is reserved for core routers.",
      },
      {
        heading: "3. Internet Protocols: TCP/IP, HTTP/HTTPS, DNS, and Email",
        content:
          "Protocols are agreed rules governing message syntax, timing, addressing, and error recovery across heterogeneous devices. The TCP/IP suite underpins the Internet: IP assigns unique addresses and routes packets across intermediate routers, while TCP breaks large files into numbered segments, requests retransmission of lost packets, and reassembles them accurately at the destination.\n\nApplication-layer protocols power everyday online tasks. The Domain Name System (DNS) translates human-readable domain names (such as www.camgceb.org) into numeric IP addresses. HTTP transfers web pages between browsers and servers, while HTTPS wraps HTTP inside TLS encryption to protect login credentials and mobile-money transactions. Email relies on SMTP to send messages between mail servers and IMAP or POP3 for clients to retrieve messages.",
        bulletPoints: [
          "HTTP (port 80) sends web traffic in plaintext; HTTPS (port 443) encrypts traffic and authenticates server identity via digital certificates.",
          "DNS eliminates the need to memorise numeric IP addresses by maintaining distributed hierarchical directory servers.",
          "IMAP synchronises email folders across multiple devices on the server; POP3 typically downloads and removes mail from the server.",
          "FTP/SFTP transfers bulk files between local hosts and remote servers.",
        ],
        workedExample:
          "Trace what happens when a user enters https://portal.example.cm in a web browser:\nStep 1: Browser queries a DNS resolver to map 'portal.example.cm' to its IP address (e.g., 197.159.42.10).\nStep 2: Client and server complete a TCP three-way handshake (SYN → SYN-ACK → ACK) on port 443.\nStep 3: TLS handshake authenticates the server's digital certificate and negotiates a shared symmetric session key.\nStep 4: Browser sends encrypted HTTP GET request; server replies with encrypted HTML/CSS/JS packets.\nStep 5: Browser decrypts and renders the web page, displaying the padlock icon.",
      },
      {
        heading: "4. Malware Threats, Firewalls, and Encryption",
        content:
          "Cybersecurity protects the CIA triad: Confidentiality (preventing unauthorised viewing), Integrity (preventing unauthorised tampering), and Availability (keeping systems accessible). Malware poses severe threats: viruses attach to host files and require user action to spread; worms self-replicate across network vulnerabilities automatically; Trojans masquerade as legitimate utilities to open backdoors; spyware logs keystrokes secretly; and ransomware encrypts victims' files to demand payment. Phishing further exploits human trust via deceptive emails or SMS messages to harvest passwords.\n\nDefence-in-depth layers technical and behavioural controls. Firewalls inspect packet headers (IP addresses, ports) and stateful connections to block unauthorised traffic; anti-malware scanners detect malicious signatures and anomalous behaviour; regular off-site backups neutralize ransomware; and encryption protects data at rest and in transit. Symmetric encryption (e.g., AES) uses one shared secret key for fast bulk encryption, whereas asymmetric encryption (e.g., RSA) uses a mathematically linked public/private key pair to exchange keys securely over untrusted networks.",
        bulletPoints: [
          "Multi-Factor Authentication (MFA) combines something known (password), owned (phone OTP), or inherent (fingerprint).",
          "Packet-filtering firewalls inspect IP/port rules; proxy/application firewalls inspect payload content deeply.",
          "Symmetric encryption (AES) is fast for large files but faces key-distribution risk; asymmetric encryption (RSA) solves secure key exchange.",
          "Prompt OS security patching closes vulnerabilities that network worms and ransomware exploit.",
        ],
        workedExample:
          "Encrypt the word 'NETWORK' using a Caesar shift cipher with key k = 3 (symmetric substitution demonstration):\nAlphabet positions (A=0 ... Z=25): N(13), E(4), T(19), W(22), O(14), R(17), K(10).\nApply C = (P + 3) MOD 26:\nN(13) → 16(Q); E(4) → 7(H); T(19) → 22(W); W(22) → 25(Z); O(14) → 17(R); R(17) → 20(U); K(10) → 13(N).\nCiphertext: 'QHWZRUN'.\nDecryption uses the inverse key P = (C − 3) MOD 26. Modern systems replace Caesar with 256-bit AES because Caesar has only 25 non-trivial keys and fails brute-force attacks instantly.",
      },
    ],
    comparisonTable: {
      title: "Comparison of Common Network Topologies",
      headers: ["Topology", "Cabling Cost", "Fault Tolerance", "Collision Risk", "Scalability"],
      rows: [
        ["Star (Switched)", "Moderate–High", "High for node cables; switch is single failure point", "None (full-duplex switch)", "Very easy to add nodes"],
        ["Bus", "Low", "Low (backbone cut stops all nodes)", "High under heavy load", "Degrades as nodes grow"],
        ["Ring", "Moderate", "Low in single ring; high in dual ring", "None (token passing)", "Disrupts loop during addition"],
        ["Mesh", "Very High", "Highest (multiple redundant routes)", "Low", "Complex and expensive"],
      ],
    },
    diagram: {
      type: "flow",
      title: "Secure HTTPS Web Request & Firewall Flow",
      caption: "How DNS, firewall filtering, and TLS encryption safeguard Internet communication.",
      nodes: [
        { label: "Client Browser", sub: "Enters URL & initiates request" },
        { label: "DNS Resolver", sub: "Maps domain name to IP address" },
        { label: "Firewall", sub: "Filters traffic by IP & port rules" },
        { label: "TLS Handshake", sub: "Authenticates cert & negotiates key" },
        { label: "Web Server", sub: "Returns encrypted HTTPS payload" },
      ],
    },
    examTips: [
      "Clearly differentiate a Virus (needs a host file and human action to spread) from a Worm (self-replicates across networks independently) and a Trojan (disguised as legitimate software).",
      "Always state whether a Star network uses a Switch or a Hub—switches prevent collisions by sending frames only to the intended MAC address.",
      "Explain why HTTPS combines both asymmetric encryption (during the initial TLS handshake to exchange a session key securely) and symmetric encryption (to encrypt bulk page data quickly).",
      "In bandwidth calculations, remember to convert bytes to bits by multiplying by 8 (1 Byte = 8 bits) before dividing by Mbps.",
    ],
    quickCheck: [
      {
        question: "Why does a switched Star topology outperform a Bus topology in a 40-computer school ICT lab?",
        answer:
          "A switched Star gives every workstation a dedicated full-duplex path to the switch, eliminating packet collisions and isolating individual cable faults so one broken cord does not disable the entire lab.",
      },
      {
        question: "What is the key role of DNS on the Internet?",
        answer:
          "DNS translates human-friendly domain names (such as www.example.cm) into numeric IP addresses required by routers to forward packets to the correct server.",
      },
      {
        question: "Distinguish between symmetric and asymmetric encryption.",
        answer:
          "Symmetric encryption uses a single shared secret key for both encryption and decryption, making it very fast for large data. Asymmetric encryption uses a mathematically linked pair—a public key to encrypt and a private key to decrypt—solving secure key distribution over public networks.",
      },
    ],
  },
  {
    titles: ["Spreadsheets, Databases & System Development Life Cycle"],
    keywords: [
      "spreadsheet if sumif vlookup",
      "relational database forms reports",
      "sdlc system development lifecycle",
      "feasibility testing changeover",
      "digital ethics copyright privacy",
    ],
    overview:
      "Spreadsheets and relational database management systems (RDBMS) are the workhorse productivity tools for financial modelling, stock management, and administrative reporting in modern organisations. When an institution requires a bespoke software solution rather than an off-the-shelf spreadsheet, systems analysts guide the project through the structured phases of the System Development Life Cycle (SDLC). Throughout development and daily operation, ICT professionals must also uphold digital ethics, data privacy, and intellectual property copyright laws.",
    keyDefinitions: [
      {
        term: "Absolute Cell Reference",
        definition:
          "A spreadsheet coordinate locked with dollar signs (such as $D$2) so its column and row do not shift when a formula is replicated across other cells.",
      },
      {
        term: "VLOOKUP Function",
        definition:
          "A vertical lookup spreadsheet function that searches for a key value in the leftmost column of a table range and returns a corresponding value from a specified column.",
      },
      {
        term: "Database Form & Report",
        definition:
          "A Form provides a user-friendly screen for structured data entry and validation, whereas a Report formats query results into printable management summaries with totals.",
      },
      {
        term: "System Development Life Cycle (SDLC)",
        definition:
          "A structured multi-stage methodology (Feasibility/Analysis, Design, Implementation, Testing, Deployment, Maintenance) governing how information systems are built and evolved.",
      },
      {
        term: "Feasibility Study (TELOS)",
        definition:
          "An initial assessment determining whether a proposed project is viable across Technical, Economic, Legal, Operational, and Schedule dimensions.",
      },
      {
        term: "Intellectual Property & Copyright",
        definition:
          "Legal rights granting creators exclusive control over copying, distributing, or modifying original software code, music, texts, and digital media.",
      },
    ],
    sections: [
      {
        heading: "1. Advanced Spreadsheet Modelling: IF, SUMIF, and VLOOKUP",
        content:
          "Spreadsheets organise numerical models into grids of rows and columns where formulas automatically recalculate whenever input assumptions change, enabling rapid 'what-if' sensitivity analysis. Distinguishing relative references (B2, which adjust automatically on autofill) from absolute references ($F$1, fixed on a single tax rate or exchange rate cell) prevents widespread formula errors in payroll and budgeting models.\n\nConditional and lookup functions automate business decisions cleanly. The IF function evaluates a logical test and returns one value if true and another if false (and can be nested for multi-band grading or tax brackets). SUMIF and COUNTIF aggregate only cells matching a stated criterion (such as total sales in Yaoundé), while VLOOKUP(lookup_value, table_array, col_index_num, FALSE) retrieves exact matches such as product unit prices from a reference catalogue.",
        bulletPoints: [
          "Syntax: =IF(condition, value_if_true, value_if_false); =SUMIF(criteria_range, criteria, sum_range).",
          "In VLOOKUP, always set the 4th argument to FALSE for exact ID/code matches and lock table_array with $ signs.",
          "Data validation rules (dropdown lists, numeric ranges) and conditional formatting highlight anomalies immediately.",
          "Charts (bar, line, pie) communicate trends visually—always include axis labels, units (e.g., FCFA), and titles.",
        ],
        workedExample:
          "Sales sheet for a Buea shop: Column A = Region, Column B = ProductCode, Column C = Qty, Column D = UnitPrice, Column E = LineTotal; PriceTable is in $H$2:$I$10.\n1. Lookup exact unit price in D2:\n   =VLOOKUP(B2, $H$2:$I$10, 2, FALSE)\n2. Compute LineTotal with 10% bulk discount if Qty ≥ 20 in E2:\n   =IF(C2>=20, C2*D2*0.9, C2*D2)\n3. Total revenue strictly from 'Littoral' region:\n   =SUMIF(A2:A50, \"Littoral\", E2:E50)\nCheck: If C2 = 25 and D2 = 4,000 FCFA, E2 = 25 × 4,000 × 0.9 = 90,000 FCFA.",
      },
      {
        heading: "2. Relational Databases: Tables, Queries, Forms, and Reports",
        content:
          "While spreadsheets excel at numerical modelling and charting, they struggle when multiple users edit thousands of interconnected records simultaneously. Relational Database Management Systems (such as PostgreSQL, MySQL, or Microsoft Access) store data in structured tables linked by primary and foreign keys, enforce strict field data types and validation rules, and support concurrent multi-user transactions safely.\n\nEnd users interact with a database through four core objects. Tables hold raw normalised records; Forms simplify accurate input with combo boxes, masks, and buttons; Queries filter, sort, and calculate subsets across joined tables without altering stored records; and Reports present grouped summaries—such as monthly payroll slips or GCE centre statistics—formatted cleanly for printing or PDF export.",
        bulletPoints: [
          "Validation checks at field level include presence check, range check (0 ≤ Score ≤ 100), format/input mask, and lookup check.",
          "Parameter queries prompt users for search criteria at runtime (e.g., entering a specific month or branch code).",
          "Calculated fields in queries compute derived values dynamically (e.g., GrossPay: [Hours]*[Rate]) instead of storing redundant totals.",
          "Role-based access permissions restrict sensitive HR or accounting tables to authorised staff.",
        ],
        workedExample:
          "Design a hospital clinic database validation and query structure:\nTable PATIENT (PatientID [Text, PK, Input Mask 'PAT-0000'], FullName [Required], Age [Number, Range 0..120]).\nTable VISIT (VisitID [AutoNumber, PK], PatientID [FK], VisitDate [Date/Time], FeeFCFA [Currency, ≥ 0]).\nQuery 'HighValueVisits':\nFields: PATIENT.FullName, VISIT.VisitDate, VISIT.FeeFCFA\nCriteria: FeeFCFA >= 25000 AND VisitDate >= #01/01/2026#\nSort: FeeFCFA Descending → produces an instant list of major medical visits for billing review.",
      },
      {
        heading: "3. System Development Life Cycle (SDLC) Phases & Changeover",
        content:
          "Developing an organisational information system without structured planning leads to budget overruns, missed requirements, and user rejection. The SDLC begins with Feasibility Study (evaluating TELOS factors) and Analysis (gathering requirements via interviews, questionnaires, observation, and document inspection). During Design, analysts specify inputs, outputs, database schemas, security controls, and user interfaces. Implementation translates designs into software code, builds databases, and prepares user and technical documentation.\n\nRigorous Testing validates unit modules, integrated workflows, and full system acceptance before Deployment (changeover). Four changeover strategies exist: Direct Cutover (cheap and immediate, but high risk if bugs appear), Parallel Running (old and new systems run together—safest, but doubles workload and cost), Pilot Implementation (rolled out to one branch first to limit risk), and Phased Implementation (deployed module by module). Ongoing Maintenance covers corrective (bug fixes), adaptive (new regulations/OS updates), and perfective (performance enhancements) work.",
        bulletPoints: [
          "Fact-finding techniques: interviews (deep insights), questionnaires (large audiences), observation (actual workflow), document review (existing forms).",
          "User documentation explains installation, navigation, and troubleshooting; technical documentation covers code, ER diagrams, and file structures.",
          "Parallel running suits mission-critical banking systems; direct cutover suits simple non-critical upgrades.",
          "Maintenance typically consumes the largest share of a software system's lifetime cost.",
        ],
        workedExample:
          "Select a changeover strategy for a Cameroonian microfinance institution with 15 branches upgrading its core loan ledger:\nOption A (Direct): Too risky—any calculation bug halts deposits across all 15 branches.\nOption B (Parallel across all 15 branches): Very expensive due to double data entry.\nRecommended Choice: Pilot Implementation at 1 medium-sized branch (e.g., Limbe) running in Parallel for 1 month.\nRationale: Real transactions test accuracy safely at limited cost; once staff confirm zero discrepancies, remaining branches migrate cleanly.",
      },
      {
        heading: "4. Digital Ethics, Copyright, Software Licensing, and Privacy",
        content:
          "Widespread digital adoption introduces legal and ethical responsibilities regarding intellectual property, privacy, and equitable access. Copyright law protects software, textbooks, photographs, and music automatically upon creation; unauthorised copying, cracking, or distributing commercial programs constitutes software piracy, which carries civil and criminal penalties and exposes organisations to embedded malware. Creative Commons licences allow authors to share materials legally under stated conditions (such as attribution or non-commercial use).\n\nOpen-source software (such as Linux, LibreOffice, and Python) grants freedom to inspect, modify, and redistribute source code, lowering costs for schools and startups compared with proprietary licences. Meanwhile, data protection principles oblige organisations collecting personal records to gather data fairly and lawfully, keep it accurate and secure, use it only for stated purposes, and never retain it longer than necessary.",
        bulletPoints: [
          "Proprietary licence: closed source code, paid per seat/site, vendor-controlled updates and support.",
          "Open-source licence (e.g., GPL, MIT): freely accessible source code, community support, customisable without vendor lock-in.",
          "Plagiarism is presenting another author's work or code as one's own without proper citation.",
          "Digital divide: disparities in Internet access, electricity, and digital literacy between urban and rural communities.",
        ],
        workedExample:
          "Evaluate licensing choices for a new 50-PC community ICT centre in Bamenda on a tight budget:\nProprietary Suite Cost: 50 PCs × 85,000 FCFA/licence = 4,250,000 FCFA initial outlay.\nOpen-Source Alternative (Ubuntu Linux + LibreOffice): 0 FCFA licence fees; budget redirected to reliable solar backup power and staff training.\nEthical Rule: Never install pirated copies of proprietary software; choose either legal site licences or legitimate open-source tools.",
      },
    ],
    comparisonTable: {
      title: "Comparison of System Changeover Strategies in SDLC",
      headers: ["Strategy", "Risk Level", "Operating Cost", "Speed of Rollout", "Best Scenario"],
      rows: [
        ["Direct Cutover", "Very High", "Lowest", "Immediate", "Small non-critical systems with thorough pre-testing"],
        ["Parallel Running", "Lowest", "Highest (double work)", "Slow", "Banking, payroll, or hospital billing systems"],
        ["Pilot Implementation", "Low–Moderate", "Moderate", "Gradual by site", "Multi-branch retail or microfinance networks"],
        ["Phased Implementation", "Moderate", "Moderate", "Gradual by module", "Large ERP suites (HR, Finance, Stock deployed in turns)"],
      ],
    },
    diagram: {
      type: "cycle",
      title: "System Development Life Cycle (SDLC)",
      caption: "Iterative progression from feasibility assessment through deployment and ongoing maintenance.",
      center: "SDLC",
      nodes: [
        { label: "Feasibility", sub: "Assess TELOS viability & scope" },
        { label: "Analysis", sub: "Gather requirements & workflows" },
        { label: "Design", sub: "Model UI, schemas & security" },
        { label: "Implementation", sub: "Write code & build database" },
        { label: "Testing", sub: "Run unit, integration & UAT" },
        { label: "Deploy & Maintain", sub: "Changeover, support & updates" },
      ],
    },
    examTips: [
      "Always include the dollar signs ($A$2:$C$20) on the lookup table range inside VLOOKUP formulas so autofilling down a column does not shift the table reference.",
      "Memorise the TELOS acronym (Technical, Economic, Legal, Operational, Schedule) for SDLC feasibility questions and give one concrete example for each.",
      "Clearly separate Validation (automated software check that data is sensible and conforms to rules) from Proofreading / Double-entry checks (checking that copied data matches the original paper source).",
      "When comparing proprietary and open-source software, discuss total cost of ownership (licences, training, support, hardware compatibility) rather than purchase price alone.",
    ],
    quickCheck: [
      {
        question: "Why must the 4th argument of VLOOKUP be set to FALSE when searching for an EmployeeID?",
        answer:
          "Setting the 4th argument to FALSE forces an exact match and allows the table to be unsorted. Omitting it (or using TRUE) performs an approximate match that can return incorrect records if the ID does not exist or the table is unsorted.",
      },
      {
        question: "Distinguish between corrective, adaptive, and perfective maintenance in the SDLC.",
        answer:
          "Corrective maintenance fixes software bugs discovered after deployment; adaptive maintenance modifies the system to cope with external changes (such as new tax laws or OS versions); perfective maintenance improves speed, usability, or adds new features.",
      },
      {
        question: "State three advantages of using a Database Form over typing directly into a datasheet table.",
        answer:
          "Forms present one record clearly at a time to reduce row-slip errors, embed dropdowns and validation rules to block invalid data, and can hide sensitive or auto-generated fields from data-entry clerks.",
      },
    ],
  },
  {
    titles: ["Information Systems, Networking, Web Technologies & Security"],
    keywords: [
      "mis dss tps information systems",
      "ipv4 ipv6 cidr subnetting",
      "cloud computing iaas paas saas",
      "public key cryptography digital signatures",
      "project management pert gantt chart",
    ],
    overview:
      "At the enterprise level, ICT integrates organisational decision systems, scalable IP networking, elastic cloud platforms, cryptographic trust infrastructures, and formal project scheduling. Organisations layer Transaction Processing Systems (TPS), Management Information Systems (MIS), and Decision Support Systems (DSS) to convert daily operational data into strategic insight. Supporting these platforms requires IPv4/IPv6 subnetting, cloud service governance, public-key cryptography, and rigorous PERT and Gantt project control.",
    keyDefinitions: [
      {
        term: "Management Information System (MIS)",
        definition:
          "An integrated system that summarises routine data from Transaction Processing Systems into structured periodic reports (weekly sales, stock variance) for middle managers.",
      },
      {
        term: "Decision Support System (DSS)",
        definition:
          "An interactive analytical system combining databases, mathematical models, and 'what-if' simulations to assist managers with semi-structured or unstructured decisions.",
      },
      {
        term: "IP Subnetting (CIDR)",
        definition:
          "The logical partitioning of an IP network into smaller sub-networks by borrowing host bits into the network prefix (e.g., /26), conserving IP addresses and isolating broadcast traffic.",
      },
      {
        term: "Cloud Computing",
        definition:
          "On-demand Internet delivery of pooled computing resources—servers, storage, databases, and applications—billed elastically under IaaS, PaaS, or SaaS models.",
      },
      {
        term: "Digital Signature",
        definition:
          "A cryptographic tag created by encrypting a message's hash digest with the sender's private key, guaranteeing authentication, message integrity, and non-repudiation.",
      },
      {
        term: "Critical Path (PERT)",
        definition:
          "The longest sequence of dependent activities through a project network diagram, having zero float/slack and determining the shortest possible total project duration.",
      },
    ],
    sections: [
      {
        heading: "1. Enterprise Information Systems: TPS, MIS, DSS, and ESS",
        content:
          "Information systems align with the organisational management hierarchy. At the operational base, Transaction Processing Systems (TPS) capture high-volume daily events—such as mobile money deposits, supermarket POS checkouts, or airline bookings—with strict ACID reliability. Middle managers rely on Management Information Systems (MIS) that aggregate TPS records into scheduled summary and exception reports to track departmental KPIs.\n\nWhen problems are semi-structured—such as deciding where to open a new distribution warehouse in Cameroon or forecasting revenue under fluctuating cocoa prices—managers use Decision Support Systems (DSS) equipped with statistical models, spreadsheets, and interactive scenario analysis. At the strategic apex, Executive Support Systems (ESS) present high-level visual dashboards combining internal MIS metrics with external market intelligence.",
        bulletPoints: [
          "TPS: structured, high-frequency operational data capture (e.g., ATM withdrawals, payroll processing).",
          "MIS: routine periodic/exception reports for middle management derived directly from TPS databases.",
          "DSS: model-driven, interactive 'what-if' and sensitivity analysis for non-routine tactical decisions.",
          "Expert Systems mimic human domain specialists using a Knowledge Base (facts/rules) and an Inference Engine.",
        ],
        workedExample:
          "Map four workflows in a Cameroonian commercial bank to the correct information system level:\n1. Recording 12,000 daily teller cash deposits and ATM transfers → TPS (operational accuracy).\n2. Generating a weekly report of branches whose loan default rate exceeds 5% → MIS (exception reporting).\n3. Modelling how a 1.5% BEAC interest-rate hike impacts mortgage repayments over 10 years → DSS (what-if simulation).\n4. Board dashboard comparing 5-year regional market share against competitors → ESS (strategic planning).",
      },
      {
        heading: "2. IPv4 Subnetting, CIDR, and Transition to IPv6",
        content:
          "IPv4 addresses consist of 32 bits written as four dotted-decimal octets (yielding ~4.3 billion total addresses), which have reached global exhaustion due to smartphones and IoT expansion. Classless Inter-Domain Routing (CIDR) notation (such as 192.168.10.0/26) specifies how many leading bits identify the network; the remaining h = 32 − prefix bits identify hosts, yielding 2ʰ − 2 usable host addresses per subnet (excluding the all-zeros network ID and all-ones broadcast address).\n\nIPv6 solves address depletion permanently using 128-bit hexadecimal addresses (eight colon-separated 16-bit groups, e.g., 2001:0db8:85a3::8a2e:0370:7334), providing 2¹²⁸ ≈ 3.4 × 10³⁸ addresses. Beyond vast address space, IPv6 simplifies router header processing, supports stateless address auto-configuration (SLAAC), eliminates the need for Network Address Translation (NAT), and integrates IPsec security natively.",
        bulletPoints: [
          "Subnet mask bits: /24 = 255.255.255.0 (254 hosts); /25 = 255.255.255.128 (126 hosts); /26 = 255.255.255.192 (62 hosts).",
          "Two IPv6 compression rules: omit leading zeros in any 16-bit block, and replace ONE contiguous run of all-zero blocks with '::'.",
          "Private IPv4 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) require NAT to reach the public Internet.",
          "Dual-stack routers run IPv4 and IPv6 concurrently to support gradual migration.",
        ],
        workedExample:
          "Subnet the network 192.168.50.0/24 into 4 equal subnets for 4 university faculties:\nStep 1: Need 4 subnets → borrow s = 2 host bits since 2² = 4. New prefix = /24 + 2 = /26.\nStep 2: Subnet mask = 255.255.255.192 (11000000₂ = 192). Block size = 256 − 192 = 64.\nStep 3: Remaining host bits h = 32 − 26 = 6 → Usable hosts per subnet = 2⁶ − 2 = 62.\nStep 4: Subnet table:\n- Subnet 1: Network 192.168.50.0/26   | Usable .1–.62   | Broadcast .63\n- Subnet 2: Network 192.168.50.64/26  | Usable .65–.126 | Broadcast .127\n- Subnet 3: Network 192.168.50.128/26 | Usable .129–.190| Broadcast .191\n- Subnet 4: Network 192.168.50.192/26 | Usable .193–.254| Broadcast .255",
      },
      {
        heading: "3. Cloud Computing Models and Public-Key Cryptography",
        content:
          "Cloud computing shifts IT expenditure from upfront capital hardware purchases (CapEx) to scalable pay-as-you-go operational costs (OpEx). Three service models divide management responsibility: Infrastructure as a Service (IaaS, e.g., virtual machines and raw storage where the client manages the OS and apps), Platform as a Service (PaaS, managed runtimes and databases where developers deploy only application code), and Software as a Service (SaaS, ready-to-use browser apps like webmail or online accounting). Deployment models span Public, Private, and Hybrid clouds depending on data-sovereignty and compliance rules.\n\nSecuring cloud and web transactions relies on Public Key Infrastructure (PKI). Cryptographic hash functions (such as SHA-256) generate fixed-length irreversible fingerprints so any single-bit modification alters the hash drastically. To create a digital signature, the sender hashes a document and encrypts that hash with their private key; the recipient decrypts the signature using the sender's public key (certified by a trusted Certificate Authority) and compares hashes to prove authenticity, integrity, and non-repudiation.",
        bulletPoints: [
          "Cloud benefits: rapid elasticity, global accessibility, reduced hardware maintenance, and automated disaster recovery.",
          "Cloud risks: Internet bandwidth dependency, vendor lock-in, recurring subscription costs, and multi-tenant data privacy concerns.",
          "Confidentiality uses recipient's Public key to encrypt; Digital Signatures use sender's Private key to sign.",
          "Digital Certificates (X.509) bind an organisation's identity to its public key, preventing Man-in-the-Middle impersonation.",
        ],
        workedExample:
          "Trace how Alice sends a signed, confidential contract to Bob using PKI:\n1. Integrity & Signature: Alice computes Hash H₁ = SHA-256(Contract), then encrypts H₁ with Alice's PRIVATE key → Digital Signature S.\n2. Confidentiality: Alice encrypts (Contract + S) with a random AES session key K, and encrypts K with Bob's PUBLIC key.\n3. Bob decrypts K using Bob's PRIVATE key, then decrypts Contract and S using K.\n4. Bob decrypts S using Alice's PUBLIC key to recover H₁, independently computes H₂ = SHA-256(Contract), and confirms H₁ = H₂.\nResult: Confidentiality (only Bob reads it), Integrity (unmodified), Authentication & Non-repudiation (only Alice could sign it).",
      },
      {
        heading: "4. IT Project Management: PERT Networks and Gantt Charts",
        content:
          "Delivering complex software and network rollouts on schedule and within budget demands structured project management. A Work Breakdown Structure (WBS) decomposes deliverables into discrete tasks with estimated durations and logical predecessor dependencies. Gantt charts plot tasks as horizontal bars against a calendar timeline, giving managers an instant visual overview of overlapping activities, milestones, and actual versus planned progress.\n\nFor rigorous dependency scheduling, Program Evaluation and Review Technique (PERT) / Critical Path Method (CPM) networks compute each task's Earliest Start Time (EST), Earliest Finish Time (EFT = EST + Duration) via a forward pass, and Latest Finish Time (LFT) and Latest Start Time (LST = LFT − Duration) via a backward pass. Tasks with Total Float = LFT − EFT = 0 form the Critical Path: any delay on a critical task delays the entire project, whereas non-critical tasks possess float/slack allowing resource levelling.",
        bulletPoints: [
          "PERT expected time formula for uncertain durations: Tₑ = (O + 4M + P) / 6 (Optimistic, Most likely, Pessimistic).",
          "Forward pass takes the MAXIMUM EFT of all predecessors; backward pass takes the MINIMUM LST of all successors.",
          "Critical Path = sequence of zero-float activities; crashing (adding resources) only shortens the project if applied to critical tasks.",
          "Gantt charts excel at stakeholder progress reporting, while PERT diagrams expose task dependencies and float clearly.",
        ],
        workedExample:
          "Find the Critical Path and project duration for a campus Wi-Fi upgrade:\nTasks: A (Site Survey, 3d, pred: —); B (Procure APs, 5d, pred: A); C (Run Fibre, 4d, pred: A); D (Install & Config, 3d, pred: B, C); E (User Testing, 2d, pred: D).\nPaths from Start to End:\n- Path 1: A → B → D → E = 3 + 5 + 3 + 2 = 13 days.\n- Path 2: A → C → D → E = 3 + 4 + 3 + 2 = 12 days.\nAnalysis:\n- Minimum project duration = 13 days.\n- Critical Path = A → B → D → E (Float = 0 days on A, B, D, E).\n- Non-critical task C has Total Float = 13 − 12 = 1 day (C can slip by 1 day without delaying completion).",
      },
    ],
    comparisonTable: {
      title: "Comparison of Cloud Computing Service Models (Shared Responsibility)",
      headers: ["Cloud Model", "Provider Manages", "Client Manages", "Typical Examples"],
      rows: [
        ["On-Premises", "None", "Hardware, Network, OS, Runtime, Data, Apps", "Local school server room"],
        ["IaaS", "Physical servers, Storage, Virtualisation", "Guest OS, Middleware, Runtime, Apps, Data", "AWS EC2, Azure Virtual Machines"],
        ["PaaS", "Hardware, OS, Middleware, Runtime", "Application source code and Data", "Google App Engine, Heroku, Render"],
        ["SaaS", "Everything except user configuration", "User accounts, settings, and input Data", "Google Workspace, Microsoft 365, Trello"],
      ],
    },
    diagram: {
      type: "hierarchy",
      title: "Organisational Information Systems Hierarchy",
      caption: "How operational data flows upward from daily transactions to executive strategy.",
      root: { label: "Enterprise IS", sub: "Data-to-decision architecture" },
      nodes: [
        {
          label: "TPS (Operational)",
          sub: "High-volume daily events",
          children: ["POS Sales", "ATM Transfers", "Payroll Runs"],
        },
        {
          label: "MIS (Middle Mgmt)",
          sub: "Structured routine reports",
          children: ["Sales Summaries", "Stock Variance", "KPI Reports"],
        },
        {
          label: "DSS (Tactical)",
          sub: "Interactive decision models",
          children: ["What-If Analysis", "Forecasting", "Simulations"],
        },
        {
          label: "ESS (Strategic)",
          sub: "Executive trend dashboards",
          children: ["Market Share", "Long-Term Plans", "External Data"],
        },
      ],
    },
    examTips: [
      "In subnetting problems, always subtract 2 from 2ʰ (for the network address and broadcast address) when asked for usable host addresses per subnet.",
      "Do not confuse public-key confidentiality (encrypt with recipient's PUBLIC key) with digital signatures (sign hash with sender's PRIVATE key).",
      "When solving PERT/CPM diagrams, always trace every distinct path from Start to Finish; the Critical Path is the LONGEST duration path, not the shortest.",
      "Clearly explain the difference between IaaS, PaaS, and SaaS by identifying exactly which layers the client still controls versus the cloud provider.",
    ],
    quickCheck: [
      {
        question: "How many usable host IP addresses are available in a /27 IPv4 subnet, and what is its subnet mask?",
        answer:
          "Host bits h = 32 − 27 = 5, giving 2⁵ − 2 = 30 usable host addresses. The subnet mask is 255.255.255.224 (since 11100000₂ = 128 + 64 + 32 = 224).",
      },
      {
        question: "Why is a cryptographic hash encrypted with the sender's private key rather than encrypting the entire document directly for a digital signature?",
        answer:
          "Asymmetric encryption (like RSA) is computationally slow on large files. Hashing first produces a compact fixed-size digest (e.g., 256 bits) that signs quickly while still detecting even a single-bit alteration anywhere in the document.",
      },
      {
        question: "Explain the meaning of 'Float' (Slack) in a PERT network and its value for critical activities.",
        answer:
          "Float is the maximum time a task can be delayed without postponing the overall project completion date (Float = LFT − EFT). Every activity on the Critical Path has a float of exactly 0.",
      },
      {
        question: "State one key difference between an MIS and a DSS.",
        answer:
          "An MIS produces scheduled, structured summary and exception reports from internal TPS data for routine monitoring, whereas a DSS provides interactive analytical models and 'what-if' simulations to support semi-structured, non-routine decisions.",
      },
    ],
  },
];
