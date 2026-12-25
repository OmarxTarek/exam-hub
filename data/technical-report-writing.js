window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["technical-report-writing"] = {
  id: "technical-report-writing",
  code: "TRW",
  name: "Technical Report Writing",
  examDate: "2027-01-17",
  accent: "#4F46E5",
  examFormat: "MCQ + Written + Document Drafting & Error Correction",
  hasProofs: false,
  overview:
    "Comprehensive exam preparation for Technical Report Writing (Horus University — Faculty of Artificial Intelligence & Informatics). Covers the 10 qualities of effective technical writing, all 39 mechanics rules (numbers, SI/cgs/English units, equations, symbols, punctuation, grammar, abbreviations, and capitalization), persuasive proposals, testable technical specifications, formal technical reports, 7-minute oral presentations, and workplace Summary/Analysis memos.",
  sources: [
    "Technical_Report_Writing_Lecture_1.pdf",
    "Technical_Report_Writing_Lecture_2_numbers_and_units.pdf",
    "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
    "Technical_Report_Writing_Lecture_3_proposals.pdf",
    "Technical_Report_Writing_Lecture_4_technical_specifications.pdf",
    "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
    "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
    "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
    "Technical_Report_Writing_Question_Bank.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Fundamentals of Effective Technical Writing",
      source: "Technical_Report_Writing_Lecture_1.pdf",
      weight: "Core",
      summary:
        "Defines technical writing vs. popular/advertising/literary writing; details the 10 qualities of good technical writing, audience targeting, the 'gist' test, selecting visuals for concepts and data, and 10 organization patterns."
    },
    {
      id: "lec-2a",
      number: 2,
      title: "Numbers, Units of Measure & Equations (Rules 1–20)",
      source: "Technical_Report_Writing_Lecture_2_numbers_and_units.pdf",
      weight: "Core",
      summary:
        "Rules 1–11 for writing numbers (words vs. numerals, exceptions, series, large numbers, hyphenated unit modifiers, decimals, approximations, sentence openings), Rules 12–16 for English/cgs/SI units and notation, and Rules 17–20 for equations."
    },
    {
      id: "lec-2b",
      number: 2,
      title: "Symbols, Punctuation, Grammar, Abbreviations & Capitalization (Rules 21–39)",
      source: "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
      weight: "Core",
      summary:
        "Rules 21–24 for defining and using symbols; Rules 25–28 for hyphens, serial commas, and parenthetical periods; Rules 29–31 for dangling participles, run-ons, and fragments; Rules 32–35 for abbreviations and avoiding signs; Rules 36–39 for capitalization."
    },
    {
      id: "lec-3",
      number: 3,
      title: "Proposals",
      source: "Technical_Report_Writing_Lecture_3_proposals.pdf",
      weight: "Core",
      summary:
        "Distinguishes proposals from feasibility reports; covers solicited/unsolicited and internal/external proposals, the RFP process, the 9 common sections and 10-step persuasive arc, itemized costing, 4 packaging formats, cover letters, and revision checklist."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Technical Specifications",
      source: "Technical_Report_Writing_Lecture_4_technical_specifications.pdf",
      weight: "High",
      summary:
        "Defines product and software specifications, explains why specs clarify requirements and cut debugging costs, outlines the 4-step development process (SRS to design spec), and applies 4 writing guidelines including measurable criteria and present tense."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Technical Reports",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      weight: "High",
      summary:
        "Covers the 4 initial planning decisions (topic, audience, purpose, type), 7 technical report types, feasibility vs. recommendation vs. evaluation, specific audience definition, topic pitfalls, content/form requirements, and the Chapter 5.6 checklist."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Oral Presentations",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      weight: "Medium",
      summary:
        "Covers informative, instructional, and persuasive presentation purposes; audience profiling; vocal/physical delivery; the 7-minute talk structure (1-1-4-1 min); 5-stage preparation workflow (rehearse 10x); low-complexity visuals; and 4-step Q&A handling."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Memo Writing",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      weight: "High",
      summary:
        "Explains internal workplace memos, characteristics and types, the Summary/Analysis Memo (To/From/Re/Date + Introduction, Summary, Analysis, Recommendation), and the Fallingwater engineering case study linked to Joel Arthur Barker's paradigm concepts."
    }
  ],
  roadmap: [
    // ==================== EASY (6 ITEMS) ====================
    {
      id: "trw-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Definition & The 10 Qualities of Technical Writing",
      frequency: "Lec 1 & Question Bank (Ch 1 Q1–Q5, Q8)",
      keyPoints: [
        "Technical writing communicates specialized information in science and technology accurately and objectively.",
        "Common documents: technical reports, data sheets, software documentation, user manuals, proposals, and operating instructions.",
        "The 10 Qualities: (1) Technically accurate, (2) Useful, (3) Concise, (4) Complete, (5) Clear, (6) Consistent, (7) Correct in language, (8) Targeted, (9) Well organized, (10) Interesting.",
        "Accuracy affects safety: printing 500 psig instead of 50 psig in a pump manual creates a 10x overpressure hazard.",
        "Useful documents place the most important information near the beginning and strip unhelpful background.",
        "Conciseness = 'the whole story in the fewest necessary words' — remove repetition/jargon while preserving technical meaning."
      ],
      comparisonTable: {
        headers: ["Writing Genre", "Primary Focus", "Central Purpose"],
        rows: [
          ["Technical Writing", "Object, process, system, or idea", "Communicate technical information accurately & objectively"],
          ["Popular Writing", "General-interest stories", "Entertain the reader"],
          ["Advertising", "Product appeal & emotions", "Persuade people to buy"],
          ["Literary Writing", "Artistic voice & imagery", "Emphasize style and personal expression"]
        ]
      },
      examTrap:
        "'Persuasive' is NOT one of the 10 qualities of good technical writing (Question Bank Ch 1 Q2). Do not confuse proposals being persuasive with the 10 general qualities list.",
      memoryHook:
        "A-U-C-C-C-C-C-T-W-I: Accurate, Useful, 5 C's (Concise, Complete, Clear, Consistent, Correct in language), Targeted, Well organized, Interesting."
    },
    {
      id: "trw-r2",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "comparison",
      title: "Choosing Visuals & Logical Organization Patterns",
      frequency: "Lec 1 & Question Bank (Ch 1 Q6, Q7, Q10)",
      keyPoints: [
        "Match every visual to what it communicates: photographs/drawings (appearance), maps (location), diagrams (how parts fit together), flowcharts (how a process works), structured diagrams (system components and relationships).",
        "Data visuals: graphs (how one variable changes with another), pie charts (proportions/percentages of a whole), bar charts (comparisons among quantities), tables (organized data for lookup).",
        "Organization by sequence/location: order of location, increasing difficulty (manuals), sequential order (instructions), alphabetical order (directories), chronological order (events).",
        "Organization by reasoning/priority: problem/solution, inverted pyramid (main message first, decreasing importance), deductive (conclusion then evidence), inductive (evidence leading to conclusion), priority list."
      ],
      comparisonTable: {
        headers: ["Visual / Pattern", "Exact Purpose", "Typical Use Case"],
        rows: [
          ["Flowchart", "How a process works", "Software workflow or manufacturing steps"],
          ["Diagram / Structured Diagram", "How parts fit / system components & relationships", "Assembly view or system architecture"],
          ["Bar Chart vs. Pie Chart", "Compare quantities vs. proportions of a whole", "Sales by region vs. budget percentages"],
          ["Graph vs. Table", "Variable relationship vs. organized data lookup", "Temp vs. pressure curve vs. spec lookup"],
          ["Inverted Pyramid", "Main message first, decreasing importance", "Executive summaries and news-style reports"],
          ["Deductive vs. Inductive", "Conclusion → evidence vs. evidence → conclusion", "Decision briefs vs. exploratory analysis"]
        ]
      },
      examTrap:
        "Don't confuse a Diagram (how something fits together) with a Flowchart (how a process works), or Deductive (conclusion first) with Inductive (evidence first).",
      memoryHook:
        "Flow = Process; Bar = Compare; Pie = Percent; Inverted Pyramid = Top-heavy (main point first)."
    },
    {
      id: "trw-r3",
      difficulty: "easy",
      lectureId: "lec-2a",
      type: "writing",
      title: "Core Number Expression Rules (Rules 1–11)",
      frequency: "Lec 2 Part 1 & Question Bank (Ch 2 Q1–Q6, Written Q1, Q2, Q5, Q6)",
      keyPoints: [
        "Rule 1: Spell out single-digit whole numbers (< 10: zero through nine); use numerals for >= 10 (e.g., 10, 110).",
        "Rule 1 Exceptions (ALWAYS numerals even if < 10): units of measure (2 yards), age (6 years old), time (2 pm), dates (October 7, 1992), page numbers (page 3), percentages (4 percent), money (\\$3), proportions (70 to 1).",
        "Rule 2: When two or more numbers appear in the same section, write all as numerals (e.g., 15 pumps, 5 fans, 3 heat exchangers). Exception on slide: if NONE is > 9, spell all out as words.",
        "Rule 3: Use commas in thousands (4,948); millions can be 3,500,000 or 3.5 million.",
        "Rules 4–6: Hyphenate number + unit modifying a noun (15,000-volt charge, 12-inch-long ruler); use singular unit for fractions/decimals <= 1 (0.5 cup, 0.8 ton); write decimals and fractions as numerals (0.4, 4/10).",
        "Rules 7–11: Keep decimal precision consistent; don't inflate accuracy with excess digits; write approximations as words (half a glass, twice the pressure); spell out one of two consecutive numbers — usually the shorter (four 4-color photos); NEVER begin a sentence with numerals."
      ],
      examTrap:
        "Watch '0.8 tons' vs. '0.8 ton' (Rule 5 requires singular for <= 1) and never start a sentence with '154,612 soldiers...' — rephrase to 'A total of 154,612 soldiers...'",
      memoryHook:
        "Under 10 = words, EXCEPT U-A-T-D-P-P-M-P (Units, Age, Time, Dates, Pages, Percent, Money, Proportions)."
    },
    {
      id: "trw-r4",
      difficulty: "easy",
      lectureId: "lec-2b",
      type: "writing",
      title: "Symbols, Abbreviations & Capitalization (Rules 21–24, 32–39)",
      frequency: "Lec 2 Part 2 & Question Bank (Ch 2 Written Q4, Q5d)",
      keyPoints: [
        "Rules 21–24 (Symbols): Use too few rather than too many symbols; define every symbol where introduced in the text (not only in a glossary); avoid symbol duplication; fit symbols grammatically into sentences.",
        "Rule 32: Spell out an abbreviation on first appearance followed by the abbreviation in parentheses — e.g., Artificial Intelligence (AI) — then use the short form. Widely accepted terms like AI and DNA may skip spelling out.",
        "Rule 33: Omit internal and terminal punctuation in abbreviations (5 pm, psi, RSVP, UFO, ASAP). Exception: keep final period when abbreviating a single word (no., fig.).",
        "Rule 34: Abbreviations take the SAME case as the full word/phrase — Software Development Life Cycle (SDLC), not (sdlc).",
        "Rule 35: Avoid using signs in running prose (\" for inch, ' for foot, # for pound/number, @), EXCEPT inside tables.",
        "Rules 36–39 (Capitalization): Capitalize trade/brand names (Microsoft Word, Google), organization names (Ministry of Education, Department of Engineering), and specific proper nouns (Ahmed, Cairo, Monday). NEVER capitalize for emphasis (use bold or italics instead)."
      ],
      examTrap:
        "Writing '75# of #5 carbon black' or '15\" opening' in prose violates Rule 35. Also writing 'VERY IMPORTANT' violates Rule 37 — use bold or italics.",
      memoryHook:
        "First-use Spell-out; Drop Dots (except no./fig.); Match Case; Signs stay in Tables; Caps for Names, NEVER for shouting."
    },
    {
      id: "trw-r5",
      difficulty: "easy",
      lectureId: "lec-6",
      type: "theory",
      title: "Oral Presentations: Purposes, 7-Min Structure & 5-Stage Prep",
      frequency: "Lec 6 (Core Frameworks)",
      keyPoints: [
        "Three core presentation purposes: Informative (report/clarify findings), Instructional (train/standardize skills), Persuasive (drive decisions/action).",
        "Profile situation early: audience composition (specialists vs. decision-makers), venue acoustics/equipment, allotted time window, and listener expectations.",
        "7-Minute Talk Structure: Context (~1 min: identity, role, background) → Introduction (~1 min: topic, purpose, overview) → Body (~4 min: technical details with verbal headings & visuals) → Conclusion (~1 min: planned summary).",
        "Strict timing: stay within 7 minutes; finishing under 6 minutes signals insufficient preparation.",
        "5-Stage Preparation Workflow: (1) Core Theme (1 jargon-free sentence), (2) Card Outline (index cards/visual network), (3) Visual Aids (thumbnail sketches), (4) Rehearse x10 (privately & on video), (5) Peer Review (non-specialist colleagues)."
      ],
      comparisonTable: {
        headers: ["Purpose", "Goal", "Lecture Example"],
        rows: [
          ["Informative", "Report & clarify objective findings", "Reporting recycling project success to city council"],
          ["Instructional", "Train & standardize actionable skills", "Training staff to run computer text-editing software"],
          ["Persuasive", "Drive decisions, approval, or resources", "Convincing civic groups to support park land reservations"]
        ]
      },
      examTrap:
        "Never read line-by-line from a full script (causes dull monotone and zero eye contact) and never ad-lib without preparation (causes mental blanks). Use index cards/outlines and rehearse at least 10 times.",
      memoryHook:
        "1-1-4-1 minutes (Context, Intro, Body, Conclusion) + Rehearse 10x."
    },
    {
      id: "trw-r6",
      difficulty: "easy",
      lectureId: "lec-7",
      type: "writing",
      title: "Memo Fundamentals & Summary/Analysis Memo Structure",
      frequency: "Lec 7 (Core Workplace Genre)",
      keyPoints: [
        "A memo (memorandum) is a written form of internal communication used within a company or organization.",
        "Engineers communicate with colleagues/supervisors via three main forms: Letters, Memos, and Emails.",
        "Characteristics: fairly formal, become permanent records, follow company-specific formats, remain essential alongside email.",
        "Two main types: Summary/Analysis Memo (summarizes/analyzes a document and recommends action) and Reading Response (discusses a reading assignment).",
        "Standard 4-line header: To (recipient), From (writer), Re (subject/topic), Date (date written).",
        "Standard 4 body sections: Introduction (why written), Summary (main ideas), Analysis (evaluation & connection to concepts), Recommendation (suggested action)."
      ],
      examTrap:
        "Memos are for INTERNAL communication and become permanent company records — do not treat them as casual chats or external business letters.",
      memoryHook:
        "Header = T-F-R-D (To, From, Re, Date); Body = I-S-A-R (Intro, Summary, Analysis, Recommendation)."
    },

    // ==================== MEDIUM (6 ITEMS) ====================
    {
      id: "trw-r7",
      difficulty: "medium",
      lectureId: "lec-2a",
      type: "comparison",
      title: "Measurement Systems, Unit Notation & Equations (Rules 12–20)",
      frequency: "Lec 2 Part 1 & Question Bank (Ch 2 Q7, Q8, Written Q3)",
      keyPoints: [
        "Rules 12–13: Keep units consistent throughout the document and use the correct units for your chosen measurement system (English, cgs metric, or SI metric).",
        "Rule 14: Write basic units of measure in word form and derived units of measure as symbols.",
        "Rule 15: Indicate multiplication of unit symbols by a raised dot (·) or hyphen — NEVER × or parentheses — and division by a slash (/) or 'per' (e.g., 0.3 J per mol · K, 10 kg per m · s²).",
        "Rule 16: Place equivalent secondary units in parentheses after primary units — e.g., 10 m (32.8 ft), 5.08 cm (2 in.), 10°C (50°F).",
        "Rules 17–18: Use too few rather than too many equations; place each long equation on a separate line; center and number equations — e.g., (1), (2) — so you can cite them in text.",
        "Rules 19–20: Keep =, +, −, ×, and fraction/division lines on the same horizontal level; punctuate introductory text and equation endings naturally as part of the sentence, and define every variable immediately."
      ],
      comparisonTable: {
        headers: ["Characteristic", "English Unit", "cgs Metric Unit", "SI Metric Unit"],
        rows: [
          ["Time", "second", "second", "second"],
          ["Mass", "slug", "gram", "kilogram"],
          ["Force", "pound", "dyne", "newton"],
          ["Length", "foot", "centimeter", "meter"],
          ["Pressure", "pound per square inch", "dyne per square centimeter", "pascal"],
          ["Energy", "foot-pound", "erg", "joule"]
        ]
      },
      examTrap:
        "Do NOT always put a colon before an equation! Rule 20 (Question Bank Ch 2 Q8) states: punctuate words introducing an equation naturally as part of the sentence structure.",
      memoryHook:
        "Basic = Words, Derived = Symbols; Dot (·) multiplies, Slash (/) divides; Secondary lives in (parentheses)."
    },
    {
      id: "trw-r8",
      difficulty: "medium",
      lectureId: "lec-2b",
      type: "comparison",
      title: "Punctuation & Grammar Error Traps (Rules 25–31)",
      frequency: "Lec 2 Part 2 & Question Bank (Ch 2 Q9, Written Q5b, Q7)",
      keyPoints: [
        "Rule 25: Hyphenate two or more words compounded to form an adjective modifier before a noun (e.g., 'a sure-fire tip', 'pilot-plant system').",
        "Rule 26: Hyphenate two adjacent nouns when both are needed to express a single concept (e.g., feed-pipe, air-craft, type-setting, screen-play, data-base, life-form, light-year).",
        "Rule 27 (Serial/Oxford Comma): Place a comma after each term in a series of three or more items except the last (e.g., 'oxygen, silicon, aluminum, and iron').",
        "Rule 28: Omit the period inside parentheses when the parenthetical expression is part of a sentence ('...due Friday (see section 4.2 for details).'); retain the period only if the parenthetical stands alone as a complete sentence.",
        "Rule 29 (Dangling Participle): Ensure an -ing phrase attaches to the actual doer of the action — NOT 'Turning over our papers, the exam began' → 'Turning over our papers, we began the exam.'",
        "Rules 30–31: Fix run-on sentences joining two independent clauses with a period (.) or semicolon (;). Avoid sentence fragments (every sentence needs Subject + Verb), using fragments only sparingly for emphasis."
      ],
      comparisonTable: {
        headers: ["Rule #", "Error Example (Incorrect)", "Corrected Version"],
        rows: [
          ["Rule 27 (Serial Comma)", "oxygen, silicon, aluminum and iron", "oxygen, silicon, aluminum, and iron"],
          ["Rule 28 (Parenthetical)", "...due Friday (see section 4.2 for details.).", "...due Friday (see section 4.2 for details)."],
          ["Rule 29 (Dangling Participle)", "Turning over our papers, the exam began.", "Turning over our papers, we began the exam."],
          ["Rule 30 (Run-On)", "The computer is down, you must fix it.", "The computer is down; you must fix it."],
          ["Rule 31 (Fragment)", "Maxwell's remarkable discovery that the speed of light...", "Maxwell made the remarkable discovery that the speed of light..."]
        ]
      },
      examTrap:
        "For Rule 29, always ask: 'WHO is doing the -ing action?' If the noun right after the comma cannot perform that action (e.g., 'the exam' cannot turn over papers), it is a dangling participle.",
      memoryHook:
        "Who's doing the -ing? (Dangling) | Two complete ideas need '.' or ';' (Run-on) | Serial comma before 'and'."
    },
    {
      id: "trw-r9",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "comparison",
      title: "Proposal Classification, Feasibility Contrast & Packaging Formats",
      frequency: "Lec 3 & Question Bank (Ch 3 Q1–Q4, Q8–Q9, Written Q1–Q3, Q10)",
      keyPoints: [
        "A proposal is an offer or bid to do a project for someone — it sells BOTH the project AND the proposer, asking the audience to approve, fund, or permit.",
        "Urging adoption of an idea is a feasibility report; adding an offer to DO the work turns it into a proposal.",
        "2×2 Classification: Internal (within your org) vs. External (between independent orgs); Solicited (requested via RFP or boss) vs. Unsolicited (unrequested pitch).",
        "Unsolicited proposals almost ALWAYS require a strong Background section to prove the problem exists before pitching the fix.",
        "RFP Process: Need identified → RFP issued → Proposals written → Evaluation → Selection → Contract.",
        "4 Packaging Formats: (1) Short External = Letter proposal, (2) Short Internal = Memo proposal, (3) Long External = Cover letter + separate proposal, (4) Long Internal = Cover memo + separate proposal. Covers repeat the intro because covers get detached or skipped."
      ],
      comparisonTable: {
        headers: ["Dimension", "Feasibility Report", "Proposal"],
        rows: [
          ["Purpose", "Evaluate merits of a project", "Win approval, funding, or permission"],
          ["Writer's Role", "Objective Analyst", "Candidate offering to do the work"],
          ["Ending", "Recommendation (for or against)", "Request to proceed / offer to execute"],
          ["Internal Format", "Internal technical report", "Memo proposal or Cover memo + proposal"],
          ["External Format", "Consulting report", "Letter proposal or Cover letter + proposal"]
        ]
      },
      examTrap:
        "Even in internal proposals, do NOT completely omit Costs or Qualifications — internal projects still consume staff hours/resources and upper managers may not know your background.",
      memoryHook:
        "Memo = Inside; Letter = Outside; Cover repeats Intro because Covers Detach."
    },
    {
      id: "trw-r10",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "theory",
      title: "Technical Specifications: Purpose & 4-Step Development Process",
      frequency: "Lec 4 & Question Bank (Ch 4 Q1–Q3, Q6–Q7)",
      keyPoints: [
        "A specification (spec) is a detailed description of the work to be done — explaining what a product or system is expected to do before development begins.",
        "In computing, a software specification acts as a blueprint documenting customer/end-user needs before coding (e.g., ATM, payroll, satellite control).",
        "Especially essential when a system is large/complex, involves many users and developers, exceeds one person's memory, or has a long lifetime needing future growth.",
        "Value of specs: exposes missing requirements, ambiguities, inconsistencies, and overlooked needs EARLY — preventing expensive debugging and rework later.",
        "Step 1 — Obtain System Requirements: Collect the problem statement and needs from the customer (System Requirements Specification, SRS).",
        "Step 2 — Analyze & Classify Requirements: Extract minimum basic functions (e.g., deposits, withdrawals, transfers), express them as measurable/testable targets (<= 45 s vs. 2-min teller), and resolve scope/network/hardware questions.",
        "Step 3 — Restate Requirements to Customer: Rewrite in your own words and obtain customer confirmation to catch misunderstandings.",
        "Step 4 — Develop Design Specification: Shift from WHAT the system must do to HOW the system will implement those requirements."
      ],
      examTrap:
        "Do NOT jump directly to Step 4 (Design Specification / HOW) before completing Steps 1–3 (Requirements / WHAT + customer confirmation). Step 1 is ALWAYS obtaining system requirements from the customer.",
      memoryHook:
        "O-A-R-D: Obtain (SRS) → Analyze (measurable) → Restate (confirm) → Design (how)."
    },
    {
      id: "trw-r11",
      difficulty: "medium",
      lectureId: "lec-5",
      type: "comparison",
      title: "Technical Reports: 4 Decisions, 7 Types & Topic Pitfalls",
      frequency: "Lec 5 (Report Planning)",
      keyPoints: [
        "Four initial decisions before writing: (1) Topic (narrow as much as possible), (2) Audience (specific person/group + situation), (3) Purpose (what it accomplishes), (4) Type (category of report).",
        "Topic viability test: Is there hard, specific data? At least 1–2 graphics? A realistic need?",
        "Seven types of technical reports: (1) Technical background, (2) Instructions (e.g., GitHub README), (3) Feasibility & recommendation, (4) Primary research (experiments/surveys), (5) Technical specifications, (6) Report-length proposal, (7) Business plan.",
        "Three Topic Pitfalls to avoid: (1) Editorializing (pro/con opinion debates like gun control — cover technical mechanisms instead), (2) Fuzzy topics lacking hard data (dream analysis, UFOs — instead cover dream-lab apparatus), (3) Fear of tough/unfamiliar topics."
      ],
      comparisonTable: {
        headers: ["Report Sub-Type", "Core Question Answered", "Example"],
        rows: [
          ["Feasibility", "Is the project practical and technologically possible?", "Can a college provide email for every student?"],
          ["Recommendation", "Which of two or more alternatives (or none) is best?", "Selecting the best hardware and software for student email"],
          ["Evaluation", "What is the worth or value of something?", "Judging performance/value of an existing platform"]
        ]
      },
      examTrap:
        "Never define your audience as 'anybody who is interested in buying X.' Always name a specific person/organization, position, need, and situation (e.g., Texas Coastal Real Estate Developers Association).",
      memoryHook:
        "4 Decisions = T-A-P-T (Topic, Audience, Purpose, Type); 3 Pitfalls = Editorializing, Fuzzy, Fear."
    },
    {
      id: "trw-r12",
      difficulty: "medium",
      lectureId: "lec-6",
      type: "writing",
      title: "Oral Delivery, Visual Media Selection & Strategic Q&A",
      frequency: "Lec 6 (Delivery & Q&A Execution)",
      keyPoints: [
        "Vocal & physical delivery: speak deliberately slower than normal conversation, project clear volume, avoid distracting gestures, and replace verbal crutches ('uh', 'you know', 'okay') with deliberate silence.",
        "Opening & tools: take deep breaths, state objectives early and restate them in the conclusion, avoid stand-up jokes, and flash laser pointers briefly on targets — never swirl continuously.",
        "Visual media selection: prefer low-complexity, reliable media (digital slides/transparencies, 2-column key term lists, practiced physical demos, handouts for dense tables) and explain every visual.",
        "4-Step Q&A Protocol: (1) Repeat every question so the whole room hears it, (2) Pause reflectively before speaking, (3) Politely restate/clarify vague or rambling questions, (4) Project a composite slide of miniature key figures during Q&A instead of a blank screen."
      ],
      comparisonTable: {
        headers: ["Visual Medium", "Key Strength", "Best Application"],
        rows: [
          ["Digital Slides / Transparencies", "Least complex, most reliable, high contrast", "Diagrams, drawings, statistical tables & graphs"],
          ["Key Term & Concept Lists", "Ideal fallback when diagrams unavailable (2-column)", "Talk outline, core definitions, principal takeaways"],
          ["Physical Demo Objects", "Highly engaging (requires timed practice)", "Hardware, specialized devices, physical prototypes"],
          ["Handouts / Supplements", "Handles dense reference data without cluttering slides", "Dense tables, appendix material, take-home notes"]
        ]
      },
      examTrap:
        "Do NOT leave a blank screen or 'Thank You' slide up during Q&A — keep a composite visual slide showing miniature versions of your key prior figures to prompt informed questions.",
      memoryHook:
        "Q&A = 3 R's + Slide: Repeat, Reflect, Restate (if unclear), + Composite Figure Slide."
    },

    // ==================== HARD (6 ITEMS) ====================
    {
      id: "trw-r13",
      difficulty: "hard",
      lectureId: "lec-1",
      type: "writing",
      title: "Audience Adaptation, Conciseness Engineering & The 'Gist' Test",
      frequency: "Lec 1 & Question Bank (Ch 1 Q3, Q5, Q9)",
      keyPoints: [
        "Always identify readers' roles, education, technical experience, and required task; write primarily for the primary audience while accommodating secondary readers.",
        "The 'Gist' Test: Can a nontechnical reader still grasp the main message? Even if they skip deep formulas, the core takeaway must be unmistakable.",
        "Conciseness rewrite principle: eliminate bloated passive scaffolding ('It is also essential that the interior wall surface of the conduit be maintained in a wet condition') into direct active prose ('The interior wall must be wetted regularly so solids do not stick to it').",
        "Verification discipline for accuracy: double-check calculations and tables, obtain peer technical review from a knowledgeable engineer/scientist, and run editorial review for transposed figures."
      ],
      comparisonTable: {
        headers: ["Dimension", "Mainly Nontechnical Readers", "Mainly Technical Readers"],
        rows: [
          ["Language Level", "Explain unfamiliar concepts in plain language", "Keep discussion technical and concise"],
          ["Definitions", "Use separate sentences/paragraphs for definitions", "Add brief inline definitions where knowledge varies"],
          ["Supporting Detail", "Move lengthy technical explanations to appendixes", "Avoid assuming every expert knows every niche term"]
        ]
      },
      examTrap:
        "Cutting essential specifications, safety limits, or conditions to make a document shorter violates 'Complete' — conciseness never sacrifices completeness or technical accuracy.",
      memoryHook:
        "Gist Test = Nontechnical reader gets the headline; Appendixes catch heavy math for non-specialists."
    },
    {
      id: "trw-r14",
      difficulty: "hard",
      lectureId: "lec-2a",
      type: "writing",
      title: "Multi-Rule Technical Editing & Error Correction Mastery",
      frequency: "Lec 2 Parts 1–2 & Question Bank (Ch 2 Written Q5, Q6, Q7)",
      keyPoints: [
        "Exam error-correction sentences stack 3–5 rules simultaneously — audit every sentence systematically in 6 passes.",
        "Pass 1 (Sentence Openings & Numbers): Never start with a numeral (Rule 11); apply <10 words vs. >=10 numerals + 8 exceptions (Rule 1) and series consistency (Rule 2).",
        "Pass 2 (Decimals & Units): Add leading zero before decimals ('0.5' not '.5', Rule 7), use singular unit for <= 1 ('0.5 volt', Rule 5), plural for > 1 ('2 volts'), hyphenate number-unit modifiers ('12-inch-long ruler', Rule 4), remove hyphen when predicate ('15,000 volts').",
        "Pass 3 (Signs & Units): Replace '#', '\"', \"'\" in running prose with 'pounds', 'No.', 'inch', 'foot' (Rule 35); use raised dot (·) for unit multiplication and slash (/) for division (Rule 15).",
        "Pass 4 (Grammar & Punctuation): Fix dangling participles (Rule 29), split run-ons with '.' or ';' (Rule 30), add serial comma before 'and' (Rule 27), drop period inside inline parentheses (Rule 28).",
        "Pass 5 (Abbreviations & Caps): Spell out on first use (Rule 32), drop abbreviation dots except no./fig. (Rule 33), match case (Rule 34), remove ALL-CAPS emphasis (Rule 37), capitalize trade/org/proper names (Rules 36, 38, 39)."
      ],
      examTrap:
        "In Question Bank Ch 2 Q7 ('The 3 sensors measured .5 volts, 2 sensors measured 1.25 volts and 4 sensors measured 2 volts'), students often fix '.5' to '0.5' and forget TWO other fixes: singular '0.5 volt' (Rule 5) AND the serial comma before 'and' (Rule 27)!",
      memoryHook:
        "6-Pass Edit Scan: Open/Nums → Decimals/Hyphens → Signs → Grammar/Commas → Abbrev → Caps."
    },
    {
      id: "trw-r15",
      difficulty: "hard",
      lectureId: "lec-3",
      type: "writing",
      title: "The 10-Step Persuasive Proposal Arc & Itemized Costing",
      frequency: "Lec 3 & Question Bank (Ch 3 Q5–Q7, Q10, Written Q4–Q9)",
      keyPoints: [
        "The 9 Common Sections map into a 10-Step Persuasive Arc: (1) Introduce, (2) Background, (3) Propose what you will do, (4) Benefits, (5) Describe completed result, (6) Method, (7) Schedule, (8) Qualifications, (9) Costs — ONLY NOW, (10) Conclude on value.",
        "Why this order persuades: First build concern about the problem/opportunity, then excitement about measurable benefits, then confidence in your method, timeline, and mini-resume qualifications — ONLY THEN reveal the price, and close by returning to value.",
        "Introduction (4 brisk elements): announce it is a proposal, cite prior contact/RFP, give one motivating statement, preview contents — NEVER state total cost here.",
        "Background vs. Method: Background = the problem/need (numbers, dates); Method = your technical approach, phases, and plain-language rationale (no technobabble).",
        "Benefits must be concrete/quantified: Weak 'This saves time' → Strong 'This saves six staff hours per hire.'",
        "Costs must be itemized: External lists hourly rates, hours, equipment/printing, and total; Internal still lists staff hours, supplies, printing, and support from colleagues."
      ],
      examTrap:
        "Putting the total cost in the Introduction or right after Background is a classic exam trap — Costs MUST wait until Step 9 (after Schedule and Qualifications) and must be itemized, never a single lump sum.",
      memoryHook:
        "Sell Need → Solution → Proof → Schedule → Credibility → PRICE (Step 9) → Value Close."
    },
    {
      id: "trw-r16",
      difficulty: "hard",
      lectureId: "lec-4",
      type: "writing",
      title: "Writing Clear, Testable, Present-Tense Technical Specifications",
      frequency: "Lec 4 & Question Bank (Ch 4 Q4–Q5, Q8–Q10)",
      keyPoints: [
        "Guideline 1 — Use Clear Technical Language: Use appropriate technical terms when reviewed by technical staff, but avoid legalistic/pompous wording ('shall be displayed via the use of...') and ambiguous punctuation.",
        "Guideline 2 — Be Precise & Concise (Testable): Use the fewest words necessary, prefer 2–3 short sentences over 1 long sentence, avoid repeating ideas, and make every requirement measurable/testable (e.g., 'within 5 seconds', 'no more than 45 seconds').",
        "Guideline 3 — Be Complete, But Don't Overdo It: Cover all important normal operating situations expected by the customer without bloating the spec with every rare edge case.",
        "Guideline 4 — Use the Present Tense: Describe system components and functions in present tense ('The CPU is composed of six assemblies', 'The System Controller performs...') to eliminate ambiguity from switching among should/will/is/must."
      ],
      comparisonTable: {
        headers: ["Guideline", "Weak / Unclear Spec (Avoid)", "Strong / Exam-Grade Spec (Preferred)"],
        rows: [
          ["Clear Technical Language", "All ATM customer interface messages shall be displayed via the use of a 160-byte (4 × 40) gas plasma message-display device.", "Messages to the ATM customer will be displayed on a four-line gas plasma display device."],
          ["Precise & Concise (Short Sentences)", "The updated data will be redisplayed within 5 seconds after the data is entered and validated.", "The updated data will be redisplayed within 5 seconds after the customer has entered the data. The system will validate the data after it is entered."],
          ["Measurable & Testable", "The ATM should be fast, attractive, and provide excellent service.", "The ATM completes a routine transaction in no more than 45 seconds."],
          ["Present Tense", "The System Controller should monitor and will control signals.", "The System Controller monitors and controls the flow of signals."]
        ]
      },
      examTrap:
        "Question Bank Ch 4 Q9 tests tense: PAST tense is FALSE; PRESENT tense is preferred! Also Q10: describing every rare/possible situation is FALSE — focus on normal expected situations.",
      memoryHook:
        "4 Spec Guidelines: Clear (no legalese), Concise & Testable (numbers + short sentences), Complete (not bloated), Present Tense."
    },
    {
      id: "trw-r17",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "writing",
      title: "Technical Report Content, Production Form & Chapter 5.6 Checklist",
      frequency: "Lec 5 (Full Formal Report Standards)",
      keyPoints: [
        "Content requirements (5): Graphics (required — rethink topic if none), deep factual detail matched to audience, varied information sources (books, articles, brochures, experts, first-hand inspection), proper documentation/citations (e.g., number system), and a real/specific audience.",
        "Form requirements (5): Course-standard headings and lists; special format components (covers, binding, title page, table of contents, list of figures, transmittal letter, appendixes); neat bound production; length >= 8 double-spaced pages (intro to conclusion); good-faith factual technical content written clearly for nonspecialists.",
        "Two Abstracts required in specific places: Descriptive Abstract goes on the Title Page; Informative Abstract goes inside the report body.",
        "Introduction requirements: specify audience, overview, and purpose — WITHOUT dumping excessive background.",
        "Chapter 5.6 Audit Checklist (6 checks): Structure (required order), Audience & Purpose, Content & Sources, Format (headings/lists/graphics/captions), Abstracts (descriptive vs. informative), and Introduction."
      ],
      examTrap:
        "Do NOT swap the two abstracts: the DESCRIPTIVE abstract belongs on the title page, while the INFORMATIVE abstract goes inside the report.",
      memoryHook:
        "Title page = Descriptive (short scope); Inside report = Informative (key findings); >= 8 double-spaced pages."
    },
    {
      id: "trw-r18",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "comparison",
      title: "Master Genre Comparison & The Fallingwater Memo Case Study",
      frequency: "Lec 3, 4, 5, 7 (Cross-Lecture Synthesis)",
      keyPoints: [
        "Summary/Analysis Memo demonstrates a new engineer's knowledge of company interests, technical comprehension, and analytical confidence.",
        "Fallingwater Case Study (Lec 7): Robert Silman's September 2000 Scientific American article analyzed structural collapse risk in Frank Lloyd Wright's 1937 Pennsylvania house where the cantilevered section over the stream lacked support.",
        "Engineering Investigation & Fix: Robert Silman Associates used established horizontal cantilever beam formulas, reinforced concrete standards, and computer analysis to uncover original calculation errors, designing a post-tensioning repair (scheduled winter 2001–2002) to reduce beam stress.",
        "Analysis linked to Joel Arthur Barker's 'Defining a Paradigm': (1) Following established paradigms — original engineers failed to apply valid load-distribution rules; (2) Paradigms define rules & boundaries — shared principles let Silman's engineers audit original blueprints; (3) Paradigm shifts — NO new paradigm was needed, only established principles plus modern computer tools.",
        "Lessons for Engineers: study established paradigms, follow accepted principles carefully, use the best tools, and question deviations lacking solid justification."
      ],
      comparisonTable: {
        headers: ["Document Genre", "Audience & Channel", "Primary Objective", "Signature Sections"],
        rows: [
          ["Proposal (Lec 3)", "Internal (memo) or External (letter)", "Win approval, funding, or permission", "10-step arc (Costs at Step 9, Value Close)"],
          ["Technical Spec (Lec 4)", "Developers, managers, customers", "Define testable system requirements before building", "SRS → Measurable Functions → Present-Tense Design Spec"],
          ["Technical Report (Lec 5)", "Specific real/realistic reader", "Inform, instruct, evaluate, or recommend with data", "Transmittal letter, Title (Descriptive Abstract), TOC, Informative Abstract, Intro–Conclusion (>=8 pp.)"],
          ["Summary/Analysis Memo (Lec 7)", "Internal supervisor / colleagues", "Summarize, analyze a document, and recommend action", "To/From/Re/Date + Intro, Summary, Analysis, Recommendation"]
        ]
      },
      examTrap:
        "In the Fallingwater analysis, Silman's engineers did NOT create a paradigm shift! They solved the problem by applying EXISTING engineering paradigms with modern computer technology and post-tensioning.",
      memoryHook:
        "Fallingwater = Cantilever errors → Post-tensioning fix → Barker's 3 concepts (Follow rules, Shared boundaries, NO paradigm shift needed)."
    }
  ],
  walkthroughs: [
    {
      id: "trw-w1",
      kind: "writing",
      difficulty: "easy",
      lectureId: "lec-1",
      source: "Technical_Report_Writing_Lecture_1.pdf",
      title: "Conciseness Rewrite & Visual/Organization Selection Drill",
      statement:
        "Rewrite a wordy technical instruction concisely without losing technical meaning, apply the 'gist' test, and match four technical communication tasks to the ideal visual and organization pattern.",
      prerequisites: [
        "10 Qualities of Effective Technical Writing (Lec 1)",
        "Visuals for Concepts & Data (Lec 1 pp. 13–14)",
        "10 Organization Patterns (Lec 1 pp. 21–22)"
      ],
      steps: [
        {
          label: "Step 1: Diagnose wordiness without cutting technical meaning",
          content:
            "Original: 'It is also essential that the interior wall surface of the conduit be maintained in a wet condition at all times in order to prevent solid materials from adhering to it.' Weaknesses: empty opener ('It is also essential that'), passive bloat ('be maintained in a wet condition'), and wordy purpose clause."
        },
        {
          label: "Step 2: Rewrite concisely (preserve action + purpose)",
          content:
            "Revised: 'The interior wall must be wetted regularly so solids do not stick to it.' Both the required action (wet the interior wall regularly) and technical purpose (prevent solids from sticking) remain 100% intact in half the words."
        },
        {
          label: "Step 3: Apply the 'Gist' Test & consistency check",
          content:
            "Ask: Can a nontechnical manager understand the core requirement? Yes — keep the wall wet so material doesn't stick. Also verify terminology/abbreviation consistency (never mix 'B.O.D.' and 'BOD') and safety numbers (e.g., verify 50 psig, never 500 psig)."
        },
        {
          label: "Step 4: Map tasks to visuals and organization patterns",
          content:
            "(a) Showing how a chemical process works → Flowchart + Sequential order.\n(b) Comparing quarterly power output across 5 turbines → Bar chart + Priority/List order.\n(c) Showing percentage breakdown of energy loss → Pie chart.\n(d) Executive summary needing decision upfront → Inverted pyramid (main message first, decreasing importance)."
        }
      ],
      finalAnswer:
        "Concise rewrite: 'The interior wall must be wetted regularly so solids do not stick to it.' Match visuals strictly to function (Flowchart = process, Bar chart = compare quantities, Pie chart = proportions, Table = lookup, Diagram = fit) and place the most useful conclusion first (Inverted pyramid).",
      commonMistakes: [
        "Deleting the technical reason ('so solids do not stick') in an attempt to be shorter — this violates 'Complete'.",
        "Confusing Diagram (how parts fit together) with Flowchart (how a process works).",
        "Using Chronological order when the reader needs the main conclusion first (Inverted pyramid)."
      ],
      markingTip:
        "When asked to rewrite concisely on an exam, verify that (1) passive filler phrases are removed, (2) exact technical terms/limits stay intact, and (3) both action and reason remain clear."
    },
    {
      id: "trw-w2",
      kind: "writing",
      difficulty: "medium",
      lectureId: "lec-2a",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      title: "Error-Correction Walkthrough: Numbers, Decimals, Hyphens & Units (Rules 1–16)",
      statement:
        "Correct all number, decimal, hyphenation, and unit errors in these exam sentences from the Question Bank and Lecture 2 Part 1:\n(a) '154,612 soldiers will go through the training program in the next 10 years.'\n(b) 'The 3 sensors measured .5 volts, 2 sensors measured 1.25 volts and 4 sensors measured 2 volts.'\n(c) 'The lab needs a 12 inch long ruler and four 4 color photos for a 15000 volt charge.'\n(d) 'Specific heat is 0.3 J (mol.K) and length is 10 m, or 32.8 ft.'",
      prerequisites: [
        "Number Rules 1–11 (Lec 2 Part 1)",
        "Unit Notation Rules 12–16 (Lec 2 Part 1)",
        "Serial Comma Rule 27 (Lec 2 Part 2)"
      ],
      steps: [
        {
          label: "Step 1: Fix sentence-opening numeral (Sentence a — Rule 11)",
          content:
            "Never begin a sentence with numerals (Rule 11). Rephrase the opening with words while keeping the comma in thousands (Rule 3) and numeral '10' (>= 10, Rule 1): 'A total of 154,612 soldiers will go through the training program in the next 10 years.'"
        },
        {
          label: "Step 2: Fix decimal leading zero, <=1 singular unit, and serial comma (Sentence b — Rules 2, 5, 7, 27)",
          content:
            "Keep 3, 2, and 4 as numerals because several numbers appear together (Rule 2). Add a leading zero before '.5' → '0.5' (Rule 7). Make the unit singular for a decimal <= 1 → '0.5 volt' (Rule 5), keep plural for > 1 ('1.25 volts', '2 volts' — note Question Bank key wrote '1.25 volt', though Rule 5 applies to <= 1). Insert the serial comma before 'and' (Rule 27)."
        },
        {
          label: "Step 3: Fix compound unit modifiers, consecutive numbers, and thousands comma (Sentence c — Rules 3, 4, 10)",
          content:
            "Hyphenate compound number+unit modifiers before a noun: '12-inch-long ruler' and '15,000-volt charge' (add thousands comma per Rule 3). For consecutive numbers, spell out the shorter one ('four') and hyphenate the compound modifier: 'four 4-color photos' (Rules 4, 10)."
        },
        {
          label: "Step 4: Fix unit multiplication/division notation and secondary units (Sentence d — Rules 15, 16)",
          content:
            "Replace parentheses/period in '0.3 J (mol.K)' with 'per' (or slash) for division and a raised dot (·) for multiplication: '0.3 J per mol · K' (Rule 15). Place the secondary English unit in parentheses directly after the primary SI unit: '10 m (32.8 ft)' (Rule 16)."
        }
      ],
      finalAnswer:
        "(a) 'A total of 154,612 soldiers will go through the training program in the next 10 years.'\n(b) 'The 3 sensors measured 0.5 volt, 2 sensors measured 1.25 volts, and 4 sensors measured 2 volts.'\n(c) 'The lab needs a 12-inch-long ruler and four 4-color photos for a 15,000-volt charge.'\n(d) 'Specific heat is 0.3 J per mol · K and length is 10 m (32.8 ft).'",
      commonMistakes: [
        "Spelling out 'One hundred fifty-four thousand...' instead of smoothly rephrasing the opening with 'A total of 154,612...'",
        "Forgetting to change '0.5 volts' to singular '0.5 volt' (Rule 5).",
        "Hyphenating when the measurement follows the noun as a predicate ('The charge was 15,000 volts' takes NO hyphen)."
      ],
      markingTip:
        "In exam error-correction items, list EVERY rule number or reason you applied beneath the corrected sentence — graders award partial marks per rule identified."
    },
    {
      id: "trw-w3",
      kind: "writing",
      difficulty: "medium",
      lectureId: "lec-2b",
      source: "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
      title: "Error-Correction Walkthrough: Grammar, Punctuation, Abbreviations & Caps (Rules 25–39)",
      statement:
        "Identify and fix all errors in these technical sentences:\n(a) 'Turning over our papers, the chemistry examination began.'\n(b) 'The computer is down, you must fix it (see section 4.2 for details.).'\n(c) 'Standard containers hold 75# of #5 carbon black and need a 15\" feed pipe.'\n(d) 'The ministry of education uses Software Development Life Cycle (sdlc) on microsoft Word; this is VERY IMPORTANT at 5 p.m.'",
      prerequisites: [
        "Punctuation Rules 25–28 (Lec 2 Part 2)",
        "Grammar Rules 29–31 (Lec 2 Part 2)",
        "Abbreviations & Capitalization Rules 32–39 (Lec 2 Part 2)"
      ],
      steps: [
        {
          label: "Step 1: Eliminate dangling participle (Sentence a — Rule 29)",
          content:
            "Ask: Who turned over the papers? Not 'the chemistry examination'! Fix by supplying the actor as the main subject: 'As we turned over our papers, the chemistry examination began.' (or 'Turning over our papers, we began the chemistry examination.')"
        },
        {
          label: "Step 2: Fix run-on sentence and inline parenthetical period (Sentence b — Rules 28, 30)",
          content:
            "Two independent clauses ('The computer is down' and 'you must fix it') cannot be joined by a comma alone — use a semicolon (;) or period (.). Also remove the period INSIDE the parentheses because the parenthetical is part of the sentence (Rule 28)."
        },
        {
          label: "Step 3: Remove prose signs and hyphenate compound nouns/modifiers (Sentence c — Rules 4, 26, 35)",
          content:
            "Replace '#' and '\"' in prose with words: '75 pounds', 'No. 5' (note single-word abbreviation 'no.' keeps its period per Rule 33 exception), and '15-inch' (hyphenated modifier, Rule 4). Hyphenate 'feed-pipe' so the adjacent nouns clearly form one concept (Rule 26)."
        },
        {
          label: "Step 4: Fix capitalization, abbreviation case, and abbreviation punctuation (Sentence d — Rules 33, 34, 36, 37, 38)",
          content:
            "Capitalize organization name 'Ministry of Education' (Rule 38) and trade name 'Microsoft Word' (Rule 36). Match abbreviation case to the full phrase: '(SDLC)' not '(sdlc)' (Rule 34). Replace 'VERY IMPORTANT' with lowercase (using italics/bold for emphasis, Rule 37). Drop dots in '5 p.m.' → '5 pm' (Rule 33)."
        }
      ],
      finalAnswer:
        "(a) 'As we turned over our papers, the chemistry examination began.'\n(b) 'The computer is down; you must fix it (see section 4.2 for details).'\n(c) 'Standard containers hold 75 pounds of No. 5 carbon black and need a 15-inch feed-pipe.'\n(d) 'The Ministry of Education uses Software Development Life Cycle (SDLC) on Microsoft Word; this is very important at 5 pm.'",
      commonMistakes: [
        "Leaving the period inside '(see section 4.2 for details.).' when the parenthetical is embedded inside a sentence.",
        "Leaving '5 p.m.' with periods — Rule 33 explicitly drops dots to '5 pm', keeping periods only for single-word abbreviations like 'no.' and 'fig.'.",
        "Using ALL CAPS instead of bold/italics for emphasis."
      ],
      markingTip:
        "Memorize the single-word abbreviation exception to Rule 33 ('no.' and 'fig.' keep their period) — it pairs directly with Question Bank Q5(d) ('No. 5 carbon black')."
    },
    {
      id: "trw-w4",
      kind: "template",
      difficulty: "hard",
      lectureId: "lec-3",
      source: "Technical_Report_Writing_Lecture_3_proposals.pdf",
      title: "Drafting a Complete 10-Step Persuasive Proposal",
      statement:
        "Draft a concise, exam-ready external solicited Letter Proposal offering to write a 10-page quick-reference intake guide for Northgate Clinic, following all 10 persuasive steps and the revision checklist.",
      prerequisites: [
        "Proposal Types & 4 Packaging Formats (Lec 3 pp. 4, 16)",
        "9 Common Sections & 10-Step Persuasive Arc (Lec 3 pp. 7–15)",
        "Revision Checklist (Lec 3 p. 19)"
      ],
      steps: [
        {
          label: "Step 1: Select the right packaging format",
          content:
            "External + Short = Business-Letter Proposal (if long, use Cover Letter + separate proposal, repeating the introduction inside the proposal proper because cover letters get detached). For internal proposals, switch to Memo format."
        },
        {
          label: "Step 2: Write a brisk 4-element Introduction (NO total cost)",
          content:
            "Include: (1) announce this is a proposal, (2) cite prior contact/RFP, (3) one motivating statement, (4) overview of contents.\nModel: 'As we discussed on September 12, Northgate Clinic needs a clearer way to train new staff on its intake system. This proposal offers to write a ten-page quick-reference guide and outlines the need, benefits, method, schedule, qualifications, and itemized costs.'"
        },
        {
          label: "Step 3: Build Background, Proposal Statement, and Quantified Benefits",
          content:
            "Background (specific numbers/dates): 'Since January, new receptionists have spent an average of 9 hours learning the 85-page legacy manual, causing scheduling delays.'\nProposal & Quantified Benefit: 'We propose to write a 10-page illustrated quick-reference guide by March 15. This guide saves six staff hours per new hire and cuts intake errors by 40 percent.'"
        },
        {
          label: "Step 4: Specify Description (What) and Method (How)",
          content:
            "Description: Audience (new intake staff), 10 pages, 4 annotated workflow screenshots, laminated spiral binding.\nMethod (plain language, no technobabble): Phase 1 Staff interviews → Phase 2 Topic outline → Phase 3 Draft & graphics → Phase 4 Usability testing with 3 new hires → Phase 5 Final delivery."
        },
        {
          label: "Step 5: Present Schedule, Qualifications (Mini-Resume), and Itemized Costs (Step 9)",
          content:
            "Schedule (realistic ranges + client review): Weeks 1–2 Interviews; Weeks 3–4 Outline & client review; Weeks 5–8 Draft; Weeks 9–10 Testing; Weeks 11–12 Delivery.\nQualifications: 5 years authoring healthcare SOPs, 12 completed clinic manuals, B.Sc. in Technical Communication, 3 client references.\nCosts (Itemized — NEVER a single figure): Research 15 hrs × \\$60 = \\$900; Writing 40 hrs × \\$60 = \\$2,400; Graphics 10 hrs × \\$50 = \\$500; Printing = \\$200; Total = \\$4,000."
        },
        {
          label: "Step 6: Conclude on Value & Run the Revision Checklist",
          content:
            "Conclusion: 'By cutting onboarding time by six hours per hire, this guide pays for itself within one quarter. Please contact me at [email/phone] by October 5 to approve the start date.'\nRevision check: Letter format (external), intro says 'proposal', deliverables concrete, costs at Step 9 and itemized, jargon removed."
        }
      ],
      finalAnswer:
        "A winning proposal follows the 10-step persuasive sequence: Introduction (4 elements, no cost) → Background (facts/numbers) → Proposal Statement → Quantified Benefits → Product Description → Plain-Language Method → Milestone Schedule → Mini-Resume Qualifications → Itemized Costs (Step 9) → Value-Focused Conclusion.",
      commonMistakes: [
        "Stating the \\$4,000 total cost inside the Introduction instead of waiting until Step 9.",
        "Writing vague benefits like 'This will save time and improve quality' instead of quantified gains.",
        "Confusing Background (the problem) with Method (your technical procedure to solve it).",
        "Using Memo format for an external client or Business Letter format for an internal manager."
      ],
      markingTip:
        "If asked to draft an internal proposal, keep the exact same 10-step persuasive flow, change the header to a Memo (To/From/Re/Date), and still list internal costs (staff hours, printing, colleague support)."
    },
    {
      id: "trw-w5",
      kind: "template",
      difficulty: "hard",
      lectureId: "lec-4",
      source: "Technical_Report_Writing_Lecture_4_technical_specifications.pdf",
      title: "Developing & Rewriting an ATM Software Technical Specification",
      statement:
        "Walk through the 4-step specification development process for XYZ Bank's 24-hour ATM software and rewrite three defective requirement statements to satisfy all four specification writing guidelines.",
      prerequisites: [
        "4 Steps to Develop Specifications (Lec 4 pp. 9–13)",
        "4 Guidelines for Writing Specifications (Lec 4 pp. 14–17)"
      ],
      steps: [
        {
          label: "Step 1: Obtain System Requirements (SRS)",
          content:
            "Gather the customer's problem statement: XYZ Bank wants to offer customers core banking services 24 hours a day through an Automated Teller Machine (ATM) and needs software to operate it."
        },
        {
          label: "Step 2: Analyze, Classify & Make Requirements Measurable",
          content:
            "Extract minimum core functions: deposits, withdrawals, transfers, and balance inquiries. Convert vague speed goals into testable metrics: since a human teller takes ~2 minutes per routine transaction, the ATM completes a routine transaction in no more than 45 seconds. Clarify scope questions: ATM-only vs. transaction/comms server, exact definition of 24-hour uptime, network compatibility (Plus, Cirrus, Star), and target ATM hardware."
        },
        {
          label: "Step 3: Restate Requirements to Customer for Confirmation",
          content:
            "Rewrite all analyzed requirements in clear plain language and review them with XYZ Bank managers to expose missing needs, ambiguities, or inconsistencies BEFORE writing any code — avoiding expensive late-stage debugging."
        },
        {
          label: "Step 4: Develop the Design Specification & Apply the 4 Writing Guidelines",
          content:
            "Define HOW software modules implement deposits, withdrawals, transfers, and validation, then rewrite weak requirements:\n1. Clear language (no legalese): 'All ATM customer interface messages shall be displayed via the use of a 160-byte (4 × 40) gas plasma message-display device.' → 'Messages to the ATM customer are displayed on a four-line gas plasma display device.'\n2. Precise & Concise (split long sentences): 'The updated data will be redisplayed within 5 seconds after the data is entered and validated.' → 'The system validates customer data immediately after entry. The display updates within 5 seconds of entry.'\n3. Present Tense & Testable: 'The ATM should be fast and should control signals nicely.' → 'The System Controller monitors and controls signal flow and completes routine transactions within 45 seconds.'"
        }
      ],
      finalAnswer:
        "Always execute Obtain (SRS) → Analyze (core functions + measurable limits) → Restate (customer sign-off) → Design (HOW). Write every requirement using clear non-legalistic language, short testable sentences, normal-case completeness without bloat, and consistent present tense.",
      commonMistakes: [
        "Jumping straight to design/coding before confirming restated requirements with the customer.",
        "Writing untestable subjective adjectives ('fast', 'easy to use', 'attractive', 'satisfactory').",
        "Using past tense or inconsistently mixing 'should', 'will', 'must', and 'may' instead of present tense.",
        "Trying to document every ultra-rare edge case, bloating the spec beyond usability."
      ],
      markingTip:
        "Whenever an exam asks you to fix a specification sentence, check 3 things immediately: (1) convert to present tense, (2) replace vague adjectives with numbers/time limits, and (3) split multi-clause sentences into 2 short sentences."
    },
    {
      id: "trw-w6",
      kind: "template",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      title: "Planning & Auditing a Formal Technical Report (4 Decisions & 5.6 Checklist)",
      statement:
        "Plan a formal technical report from scratch using the 4 initial decisions, fix a vague audience and fuzzy topic, and audit the final assembly using the Chapter 5.6 checklist.",
      prerequisites: [
        "4 Initial Decisions & 7 Report Types (Lec 5 pp. 2–4)",
        "Specific Audience & Topic Pitfalls (Lec 5 pp. 5–6)",
        "Content, Form & Chapter 5.6 Checklist (Lec 5 pp. 7–9)"
      ],
      steps: [
        {
          label: "Step 1: Define the 4 Initial Decisions (T-A-P-T)",
          content:
            "1. Topic: Narrow sharply (avoid fuzzy topics like 'dream analysis' or editorializing debates like 'gun control'; pick hard-data technical topics like 'Campus-Wide Student Email Infrastructure').\n2. Audience: Specific person/group + position + situation (NOT 'anybody interested in email'; YES: 'VP of Information Technology, Horus University, planning next-year campus rollout').\n3. Purpose: Assess technical feasibility and recommend the optimal mail server platform.\n4. Type: Feasibility & Recommendation Report (combines 'Is it practical?' + 'Which alternative is best?')."
        },
        {
          label: "Step 2: Verify Content Requirements",
          content:
            "Confirm 5 mandatory content pillars: (1) At least 1–2 meaningful graphics (architecture diagram, cost comparison bar chart), (2) Deep factual detail matched to the reader, (3) Varied credible sources (articles, vendor specs, IT expert interviews, first-hand testing), (4) Formal documentation/citations (e.g., numbered reference system), (5) Realistic specific audience."
        },
        {
          label: "Step 3: Assemble Special Format & Production Elements in Order",
          content:
            "Standard assembly order: Covers & binding → Letter of Transmittal → Title Page (including the DESCRIPTIVE Abstract) → Table of Contents → List of Figures → INFORMATIVE Abstract (inside the report) → Introduction (audience, overview, purpose — without excessive background) → Body Sections (>= 8 double-spaced pages from Introduction through Conclusion, using required headings/lists) → Conclusion/Recommendations → References → Appendixes."
        },
        {
          label: "Step 4: Run the 6-Point Chapter 5.6 Audit Checklist",
          content:
            "1. Structure: All components in required order?\n2. Audience & Purpose: Real specific reader and purpose stated in Introduction?\n3. Content & Sources: Specific facts, documented sources, purpose achieved?\n4. Format: Headings, lists, graphics, and captions follow standards?\n5. Abstracts: Descriptive abstract on title page AND Informative abstract inside report?\n6. Introduction: States audience, overview, and purpose without too much background?"
        }
      ],
      finalAnswer:
        "A compliant technical report begins with narrowed Topic, Specific Audience, clear Purpose, and Report Type; includes >= 8 double-spaced pages of cited factual data plus graphics; puts the Descriptive Abstract on the title page and Informative Abstract inside the report; and passes all 6 checks of the Chapter 5.6 checklist.",
      commonMistakes: [
        "Writing a vague audience like 'anyone thinking of buying a CD player'.",
        "Choosing an editorial/opinion topic or fuzzy topic that lacks hard data and graphics.",
        "Placing the informative abstract on the title page instead of the descriptive abstract.",
        "Cramming excessive background history into the Introduction."
      ],
      markingTip:
        "Memorize the two-abstract distinction (Title page = Descriptive; Inside report = Informative) and the 8 double-spaced pages minimum — both are classic short-answer and MCQ targets."
    },
    {
      id: "trw-w7",
      kind: "scenario",
      difficulty: "medium",
      lectureId: "lec-6",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      title: "Structuring a 7-Minute Technical Presentation & Strategic Q&A",
      statement:
        "Prepare a 7-minute persuasive technical presentation recommending a campus solar microgrid to a university board of mixed technical and nontechnical decision-makers.",
      prerequisites: [
        "3 Presentation Purposes & Audience Profiling (Lec 6 pp. 2–3)",
        "7-Minute Talk Structure & 5-Stage Prep Workflow (Lec 6 pp. 4–6)",
        "Visual Media & 4-Step Q&A Protocol (Lec 6 pp. 7–9)"
      ],
      steps: [
        {
          label: "Step 1: Profile Audience, Venue & Purpose",
          content:
            "Purpose: Persuasive (drive approval and funding using evidence-based arguments). Audience: Mixed general decision-makers and engineering directors — avoid deep jargon, emphasize cost/reliability metrics. Verify room acoustics, projector compatibility, and strict 7-minute window + Q&A time beforehand."
        },
        {
          label: "Step 2: Execute the 5-Stage Preparation Workflow",
          content:
            "Stage 1 (Core Theme): Pin 1 jargon-free sentence above your desk ('A rooftop solar microgrid cuts campus peak electricity costs by 35% within 4 years').\nStage 2 (Card Outline): Organize key points on index cards (NO verbatim script reading).\nStage 3 (Visual Aids): Sketch thumbnail drafts of 3 low-complexity high-contrast slides (system diagram, payback bar chart, composite Q&A slide) + handouts for dense cost tables.\nStage 4 (Rehearse x10): Rehearse at least 10 times privately and on video, targeting 6:30–7:00 minutes (never under 6 min or over 7 min).\nStage 5 (Peer Review): Present to non-specialist colleagues and refine unclear sections."
        },
        {
          label: "Step 3: Allocate the 7-Minute Talk (1-1-4-1 Rule)",
          content:
            "- Context (~1 min): Introduce yourself, role, and the campus energy cost challenge.\n- Introduction (~1 min): State topic, persuasive purpose, and 3-part overview to hook listeners.\n- Body (~4 min): Present technical architecture, 4-year payback data, and reliability evidence using clear verbal headings; explain every visual; speak slower than conversation; replace 'uh'/'okay' with silent pauses; flash laser pointer briefly (never swirl).\n- Conclusion (~1 min): Deliver a planned summary restating main objectives and requesting board approval — never trail off abruptly."
        },
        {
          label: "Step 4: Execute the 4-Step Strategic Q&A Protocol",
          content:
            "Keep a composite slide showing miniature versions of your key figures displayed during Q&A. For every question: (1) Repeat the question aloud so the entire room hears it, (2) Pause reflectively before answering, (3) Politely restate or clarify if the question is vague/rambling, (4) Point briefly to the relevant miniature figure on the Q&A slide to anchor your answer."
        }
      ],
      finalAnswer:
        "Complete all 5 prep stages (including >=10 video/private rehearsals and non-specialist peer review), follow the 1-1-4-1 minute talk pacing strictly between 6 and 7 minutes with index cards and low-complexity visuals, and manage Q&A using Repeat → Reflect → Restate → Composite Figure Slide.",
      commonMistakes: [
        "Reading head-down from a full written script (kills eye contact and creates monotone) or ad-libbing (causes mental blanks).",
        "Finishing in 4–5 minutes (under 6 minutes indicates insufficient preparation) or exceeding 7 minutes.",
        "Swirling the laser pointer continuously, telling stand-up jokes, or filling pauses with 'uh' and 'you know'.",
        "Displaying a blank screen during Q&A instead of a composite figure slide."
      ],
      markingTip:
        "Remember the exact numbers from Lecture 6: 7-minute limit, <6 minutes = underprepared, 1-1-4-1 minute split, and minimum 10 rehearsals."
    },
    {
      id: "trw-w8",
      kind: "template",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      title: "Drafting a Complete Summary/Analysis Memo (Fallingwater Model)",
      statement:
        "Draft an exam-grade Summary/Analysis Memo to your engineering supervisor reviewing Robert Silman's Scientific American article on saving Frank Lloyd Wright's Fallingwater, explicitly applying Joel Arthur Barker's three paradigm concepts.",
      prerequisites: [
        "Memo Header & 4 Body Sections (Lec 7 pp. 5–6)",
        "Fallingwater Structural Case Details (Lec 7 pp. 7–9)",
        "Joel Arthur Barker's 3 Paradigm Concepts (Lec 7 pp. 10–11)"
      ],
      steps: [
        {
          label: "Step 1: Write the Standard 4-Element Memo Header",
          content:
            "To: [Supervisor's Name], Chief Structural Engineer\nFrom: [Your Name], Junior Structural Engineer\nRe: Summary and Analysis of Robert Silman's Article on Saving Fallingwater\nDate: January 17, 2027"
        },
        {
          label: "Step 2: Write a Concise Introduction",
          content:
            "State clearly why you are writing: acknowledge the supervisor's request to review Robert Silman's September 2000 Scientific American article on saving Fallingwater, confirm you have read it, and preview that a summary, analysis, and recommendation follow."
        },
        {
          label: "Step 3: Write the Summary (Problem → Investigation → Solution)",
          content:
            "- Problem: Fallingwater (designed by Frank Lloyd Wright, built in Pennsylvania in 1937) developed severe structural distress because the cantilevered section projecting over the stream lacked adequate support and risked collapse.\n- Investigation: Robert Silman Associates evaluated the structure using established horizontal cantilever beam formulas, accepted reinforced concrete standards, and computer analysis, discovering calculation errors in the original engineering.\n- Solution: Engineers designed a post-tensioning repair plan (scheduled for winter 2001–2002) to reduce stress on the cantilever beams and restore structural stability."
        },
        {
          label: "Step 4: Write the Analysis (Connect to Barker's 3 Paradigm Concepts)",
          content:
            "1. Following established paradigms: The original engineers ignored valid, established load-distribution rules.\n2. Paradigms define rules and boundaries: Because Silman's engineers shared the same established engineering rules, they could interpret and audit the original 1937 blueprints and calculations accurately.\n3. Paradigm shifts: Solving Fallingwater's failure did NOT require a paradigm shift — Silman's team applied existing engineering principles enhanced by modern computer technology.\nHighlight practical engineering lessons: study established paradigms, work carefully, use modern tools, and question undocumented rule deviations."
        },
        {
          label: "Step 5: Write an Actionable Recommendation",
          content:
            "Recommend that all newly hired engineers in the company read Silman's article for its clear lessons on respecting established engineering principles and systematic problem-solving, and offer to distribute copies upon the supervisor's approval."
        }
      ],
      finalAnswer:
        "A full-marks Summary/Analysis Memo uses the exact 4-line header (To, From, Re, Date) followed by four labeled sections — Introduction (purpose), Summary (problem, investigation, post-tensioning fix), Analysis (Barker's 3 paradigm concepts applied to Fallingwater), and Recommendation (distribute article to new engineers).",
      commonMistakes: [
        "Using a business-letter salutation ('Dear Sir') and closing ('Sincerely') instead of the standard To/From/Re/Date memo header.",
        "Merging personal opinions into the Summary section instead of separating objective Summary from evaluative Analysis.",
        "Claiming Silman's engineers invented a 'paradigm shift' — Lecture 7 explicitly states they did NOT need a new paradigm."
      ],
      markingTip:
        "Even if the exam gives a DIFFERENT article or engineering scenario for memo drafting, keep the exact 8-part skeleton (To, From, Re, Date + Introduction, Summary, Analysis, Recommendation) and end with a concrete action offer."
    },
    {
      id: "trw-w9",
      kind: "writing",
      difficulty: "medium",
      lectureId: "lec-2a",
      source: "Technical_Report_Writing_Lecture_2_numbers_and_units.pdf",
      title: "Formatting, Numbering & Punctuating Technical Equations (Rules 17–22)",
      statement:
        "Format two concrete-testing equations (Absorption % and Moisture Content) inside technical prose following Rules 17–22: introduce them properly, center and number them, align operators, punctuate naturally, and define every symbol in place.",
      prerequisites: [
        "Equation Rules 17–20 (Lec 2 Part 1 pp. 16–17)",
        "Symbol Rules 21–24 (Lec 2 Part 2 pp. 3–5)"
      ],
      steps: [
        {
          label: "Step 1: Decide whether equations are necessary & introduce with natural punctuation",
          content:
            "Apply Rule 17 (use too few rather than too many equations) and Rule 20 (punctuate introductory words naturally — do NOT force a colon if the sentence ends cleanly with a period):\n'The moisture content and absorption are important properties to evaluate before a concrete mix design. They can be determined through Equations 1 and 2.'"
        },
        {
          label: "Step 2: Display each equation on its own centered, numbered line (Rule 18)",
          content:
            "Place each long equation on a separate centered line with right-aligned equation numbers so text can cite them cleanly:\n    A = ((W_SSD - W_OD) / W_OD) × 100      (1)\n    MC = ((W_AGG - W_OD) / W_OD) × 100     (2)"
        },
        {
          label: "Step 3: Check operator alignment and sentence-end punctuation (Rules 19–20)",
          content:
            "Verify that all = signs, fraction bars, subtraction signs, and multiplication signs sit on the same horizontal baseline (Rule 19). If an equation completes a sentence grammatically (e.g., 'Temperature converts as °F = 1.8(°C) + 32, where...'), punctuate immediately after it as part of the sentence (Rule 20)."
        },
        {
          label: "Step 4: Define every symbol immediately in the text (Rules 22–24)",
          content:
            "Never force readers to flip to an appendix or glossary (Rule 22). Avoid duplicate symbol meanings (Rule 23) and fit symbols grammatically (Rule 24):\n'where W_AGG is the weight of the aggregate in the natural condition, W_OD is the oven-dry weight, and W_SSD is the saturated surface-dry weight.'"
        }
      ],
      finalAnswer:
        "Introduce equations with naturally punctuated prose citing their numbers, center and number each long equation on its own line with aligned operators (=, /, ×, +, −), and define every variable immediately after the equation without duplicating symbol meanings.",
      commonMistakes: [
        "Always placing a colon before an equation even when the preceding text is a complete sentence ending in a period.",
        "Leaving variables undefined or referring readers to a back-of-report glossary (violates Rule 22).",
        "Cramming long equations inline inside a paragraph instead of centering them on separate lines."
      ],
      markingTip:
        "Remember the four callouts on Lecture 2 Part 1 Slide 17: Goal → Cite ('Equations 1 and 2') → Equation with number → Define variables."
    }
  ],
  mcqs: [
    // ==================== CHAPTER 1 QUESTION BANK (10 PAST) ====================
    {
      id: "trw-q1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What is the central purpose of technical writing?",
      options: [
        "To entertain the reader",
        "To communicate technical information accurately",
        "To persuade people to buy a product",
        "To emphasize style and expression"
      ],
      answerIndex: 1,
      explanation:
        "Technical writing focuses on specialized subjects in science and technology, and its central purpose is to communicate technical information accurately and objectively (Lecture 1, p. 3–4)."
    },
    {
      id: "trw-q2",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which of the following is NOT one of the ten qualities of good technical writing?",
      options: ["Concise", "Targeted", "Persuasive", "Consistent"],
      answerIndex: 2,
      explanation:
        "The 10 qualities are: technically accurate, useful, concise, complete, clear, consistent, correct in language, targeted, well organized, and interesting. 'Persuasive' is NOT on the list (Lecture 1, p. 5)."
    },
    {
      id: "trw-q3",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "A manual states the maximum pump pressure as 500 psig, but the actual limit is 50 psig. Which quality is violated, and why does it matter?",
      options: [
        "Concise – the manual is too long",
        "Technically accurate – an operator could exceed the safe limit and cause damage or injury",
        "Interesting – the reader loses attention",
        "Consistent – units are mixed"
      ],
      answerIndex: 1,
      explanation:
        "Printing 500 psig instead of 50 psig violates technical accuracy (10x the actual safe limit), risking equipment damage or operator injury (Lecture 1, p. 7)."
    },
    {
      id: "trw-q4",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which practice best makes a document 'useful'?",
      options: [
        "Starting with long background history",
        "Placing the most useful information near the beginning",
        "Using as much jargon as possible",
        "Hiding conclusions at the end"
      ],
      answerIndex: 1,
      explanation:
        "A useful document identifies the reader's decision or task, places the most useful information near the beginning, and removes unhelpful background (Lecture 1, p. 8)."
    },
    {
      id: "trw-q5",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "According to Chapter 1, conciseness means:",
      options: [
        "Using the fewest words possible, even if details are lost",
        "The whole story in the fewest necessary words",
        "Removing all technical terms",
        "Writing only one paragraph per section"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 1 (p. 11) defines conciseness as 'the whole story in the fewest necessary words' — removing bloat while preserving complete technical meaning."
    },
    {
      id: "trw-q6",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which visual is best for showing how a process works?",
      options: ["Map", "Pie chart", "Flowchart", "Photograph"],
      answerIndex: 2,
      explanation:
        "A flowchart shows how a process works, whereas a map shows location, a photograph shows appearance, and a pie chart shows proportions (Lecture 1, pp. 13–14)."
    },
    {
      id: "trw-q7",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which visual is most suitable for comparing quantities among several items?",
      options: ["Bar chart", "Table of contents", "Map", "Structured diagram"],
      answerIndex: 0,
      explanation:
        "A bar chart communicates comparisons among quantities; a structured diagram shows system components and their relationships (Lecture 1, pp. 13–14)."
    },
    {
      id: "trw-q8",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Switching between 'B.O.D.' and 'BOD' within the same report violates which quality?",
      options: ["Complete", "Useful", "Consistent", "Interesting"],
      answerIndex: 2,
      explanation:
        "Consistency requires standardizing abbreviations, units, numerals, capitalization, and punctuation throughout the document — e.g., never mixing 'B.O.D.' and 'BOD' (Lecture 1, p. 15)."
    },
    {
      id: "trw-q9",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "The 'gist' test asks:",
      options: [
        "Can an expert find every technical detail?",
        "Can a nontechnical reader understand the main message?",
        "Is the document shorter than 10 pages?",
        "Does the document contain visuals?"
      ],
      answerIndex: 1,
      explanation:
        "The 'gist' test checks whether a nontechnical reader can still grasp the main message even if they do not understand every technical detail (Lecture 1, p. 19)."
    },
    {
      id: "trw-q10",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Which organization pattern puts the main message first, followed by details of decreasing importance?",
      options: ["Chronological order", "Inductive order", "Inverted pyramid", "Alphabetical order"],
      answerIndex: 2,
      explanation:
        "The inverted pyramid presents the main message first, followed by supporting details in decreasing order of importance (Lecture 1, p. 22)."
    },

    // ==================== CHAPTER 2 QUESTION BANK (9 PAST) ====================
    {
      id: "trw-q11",
      lectureId: "lec-2a",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What is the general rule for writing numbers below 10 in technical prose?",
      options: [
        "Always write them as numerals (e.g., 5, 9)",
        "Write them out in word form (e.g., five, nine)",
        "Express them using scientific notation",
        "Use Roman numerals"
      ],
      answerIndex: 1,
      explanation:
        "Rule 1 states: spell out single-digit whole numbers (< 10: zero through nine) in word form and use numerals for numbers >= 10 (Lecture 2 Part 1, p. 3)."
    },
    {
      id: "trw-q12",
      lectureId: "lec-2a",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which of the following is an exception where a number below 10 SHOULD be written as a numeral?",
      options: ["Nine tractors", "Zero quality defects", "4 percent", "Five command centers"],
      answerIndex: 2,
      explanation:
        "Percentages ('4 percent') are one of the 8 Rule 1 exceptions (units of measure, age, time, dates, page numbers, percentages, money, proportions) always written as numerals."
    },
    {
      id: "trw-q13",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "When two or more numbers appear in the same section of writing, how should they be formatted?",
      options: [
        "Write them all as numerals",
        "Spell out all numbers regardless of value",
        "Alternate between numerals and spelled-out words",
        "Express all numbers as fractions"
      ],
      answerIndex: 0,
      explanation:
        "Rule 2 states: when two or more numbers are presented in the same section (e.g., 15 pumps, 5 fans, 3 heat exchangers), write them all as numerals for consistency."
    },
    {
      id: "trw-q14",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Which phrase correctly applies the rule for hyphenating a number and unit of measure modifying a noun?",
      options: [
        "A 12 inch long ruler",
        "A 12-inch-long ruler",
        "A 12-inch long ruler",
        "A 12 inches long ruler"
      ],
      answerIndex: 1,
      explanation:
        "Rule 4 requires hyphenating a number and unit of measure when they form a compound modifier preceding a noun: 'a 12-inch-long ruler' (Question Bank Ch 2 Q4)."
    },
    {
      id: "trw-q15",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What is the correct usage for fractions and decimals of one or less when used as adjectives?",
      options: ["0.8 tons", "0.8 ton", "0.8 of tons", "0.8-tons"],
      answerIndex: 1,
      explanation:
        "Rule 5 states: use the singular unit when fractions and decimals of one or less are used as adjectives — e.g., '0.8 ton', '0.5 cup', '0.25 inch'."
    },
    {
      id: "trw-q16",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "How should consecutive numbers in a phrase (e.g., 'four 4-color photos') be written to prevent reader confusion?",
      options: [
        "Separate the two numbers with a slash",
        "Spell out one of the numbers, usually the shorter one",
        "Write both numbers as words",
        "Enclose the second number in parentheses"
      ],
      answerIndex: 1,
      explanation:
        "Rule 10 states: spell out one of two numbers — usually the shorter one — that appear consecutively in a phrase (e.g., 'four 4-color photos')."
    },
    {
      id: "trw-q17",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "How should basic units of measure and derived units of measure be written in technical documents?",
      options: [
        "Basic units as symbols; derived units as words",
        "Basic units in word form; derived units as symbols",
        "Both basic and derived units always as words",
        "Both basic and derived units always as abbreviations"
      ],
      answerIndex: 1,
      explanation:
        "Rule 14 states: write basic units of measure in word form and derived units of measure as symbols (Lecture 2 Part 1, p. 12)."
    },
    {
      id: "trw-q18",
      lectureId: "lec-2a",
      difficulty: "hard",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "How should words introducing an equation in a sentence be punctuated?",
      options: [
        "Always end with a colon",
        "Always end with a dash",
        "Punctuate naturally as part of the sentence structure",
        "Omit all punctuation before and after the equation"
      ],
      answerIndex: 2,
      explanation:
        "Rule 20 states: punctuate words used to introduce equations just as you would words forming part of any sentence — do NOT automatically force a colon."
    },
    {
      id: "trw-q19",
      lectureId: "lec-2b",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What defines a 'dangling participle' in technical writing?",
      options: [
        "A verb ending in -ing attached to the wrong subject in a sentence",
        "A sentence lacking a subject or a verb",
        "Two independent clauses joined without punctuation or a conjunction",
        "Capitalizing words unnecessarily for emphasis"
      ],
      answerIndex: 0,
      explanation:
        "Rule 29 defines a dangling participle as a present participle (-ing verb phrase) attached to the wrong subject (e.g., 'Turning over our papers, the exam began')."
    },

    // ==================== CHAPTER 3 QUESTION BANK (10 PAST) ====================
    {
      id: "trw-q20",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What makes a document a proposal, rather than a feasibility report?",
      options: [
        "It includes technical background",
        "It asks the audience to approve, fund, or permit the project",
        "It includes survey results",
        "It recommends for or against a project"
      ],
      answerIndex: 1,
      explanation:
        "A feasibility report evaluates and recommends; a proposal offers to do the work and asks the audience to approve, fund, or permit the project (Lecture 3, p. 3)."
    },
    {
      id: "trw-q21",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "A public announcement requesting proposals for a specific project is called a:",
      options: [
        "Cover letter",
        "Prospectus",
        "Request for Proposals (RFP)",
        "Feasibility study"
      ],
      answerIndex: 2,
      explanation:
        "External solicited proposals respond to a client's Request for Proposals (RFP), which lists requirements and scoring criteria (Lecture 3, pp. 4–5)."
    },
    {
      id: "trw-q22",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "A proposal written from one independent organization to another is:",
      options: ["Internal", "External", "Unsolicited", "Academic"],
      answerIndex: 1,
      explanation:
        "External proposals go from one independent organization or consultant to another; internal proposals stay within your own organization (Lecture 3, p. 4)."
    },
    {
      id: "trw-q23",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "For an unsolicited proposal, which section is almost a requirement?",
      options: ["Background on the problem", "Cover memo", "Hourly rates", "Appendix"],
      answerIndex: 0,
      explanation:
        "Because the reader did not ask for an unsolicited proposal, the Background section is almost required to prove that a real problem or opportunity exists (Lecture 3, pp. 4, 9)."
    },
    {
      id: "trw-q24",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which of these is NOT an element a proposal introduction should do?",
      options: [
        "Indicate that the document is a proposal",
        "Give an overview of the proposal's contents",
        "State the final total cost",
        "Provide a brief motivating statement"
      ],
      answerIndex: 2,
      explanation:
        "The introduction announces the proposal, cites prior contact/RFP, gives a motivating statement, and previews contents — costs must wait until Step 9 (Lecture 3, pp. 8, 15)."
    },
    {
      id: "trw-q25",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "The Qualifications section of a proposal is best described as:",
      options: [
        "A budget summary",
        "A mini-resume inside the proposal",
        "A project schedule",
        "A list of risks"
      ],
      answerIndex: 1,
      explanation:
        "The Qualifications section acts as a mini-resume showcasing relevant experience, similar projects, training/education, and references (Lecture 3, p. 13)."
    },
    {
      id: "trw-q26",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "In the recommended organization of a proposal, when should costs be presented?",
      options: [
        "First, to get attention",
        "Right after the introduction",
        "After the schedule and qualifications",
        "Never in the body"
      ],
      answerIndex: 2,
      explanation:
        "In the 10-step persuasive arc, Costs appear at Step 9 — ONLY AFTER Schedule (Step 7) and Qualifications (Step 8) — right before closing on value (Lecture 3, p. 15)."
    },
    {
      id: "trw-q27",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which format should be used for an internal proposal?",
      options: ["Business letter", "Memorandum", "Press release", "Brochure"],
      answerIndex: 1,
      explanation:
        "Internal proposals use Memorandum format (memo proposal or cover memo + separate proposal); external proposals use business-letter format (Lecture 3, p. 16)."
    },
    {
      id: "trw-q28",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Why does the proposal proper repeat content from the cover letter?",
      options: [
        "To lengthen the document",
        "Because the letter may be detached or ignored",
        "Because the RFP requires it",
        "To avoid writing a schedule"
      ],
      answerIndex: 1,
      explanation:
        "Cover letters often get separated/detached from the proposal or skipped by recipients, so the proposal's own introduction must stand complete (Lecture 3, p. 16)."
    },
    {
      id: "trw-q29",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which is advice from the proposal revision checklist?",
      options: [
        "Use technical jargon to impress readers",
        "Give only one final cost figure",
        "Break costs into specifics such as hourly rates",
        "Address the proposal to your instructor"
      ],
      answerIndex: 2,
      explanation:
        "The revision checklist requires itemized costs (hours, hourly rates, supplies, printing), removing jargon, and addressing the real/intended client (Lecture 3, pp. 13, 19)."
    },

    // ==================== CHAPTER 4 QUESTION BANK (5 MCQ + 5 T/F PAST) ====================
    {
      id: "trw-q30",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What does a technical specification describe?",
      options: [
        "The costs associated with a project",
        "What a product or system is expected to do",
        "The roles of team members in a project",
        "The results of a completed project"
      ],
      answerIndex: 1,
      explanation:
        "A specification is a detailed description of the work to be done, explaining what a product or system is expected to do (Lecture 4, p. 2)."
    },
    {
      id: "trw-q31",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "When is a specification especially important?",
      options: [
        "When a system is small and simple",
        "When a system has few users and functions",
        "When a system has already been completed",
        "When a system is complex or may require future modifications"
      ],
      answerIndex: 3,
      explanation:
        "Specifications are especially vital when a system is large/complicated, involves many users and developers, exceeds one person's memory, or has a long lifetime needing future expansion (Lecture 4, p. 6)."
    },
    {
      id: "trw-q32",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "What is the first step in developing a technical specification?",
      options: [
        "Develop the design specification",
        "Test the final product",
        "Obtain the system requirements from the customer",
        "Begin writing the software code"
      ],
      answerIndex: 2,
      explanation:
        "Step 1 is obtaining the problem statement and system requirements (SRS) from the customer before analyzing, restating, or designing (Lecture 4, p. 9)."
    },
    {
      id: "trw-q33",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which of the following is a measurable system requirement?",
      options: [
        "The ATM should be simple and easy to use.",
        "The ATM should have an attractive and good design.",
        "The ATM should provide excellent quality of service.",
        "The ATM should complete a routine transaction in no more than 45 seconds."
      ],
      answerIndex: 3,
      explanation:
        "Requirements must be expressed as measurable results so they can be tested after implementation — 'no more than 45 seconds' is objective and testable (Lecture 4, p. 10)."
    },
    {
      id: "trw-q34",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question: "Which statement best follows the guidelines for writing technical specifications?",
      options: [
        "The system may process the data fairly quickly.",
        "The system processes the data within 5 seconds.",
        "The system should process the data in a good and satisfactory manner.",
        "The system processes data in the fastest possible way."
      ],
      answerIndex: 1,
      explanation:
        "'The system processes the data within 5 seconds' is clear, concise, measurable/testable, and written in the preferred present tense (Lecture 4, pp. 15–17)."
    },
    {
      id: "trw-q35",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Evaluate this Question Bank statement: 'A software specification documents the needs and requirements of the customer or end user before the system is developed.'",
      options: [
        "True — it acts as a blueprint documenting customer needs prior to development",
        "False — specifications are written only after software coding is complete",
        "False — software specifications document only developer salaries and schedules",
        "False — specifications are needed only for hardware, not software"
      ],
      answerIndex: 0,
      explanation:
        "Question Bank Ch 4 Q6 = TRUE. The main purpose of a software specification is to document customer/end-user requirements before development begins (Lecture 4, p. 5)."
    },
    {
      id: "trw-q36",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Evaluate this Question Bank statement: 'Identifying missing or unclear requirements early can help reduce development costs by preventing expensive debugging and modifications later.'",
      options: [
        "True — catching ambiguities early prevents costly late-stage rework",
        "False — early requirement review always increases total development cost",
        "False — unclear requirements should be resolved only during final deployment",
        "False — debugging costs are unrelated to specification quality"
      ],
      answerIndex: 0,
      explanation:
        "Question Bank Ch 4 Q7 = TRUE. Early requirement clarification prevents misunderstandings that lead to expensive debugging and modifications later (Lecture 4, p. 8)."
    },
    {
      id: "trw-q37",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Evaluate this Question Bank statement: '\"All ATM customer interface messages shall be displayed via the use of a 160-byte (4 × 40) gas plasma message-display device\" follows the guidelines for clear and concise specifications.'",
      options: [
        "True — legalistic 'shall be displayed via the use of' is ideal for specs",
        "False — it uses unnecessarily formal, wordy, legalistic phrasing instead of clear plain technical wording",
        "True — specifications must always include raw byte counts for displays",
        "False — because specifications cannot mention display hardware"
      ],
      answerIndex: 1,
      explanation:
        "Question Bank Ch 4 Q8 = FALSE. Lecture 4 (p. 14) gives this exact sentence as the UNCLEAR example; the better version is 'Messages to the ATM customer will be displayed on a four-line gas plasma display device.'"
    },
    {
      id: "trw-q38",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Evaluate this Question Bank statement: 'When describing system components and their functions, the past tense is preferred because it makes descriptions more direct and avoids confusion.'",
      options: [
        "True — past tense clarifies completed engineering design",
        "False — the present tense is preferred to stay direct and avoid mixing should/will/is/must",
        "False — the future tense ('will') must be used in every sentence",
        "True — past tense eliminates all ambiguity in specifications"
      ],
      answerIndex: 1,
      explanation:
        "Question Bank Ch 4 Q9 = FALSE. Lecture 4 (p. 17) specifies that the PRESENT tense is preferred (e.g., 'The CPU is composed of six assemblies', 'The System Controller performs...')."
    },
    {
      id: "trw-q39",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      question:
        "Evaluate this Question Bank statement: 'A good specification should describe every possible situation, including rare and unnecessary details.'",
      options: [
        "True — omitting any rare case makes a specification invalid",
        "False — a specification should be complete without overdoing it, focusing initially on normal expected situations",
        "True — longer specifications are always easier for developers to read",
        "False — specifications should omit all details about normal operation"
      ],
      answerIndex: 1,
      explanation:
        "Question Bank Ch 4 Q10 = FALSE. Guideline 3 ('Be Complete — But Don't Overdo It', Lecture 4 p. 16) instructs focusing on normal expected situations without overwhelming the reader with unnecessary details."
    },

    // ==================== PREDICTED MCQS (LEC 2a, 2b, 5, 6, 7 — 14 ITEMS) ====================
    {
      id: "trw-q40",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_2_numbers_and_units.pdf",
      question:
        "According to Table 2-1 (Measurement Standardization), which set correctly lists the SI metric units for mass, force, pressure, and energy?",
      options: [
        "gram, dyne, dyne/cm², erg",
        "slug, pound, psi, foot-pound",
        "kilogram, newton, pascal, joule",
        "kilogram, pound, pascal, erg"
      ],
      answerIndex: 2,
      explanation:
        "In Table 2-1 (Lecture 2 Part 1, p. 11), SI metric uses kilogram (mass), newton (force), meter (length), pascal (pressure), and joule (energy). cgs uses gram/dyne/erg; English uses slug/pound/foot-pound."
    },
    {
      id: "trw-q41",
      lectureId: "lec-2a",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_2_numbers_and_units.pdf",
      question: "Which unit expression correctly follows Rules 15 and 16 for notation and secondary units?",
      options: [
        "0.3 J (mol.K) at 10 m, 32.8 ft",
        "0.3 J per mol · K at 10 m (32.8 ft)",
        "0.3 J × mol × K at 10 m / 32.8 ft",
        "10 kg/(m.s²) at 5.08 cm - 2 in."
      ],
      answerIndex: 1,
      explanation:
        "Rule 15 uses a raised dot (·) for unit multiplication (not parentheses or ×) and slash/'per' for division. Rule 16 puts secondary units in parentheses after primary units: '10 m (32.8 ft)' (Lecture 2 Part 1, pp. 13–14)."
    },
    {
      id: "trw-q42",
      lectureId: "lec-2b",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
      question: "Which sentence correctly applies Rule 28 for punctuating a parenthetical expression?",
      options: [
        "The report is due Friday (see section 4.2 for details.).",
        "The report is due Friday (see section 4.2 for details).",
        "The report is due Friday. (see section 4.2 for details)",
        "The report is due Friday (see section 4.2 for details)"
      ],
      answerIndex: 1,
      explanation:
        "Rule 28: Omit the period inside parentheses when the parenthetical expression is part of a sentence; retain the period inside only when the entire parenthetical stands alone as a complete sentence (Lecture 2 Part 2, p. 10)."
    },
    {
      id: "trw-q43",
      lectureId: "lec-2b",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
      question:
        "Which option correctly applies Rules 33, 34, and 37 for abbreviations and capitalization?",
      options: [
        "Submit the Software Development Life Cycle (sdlc) report by 5 p.m.; it is VERY IMPORTANT.",
        "Submit the Software Development Life Cycle (SDLC) report by 5 pm; see fig. 2 for details.",
        "Submit the Software Development Life Cycle (SDLC) report by 5 p.m.; see fig 2 for details.",
        "Submit the software development life cycle (SDLC) report by 5 pm; it is VERY IMPORTANT."
      ],
      answerIndex: 1,
      explanation:
        "Rule 34 matches abbreviation case to the full phrase (SDLC); Rule 33 omits dots in '5 pm' EXCEPT single-word abbreviations like 'fig.' and 'no.'; Rule 37 forbids ALL CAPS for emphasis (Lecture 2 Part 2, pp. 15–18)."
    },
    {
      id: "trw-q44",
      lectureId: "lec-2b",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_2_part_2_symbols_punctuation_and_abbreviations.pdf",
      question: "When is it acceptable under Rule 35 to use signs such as \" (inch) or ' (foot) in a technical document?",
      options: [
        "Anywhere in running prose to save space",
        "Only inside tables when needed",
        "Only inside the title page and headings",
        "Whenever the number is below 10"
      ],
      answerIndex: 1,
      explanation:
        "Rule 35 prohibits signs like \", ', #, and @ in ordinary prose because they cause confusion; their only permitted exception is inside tables when needed (Lecture 2 Part 2, p. 17)."
    },
    {
      id: "trw-q45",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      question: "What are the four initial decisions a writer must define before starting a technical report?",
      options: [
        "Cost, schedule, qualifications, and method",
        "Topic, audience, purpose, and type",
        "Title, abstract, appendix, and bibliography",
        "Font, binding, page count, and margins"
      ],
      answerIndex: 1,
      explanation:
        "Chapter 5 (p. 2) opens with Four Decisions to Define: (1) Topic, (2) Audience, (3) Purpose, and (4) Type."
    },
    {
      id: "trw-q46",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      question:
        "Which report sub-type specifically compares two or more alternatives and advises selecting one (or none)?",
      options: ["Feasibility report", "Recommendation report", "Evaluation report", "Technical background report"],
      answerIndex: 1,
      explanation:
        "Feasibility asks if a project is practical/possible; Recommendation compares two or more alternatives and picks one (or none); Evaluation judges something's worth/value (Lecture 5, p. 4)."
    },
    {
      id: "trw-q47",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      question:
        "According to the Chapter 5.6 report checklist and form rules, where do the two required abstracts belong, and what is the minimum report length?",
      options: [
        "Informative abstract on the title page; descriptive abstract in the appendix; minimum 4 pages",
        "Descriptive abstract on the title page; informative abstract inside the report; minimum 8 double-spaced pages",
        "Only a descriptive abstract is required; minimum 12 single-spaced pages",
        "Both abstracts appear on the back cover; no minimum page length"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 5 (pp. 8–9) specifies: Descriptive abstract on the title page, Informative abstract in the report, and at least 8 double-spaced pages from introduction to conclusion."
    },
    {
      id: "trw-q48",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      question: "In the 7-minute oral presentation structure, what is the recommended time allocation across sections?",
      options: [
        "Context 2 min, Intro 2 min, Body 2 min, Conclusion 1 min",
        "Context ~1 min, Intro ~1 min, Body ~4 min, Conclusion ~1 min",
        "Context 0 min, Intro 1 min, Body 5.5 min, Conclusion 0.5 min",
        "Intro 3 min, Body 3 min, Conclusion 1 min"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 (p. 4) specifies the 1-1-4-1 minute breakdown: Context (~1 min), Introduction (~1 min), Body of Report (~4 min), Conclusion (~1 min); under 6 minutes signals insufficient preparation."
    },
    {
      id: "trw-q49",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      question: "How should a speaker handle verbal crutches ('uh', 'you know', 'okay') and how many times should they rehearse?",
      options: [
        "Speak faster to hide crutches; rehearse 2–3 times",
        "Replace crutches with deliberate silence; rehearse at least 10 times privately and on video",
        "Read verbatim from a script to avoid crutches; rehearse once",
        "Add stand-up jokes between slides; rehearse 5 times"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 (pp. 4, 6, 10) instructs replacing verbal crutches with deliberate silence, avoiding script reading/jokes, and rehearsing at least 10 times privately and on video."
    },
    {
      id: "trw-q50",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      question: "What should be projected on the screen during the Q&A session of a technical presentation?",
      options: [
        "A completely blank dark screen to remove distractions",
        "A composite slide displaying miniature images of your key prior figures",
        "The full text of your speaker script",
        "A humorous meme to relax the room"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 (pp. 8–9) recommends projecting a composite slide of miniature key prior figures during Q&A to prompt discussion and visually anchor answers."
    },
    {
      id: "trw-q51",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      question: "What are the three main purposes of a Summary/Analysis Memo written for a supervisor?",
      options: [
        "Entertain, persuade, and sell",
        "Summary, Analysis, and Recommendation",
        "Costing, Scheduling, and Contracting",
        "Definition, Illustration, and Bibliography"
      ],
      answerIndex: 1,
      explanation:
        "A Summary/Analysis Memo serves three core purposes: Summary (main ideas), Analysis (evaluation/discussion), and Recommendation (suggested action) (Lecture 7, p. 4)."
    },
    {
      id: "trw-q52",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      question: "Which four standard elements form the header of a workplace memorandum?",
      options: [
        "Dear, Body, Sincerely, Signature",
        "To, From, Re, Date",
        "Title, Abstract, Author, Keywords",
        "Client, Budget, Deadline, Contract"
      ],
      answerIndex: 1,
      explanation:
        "A standard workplace memo header consists of To (recipient), From (writer), Re (subject/topic), and Date (Lecture 7, pp. 5–6)."
    },
    {
      id: "trw-q53",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      question:
        "In the Fallingwater Summary/Analysis Memo (Lecture 7), how did Robert Silman Associates' repair relate to Joel Arthur Barker's concept of 'paradigm shifts'?",
      options: [
        "They had to invent a completely new structural paradigm to replace cantilever beam theory",
        "They did NOT need a paradigm shift; they applied established engineering principles and modern computer technology to design a post-tensioning repair",
        "They proved reinforced concrete standards were completely obsolete",
        "They demolished the cantilevered terrace because no rules applied"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 7 (pp. 9–11) emphasizes that Silman's engineers did NOT need a paradigm shift — the original cantilever formulas were valid but misapplied; using established principles plus modern computer technology, they engineered a post-tensioning repair."
    }
  ],
  written: [
    {
      id: "trw-wr1",
      lectureId: "lec-2a",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 4,
      type: "short",
      question:
        "Explain how to write large numbers, decimals, fractions, and approximations in technical writing. Include examples of a number in the thousands, a number in the millions, and a decimal less than one.",
      modelAnswer:
        "1. Large numbers: Write them in the form most familiar and readable to the audience. Include separating commas for numbers in the thousands (e.g., 4,948). Write numbers in the millions either as full numerals or as a numeral plus the word 'million' (e.g., 3,500,000 or 3.5 million).\n2. Decimals and fractions: Always write them as numerals, not words (e.g., 0.4 or 4/10). Keep decimal formatting consistent across columns, rows, or groups, use a leading zero for values less than one (0.34), use a singular unit for values <= 1 (0.5 cup, 0.25 inch), and do not add excessive decimal digits that exaggerate accuracy.\n3. Approximations: Write approximate quantities out in words rather than numerals (e.g., 'half a glass of water', 'twice the pressure').",
      rubric: [
        "Thousands comma rule + valid example (1 mark)",
        "Millions two valid forms + example (1 mark)",
        "Decimals/fractions as numerals, consistency, no inflated accuracy, singular <= 1 + example (1 mark)",
        "Approximations written out in words + example (1 mark)"
      ],
      commonTrap:
        "Forgetting to mention approximations written in words (Rule 9) or writing '0.5 cups' instead of singular '0.5 cup' (Rule 5)."
    },
    {
      id: "trw-wr2",
      lectureId: "lec-2a",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 4,
      type: "short",
      question:
        "Explain why numbers must be written clearly and consistently in technical writing. State the general rule for writing numbers below 10 and give at least two exceptions with examples.",
      modelAnswer:
        "Numbers communicate much of the quantitative data and engineering specifications in technical documents; unclear or inconsistent formatting slows readers and risks costly or dangerous misinterpretation.\n- General Rule (Rule 1): Spell out whole numbers below 10 (zero through nine, e.g., 'five command centers') and use numerals for numbers greater than nine (e.g., '10 measurements', '110 pumps').\n- Exceptions (always written as numerals even when < 10): units of measure ('2 yards'), percentages ('4 percent'), age ('6 years old'), time ('2 pm'), dates ('October 7, 1992'), page numbers ('page 3'), money ('\\$3'), and proportions ('70 to 1').",
      rubric: [
        "Clear rationale for numeric clarity and consistency (1 mark)",
        "Rule 1: <10 spelled out, >=10 numerals with examples (1.5 marks)",
        "At least two valid Rule 1 exceptions with accurate examples (1.5 marks)"
      ],
      commonTrap:
        "Writing 'four percent' or 'two yards' as examples of spelling out <10 — both are EXCEPTIONS and MUST be numerals ('4 percent', '2 yards')."
    },
    {
      id: "trw-wr3",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 5,
      type: "short",
      question:
        "Describe the rules for positioning, numbering, aligning, and punctuating equations in a technical document. Explain how punctuation depends on sentence structure.",
      modelAnswer:
        "1. Economy (Rule 17): Use too few rather than too many equations — include them only when they communicate technical relationships clearly.\n2. Positioning & Numbering (Rule 18): Place each long equation on a separate line (short equations may stay inline). Center and number equations sequentially — e.g., (1), (2), (3) — to make the page neat and allow text references ('Equations 1 and 2').\n3. Alignment (Rule 19): Keep all equal signs, division/fraction lines, multiplication signs, plus signs, and minus signs aligned on the same horizontal level.\n4. Natural Punctuation (Rule 20): Punctuate words introducing an equation just as you would any normal sentence (do not automatically force a colon). If the equation completes the sentence, place the ending period or comma directly after the equation.\n5. Symbol Definition (Rule 22): Define every variable immediately in the text where introduced.",
      rubric: [
        "Economy + separate line for long equations (1 mark)",
        "Centering & sequential numbering for cross-referencing (1 mark)",
        "Horizontal alignment of =, /, ×, +, − signs (1 mark)",
        "Natural sentence punctuation before and after equations (1.5 marks)",
        "Immediate variable definitions in text (0.5 mark)"
      ],
      commonTrap:
        "Claiming that introductory text before an equation must ALWAYS end with a colon — Rule 20 explicitly rejects that."
    },
    {
      id: "trw-wr4",
      lectureId: "lec-2b",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 4,
      type: "short",
      question:
        "State the general rule for introducing abbreviations in a technical document, list two widely accepted exceptions, and explain the rules for abbreviation punctuation and capitalization.",
      modelAnswer:
        "1. First Appearance (Rule 32): Spell out the full term the first time it appears, immediately followed by the abbreviation in parentheses — e.g., 'Machine Learning (ML)' — and use only the abbreviation thereafter. Use abbreviations sparingly and never assume all readers know them.\n2. Widely Accepted Exceptions: Standard acronyms such as AI and DNA may be used without spelling out the full terms first.\n3. Punctuation (Rule 33): Omit internal and terminal periods for a cleaner look (e.g., 5 pm, psi, RSVP, ASAP), EXCEPT retain the final period when the abbreviation represents a single word (e.g., no., fig.).\n4. Case Matching (Rule 34): Match the case of the abbreviation to the full word/phrase — e.g., Software Development Life Cycle (SDLC), not (sdlc).",
      rubric: [
        "First-appearance rule: full term + (abbrev) then short form (1.5 marks)",
        "Two accepted exceptions: AI and DNA (0.5 mark)",
        "Rule 33 omit dots + single-word exception (no., fig.) (1 mark)",
        "Rule 34 matching upper/lower case with example (1 mark)"
      ],
      commonTrap:
        "Forgetting the single-word exception to Rule 33 ('no.' and 'fig.' retain their final period)."
    },
    {
      id: "trw-wr5",
      lectureId: "lec-2b",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 6,
      type: "writing",
      question:
        "Rewrite the following Question Bank sentences to correct any errors in number usage, hyphenation, grammar, or signs, and briefly explain each fix:\n(a) \"154,612 soldiers will go through the training program in the next 10 years.\"\n(b) \"Turning over our papers, the chemistry examination began.\"\n(c) \"The pilot-plant system contains 5 pumps, 1 fan, 1 duct, and 2 heat exchangers.\"\n(d) \"Standard containers hold 75# of #5 carbon black.\"",
      modelAnswer:
        "(a) Corrected: \"A total of 154,612 soldiers will go through the training program in the next 10 years.\"\nReason: Do not begin a sentence with numerals (Rule 11); rephrase so it starts with words.\n\n(b) Corrected: \"As we turned over our papers, the chemistry examination began.\" (or \"Turning over our papers, we began the chemistry examination.\")\nReason: Fixes the dangling participle (Rule 29) — the examination did not turn over the papers; 'we' did.\n\n(c) Corrected: \"The pilot-plant system contains 5 pumps, 1 fan, 1 duct, and 2 heat exchangers.\" (Acceptable as written per Question Bank Answer Key.)\nReason: 'pilot-plant' is properly hyphenated as a compound modifier (Rule 25), and the quantities consistently use numerals because several numbers appear together in a series (Rule 2). (Note: Lecture 2 slide 4 also mentions a Rule 2 exception allowing all words when every number is <= 9.)\n\n(d) Corrected: \"Standard containers hold 75 pounds of No. 5 carbon black.\"\nReason: Avoid signs like '#' in running prose for 'pounds' or 'number' (Rule 35); keep the period in single-word abbreviation 'No.' (Rule 33 exception).",
      rubric: [
        "(a) Rephrased opening + Rule 11 explanation (1.5 marks)",
        "(b) Fixed dangling participle with actor 'we' + Rule 29 explanation (1.5 marks)",
        "(c) Correctly recognized hyphenated 'pilot-plant' + consistent numeral series (1.5 marks)",
        "(d) Replaced both '#' signs with 'pounds' and 'No.' + Rule 35 explanation (1.5 marks)"
      ],
      commonTrap:
        "Changing (c) unnecessarily or replacing only ONE of the two '#' symbols in (d) — the first '#' means 'pounds' and the second '#' means 'No.'."
    },
    {
      id: "trw-wr6",
      lectureId: "lec-2a",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 5,
      type: "writing",
      question:
        "(Part 1) Explain when a hyphen is needed between a number and a unit of measure, giving one example needing a hyphen and one not needing a hyphen.\n(Part 2) Correct this sentence and explain all changes: \"The 3 sensors measured .5 volts, 2 sensors measured 1.25 volts and 4 sensors measured 2 volts.\"",
      modelAnswer:
        "Part 1 — Hyphenation (Rule 4):\n- Needed: Place a hyphen between a number and unit of measure when they act together as a compound adjective modifying a following noun — e.g., \"a 15,000-volt charge\" or \"an 8-pound baby\".\n- Not needed: Omit the hyphen when the measurement follows the noun as a predicate/separate measurement phrase — e.g., \"The charge was 15,000 volts.\"\n\nPart 2 — Corrected Sentence:\n\"The 3 sensors measured 0.5 volt, 2 sensors measured 1.25 volts, and 4 sensors measured 2 volts.\"\nChanges explained:\n1. Keep 3, 2, and 4 as numerals because several numbers appear together in the same sentence (Rule 2).\n2. Add a leading zero before '.5' → '0.5' for decimal clarity (Rule 7).\n3. Use singular 'volt' with '0.5' because decimals <= 1 take singular units (Rule 5), while values > 1 take plural ('1.25 volts', '2 volts' — note the Question Bank printed '1.25 volt').\n4. Insert the serial comma before 'and' in the three-item series (Rule 27).",
      rubric: [
        "Rule 4 explanation + hyphenated example (1 mark)",
        "Non-hyphenated predicate example (1 mark)",
        "Leading zero '0.5' + singular '0.5 volt' (1.5 marks)",
        "Serial comma before 'and' + numeral consistency explained (1.5 marks)"
      ],
      commonTrap:
        "Missing the serial comma before 'and' or forgetting singular '0.5 volt' while fixing '.5'."
    },
    {
      id: "trw-wr7",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 4,
      type: "compare",
      question:
        "Define a proposal and explain how it differs from a feasibility report. Then briefly distinguish (a) internal vs. external proposals and (b) solicited vs. unsolicited proposals.",
      modelAnswer:
        "- Proposal vs. Feasibility Report: A proposal is an offer or bid to perform a specific project for someone; it asks the audience to approve, fund, or permit the work and sells both the project and the proposer. A feasibility report merely evaluates a project's merits as an analyst and ends with a recommendation without offering to execute the work.\n- (a) Internal vs. External: An internal proposal is written to someone inside your own organization (memo format; may shorten qualifications but should still list internal costs/resources). An external proposal goes from one independent organization or consultant to another (business-letter format).\n- (b) Solicited vs. Unsolicited: A solicited proposal is requested by the recipient (e.g., via an RFP or a manager's request). An unsolicited proposal was not requested, so the writer faces the extra task of proving a real problem or opportunity exists (making the Background section nearly mandatory).",
      rubric: [
        "Accurate proposal definition & feasibility report distinction (1.5 marks)",
        "Internal vs. external distinction + internal costs/qualifications nuance (1.25 marks)",
        "Solicited vs. unsolicited distinction + extra burden of proving the problem (1.25 marks)"
      ],
      commonTrap:
        "Saying internal proposals should completely delete Costs and Qualifications — the Lecture 3 checklist warns not to omit them entirely."
    },
    {
      id: "trw-wr8",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 5,
      type: "short",
      question:
        "Explain: (a) the four tasks of a brisk proposal Introduction, (b) how the Method section differs from the Background section, and (c) what a Schedule section must include when exact dates are unknown.",
      modelAnswer:
        "(a) Four tasks of a Proposal Introduction: (1) explicitly announce that the document is a proposal, (2) cite previous contact or the RFP/source of information, (3) provide one brief motivating statement, and (4) preview the proposal's contents. Keep it brisk — elements may be combined into smooth sentences rather than a mechanical checklist (and never state total cost here).\n\n(b) Background vs. Method: Background explains the problem, opportunity, or need that triggered the project (using concrete numbers/dates). Method explains HOW you will execute the work — the phases, outputs, procedures, and plain-language rationale — persuading readers by demonstrating a sound, competent technical approach.\n\n(c) Schedule Section: States the projected completion date, key milestones, client review windows, and (for multi-month projects) progress report dates. If exact calendar dates are unavailable, specify time spans/durations for each phase (e.g., Weeks 1–2 Interviews, Weeks 3–4 Outline).",
      rubric: [
        "All 4 Introduction elements + briskness (2 marks)",
        "Clear contrast: Background = problem/need vs. Method = technical approach/how (1.5 marks)",
        "Schedule components (milestones, completion, progress reports) + time-span fallback (1.5 marks)"
      ],
      commonTrap:
        "Listing total cost as one of the four Introduction items, or confusing Background with Method."
    },
    {
      id: "trw-wr9",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "past",
      source: "Technical_Report_Writing_Question_Bank.pdf",
      marks: 6,
      type: "writing",
      question:
        "List the 10 steps of the persuasive proposal organization in exact order, explain why Costs come at Step 9 (contrasting external vs. internal costs), and describe the 4 packaging formats including why cover letter content is repeated.",
      modelAnswer:
        "1. 10-Step Persuasive Arc: (1) Introduce the proposal, (2) Present the background, (3) State what you propose to do, (4) Discuss benefits, (5) Describe the completed project/result, (6) Explain the method/approach, (7) Give the schedule, (8) List qualifications, (9) Present costs and resources — ONLY NOW, (10) Conclude on value and urge contact/acceptance.\n\n2. Why this order works & Costing: The sequence first builds reader concern about the problem, excitement over measurable benefits, and confidence in your plan and qualifications — only then introducing price before ending on positives.\n- External costs: itemized hourly rates, projected hours, equipment, supplies, printing, and total.\n- Internal costs: no external fee, yet still itemizes staff hours, supplies, printing/binding, and colleague support.\n\n3. Four Packaging Formats:\n- Short external → Business-letter proposal (all in one).\n- Short internal → Memo proposal (all in one).\n- Long external → Cover letter + separate proposal.\n- Long internal → Cover memo + separate proposal.\nCover content is repeated inside the proposal proper because cover letters/memos can be detached or skipped.",
      rubric: [
        "All 10 steps in logical persuasive order (2 marks)",
        "Persuasive rationale for placing Costs at Step 9 (1 mark)",
        "External vs. Internal cost breakdown (1.5 marks)",
        "4 packaging formats + detachment reason for repeating cover content (1.5 marks)"
      ],
      commonTrap:
        "Reversing Qualifications and Costs, or stating that internal proposals do not need a Costs/Resources section."
    },
    {
      id: "trw-wr10",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_1.pdf",
      marks: 5,
      type: "writing",
      question:
        "Explain the 'gist' test and how technical explanations differ for nontechnical vs. technical audiences. Then rewrite this wordy sentence concisely without losing meaning: \"It is also essential that the interior wall surface of the conduit be maintained in a wet condition so that solid materials will not adhere to the wall.\"",
      modelAnswer:
        "1. The 'Gist' Test: Evaluates whether a nontechnical reader can still grasp the document's main message even if they do not understand every technical detail. If the core message is unclear, revise the explanation.\n2. Audience Adaptation:\n- Mainly nontechnical readers: explain unfamiliar concepts in plain language, dedicate separate sentences/paragraphs to definitions, and move lengthy technical derivations to appendixes.\n- Mainly technical readers: keep prose technical and concise, add brief inline definitions where backgrounds vary, and never assume every specialist knows every term.\n3. Concise Rewrite: \"The interior wall must be wetted regularly so solids do not stick to it.\"\nThis removes wordy passive scaffolding while preserving both the required action and its technical purpose.",
      rubric: [
        "Accurate explanation of the 'gist' test (1.5 marks)",
        "Clear contrast of nontechnical vs. technical audience strategies (2 marks)",
        "Concise rewrite preserving both action and technical purpose (1.5 marks)"
      ],
      commonTrap:
        "Writing 'Wet the conduit wall' and dropping 'so solids do not stick to it' — losing the technical purpose violates completeness."
    },
    {
      id: "trw-wr11",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_4_technical_specifications.pdf",
      marks: 6,
      type: "writing",
      question:
        "Outline the four steps for developing a technical specification, then rewrite these three poorly written ATM requirements to satisfy all four specification guidelines:\n(1) \"The ATM should be fast and provide satisfactory service.\"\n(2) \"All ATM customer interface messages shall be displayed via the use of a 160-byte (4 × 40) gas plasma message-display device.\"\n(3) \"The updated data will be redisplayed within 5 seconds after the data is entered and validated.\"",
      modelAnswer:
        "Four Development Steps:\n1. Obtain System Requirements (SRS): Gather the problem statement and customer needs.\n2. Analyze & Classify Requirements: Identify core minimum functions (deposits, withdrawals, transfers), make them measurable/testable, and clarify scope/hardware/network questions.\n3. Restate Requirements to Customer: Rewrite requirements in your own words for customer confirmation to eliminate misunderstandings early.\n4. Develop Design Specification: Detail HOW the system will implement the confirmed requirements.\n\nRewritten Specifications (Clear, Precise/Testable, Concise, Present Tense):\n(1) \"The ATM completes a routine transaction in no more than 45 seconds.\"\n(2) \"The ATM displays customer messages on a four-line gas plasma display device.\"\n(3) \"The system validates customer data after entry. The ATM redisplays the updated data within 5 seconds after the customer enters the data.\"",
      rubric: [
        "All 4 steps in exact sequence: Obtain → Analyze → Restate → Design (2.5 marks)",
        "Fix (1): Measurable/testable metric + present tense (1 mark)",
        "Fix (2): Removes legalistic 'shall be displayed via the use of' phrasing (1.25 marks)",
        "Fix (3): Splits into 2 clear short sentences with unambiguous timing (1.25 marks)"
      ],
      commonTrap:
        "Keeping 'shall be displayed via the use of' or leaving requirement (1) untestable ('very fast')."
    },
    {
      id: "trw-wr12",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_5_technical_reports.pdf",
      marks: 5,
      type: "compare",
      question:
        "List the four initial planning decisions of a technical report, differentiate Feasibility, Recommendation, and Evaluation reports, and explain two major topic pitfalls plus the difference between Descriptive and Informative abstracts.",
      modelAnswer:
        "1. Four Initial Decisions: Topic (narrowed), Audience (specific person/group and situation), Purpose (what it accomplishes), and Type (one of 7 report genres).\n2. Sub-Type Distinction:\n- Feasibility: Determines whether a project is practical and technologically possible.\n- Recommendation: Compares two or more alternatives and recommends one (or none).\n- Evaluation: Judges the worth, quality, or value of something.\n3. Topic Pitfalls: (a) Editorializing — avoid pro/con opinion debates (e.g., gun control) and focus on technical facts instead; (b) Fuzzy topics — avoid subjects lacking hard data/graphics (e.g., UFOs or dream analysis; instead cover dream-lab apparatus); (c) Fear of tough/unfamiliar topics.\n4. Two Abstracts: The Descriptive Abstract is brief and sits on the Title Page (stating scope/topics covered), while the Informative Abstract sits inside the report (summarizing key findings and conclusions).",
      rubric: [
        "4 initial decisions: Topic, Audience, Purpose, Type (1 mark)",
        "Feasibility vs. Recommendation vs. Evaluation accurately distinguished (1.5 marks)",
        "At least 2 topic pitfalls explained with examples (1.5 marks)",
        "Descriptive (title page) vs. Informative (inside report) abstracts (1 mark)"
      ],
      commonTrap:
        "Swapping the locations of the descriptive and informative abstracts."
    },
    {
      id: "trw-wr13",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_6_oral_presentations.pdf",
      marks: 5,
      type: "scenario",
      question:
        "You must deliver a 7-minute instructional technical presentation to university lab assistants. Detail (a) your 5-stage preparation workflow, (b) exact timing for the 7-minute talk, and (c) the 4-step Q&A response protocol.",
      modelAnswer:
        "(a) 5-Stage Preparation Workflow:\n1. Core Theme: Write 1 jargon-free sentence summarizing the problem and significance.\n2. Card Outline: Organize logical flow on index cards (avoiding head-down script reading).\n3. Visual Aids: Sketch thumbnail drafts of low-complexity slides/diagrams (or 2-column term lists and handouts for dense procedures).\n4. Rehearse x10: Practice at least 10 times privately and on video to refine pacing (slower than conversation, silent pauses instead of 'uh'/'okay').\n5. Peer Review: Test the talk on non-specialist colleagues and refine weak transitions.\n\n(b) 7-Minute Talk Timing (must stay between 6 and 7 minutes — under 6 min signals weak prep):\n- Context (~1 min): Presenter role and lab context.\n- Introduction (~1 min): Clear topic, instructional purpose, and overview.\n- Body (~4 min): Step-by-step procedure with verbal headings and explained visuals.\n- Conclusion (~1 min): Planned summary restating main objectives.\n\n(c) 4-Step Q&A Protocol:\n1. Repeat every question so the whole room hears it.\n2. Pause reflectively before answering.\n3. Politely restate or request clarification if a question is vague/rambling.\n4. Project a composite Q&A slide showing miniature images of key prior figures instead of a blank screen.",
      rubric: [
        "All 5 preparation stages including >=10 rehearsals (2 marks)",
        "Exact 1-1-4-1 minute structure + 6-to-7 min boundary (1.5 marks)",
        "All 4 Q&A protocol steps including composite figure slide (1.5 marks)"
      ],
      commonTrap:
        "Forgetting to mention the 10-rehearsal minimum or the composite miniature-figures Q&A slide."
    },
    {
      id: "trw-wr14",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_7_memo_writing.pdf",
      marks: 8,
      type: "writing",
      question:
        "Draft a complete Summary/Analysis Memo to your supervisor reviewing Robert Silman's Scientific American article on saving Fallingwater. Use proper memo format and connect the analysis to Joel Arthur Barker's three paradigm concepts.",
      modelAnswer:
        "To: Eng. Ahmed Hassan, Senior Structural Supervisor\nFrom: Omar [Student Name], Junior Engineer\nRe: Summary and Analysis of Robert Silman's Article on Saving Fallingwater\nDate: January 17, 2027\n\nIntroduction\nAs requested, I have read Robert Silman's September 2000 Scientific American article describing the engineering plan to save Frank Lloyd Wright's Fallingwater. Below are a summary of the structural problem and repair plan, an analysis linked to Joel Arthur Barker's 'Defining a Paradigm', and a recommendation for our engineering team.\n\nSummary\nFallingwater, built in Pennsylvania in 1937, faced a serious risk of structural collapse because the cantilevered section projecting over the stream lacked sufficient support. Robert Silman Associates was hired to investigate. Applying established horizontal cantilever beam formulas, accepted reinforced concrete standards, and modern computer analysis, the engineers discovered errors in the original structural calculations. They designed a post-tensioning repair plan — scheduled for winter 2001–2002 — to reduce stress on the cantilever beams and restore long-term stability.\n\nAnalysis\nSilman's work illustrates three key concepts from Joel Arthur Barker's 'Defining a Paradigm':\n1. Following established paradigms: The original engineers failed to apply valid, established load-distribution rules correctly.\n2. Paradigms define rules and boundaries: Because Silman's team shared the same engineering rules, they could accurately interpret and audit the original 1937 blueprints and calculations.\n3. Paradigm shifts: Solving the failure did not require a new paradigm; instead, Silman's engineers combined established engineering principles with modern computer technology.\nKey engineering lessons: study established professional paradigms, verify calculations rigorously, use the best available tools, and question deviations that lack solid technical justification.\n\nRecommendation\nI recommend that all new engineers in our department read Silman's article to reinforce respect for established engineering principles and disciplined analysis. With your approval, I would be happy to distribute copies to the team.",
      rubric: [
        "Correct 4-line memo header: To, From, Re, Date (1.5 marks)",
        "Introduction states supervisor request + previews sections (1 mark)",
        "Summary covers 1937 cantilever collapse risk, calculation errors via computer/standards, and post-tensioning repair (2 marks)",
        "Analysis explicitly applies all 3 Barker paradigm concepts + engineering lessons (2.5 marks)",
        "Recommendation advises distributing article to new engineers + action offer (1 mark)"
      ],
      commonTrap:
        "Adding business-letter greetings ('Dear Eng. Ahmed' / 'Sincerely') or mistakenly claiming Silman's engineers needed a paradigm shift."
    },
    {
      id: "trw-wr15",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "predicted",
      source: "Technical_Report_Writing_Lecture_3_proposals.pdf",
      marks: 6,
      type: "writing",
      question:
        "Draft a concise Internal Memo Proposal to your IT Manager proposing to create a 12-page startup guide for a university lab system by March 15. Include the Memo header, brisk 4-element Introduction, Background, Quantified Benefit, Schedule, Internal Resources/Costs, and Value Close.",
      modelAnswer:
        "To: Dr. Tarek Mansour, IT Operations Manager\nFrom: Omar [Student Name], Systems Analyst\nRe: Proposal to Create a 12-Page Lab System Startup Guide\nDate: January 17, 2027\n\nIntroduction\nFollowing our January 10 discussion about recurring student onboarding issues, this proposal offers to write a 12-page startup guide for the AI Lab portal by March 15. It outlines the current problem, expected savings, development method, schedule, qualifications, and internal resource requirements.\n\nBackground & Benefits\nLast semester, lab assistants answered 140 repetitive login and environment-setup tickets during the first two weeks of term. A clear, illustrated 12-page startup guide will cut first-month support tickets by 60 percent and save six staff hours per week.\n\nDescription & Method\nThe deliverable is a 12-page PDF and printed quick-start manual with annotated screenshots. I will interview lab assistants, build a task-sequenced outline, draft the guide in plain language, test it with five first-time students, and publish the final version.\n\nSchedule & Qualifications\nWeeks 1–2: Interviews & outline; Weeks 3–5: Draft & screenshots; Week 6: Student testing & manager review; March 15: Delivery. I have authored three course README guides and served two terms as a lab assistant.\n\nInternal Costs & Resources\nNo external fee is required. Internal resources include 25 analyst hours, 3 hours of lab assistant review, and \\$45 for printing 30 lab desk copies.\n\nConclusion\nApproving this guide will immediately free six support hours weekly starting this semester. Please reply by January 24 so I can begin interviews next week.",
      rubric: [
        "Correct Internal Memo format (To/From/Re/Date) (1 mark)",
        "Brisk 4-element Introduction without total cost (1 mark)",
        "Specific Background + Quantified Benefit + Concrete Deliverable (1.5 marks)",
        "Realistic Schedule + Mini-Resume Qualifications (1 mark)",
        "Internal Resources/Costs placed AFTER Schedule & Qualifications + Value Close (1.5 marks)"
      ],
      commonTrap:
        "Omitting the Costs/Resources section just because it is an internal proposal, or using a business letter format instead of a memo."
    }
  ],
  flashcards: [
    // Lec 1 (5)
    {
      id: "trw-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "What is the central purpose of technical writing?",
      back: "To communicate specialized technical information in science and technology accurately and objectively.",
      hint: "Contrast with popular (entertain), advertising (persuade to buy), and literary (style)."
    },
    {
      id: "trw-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "List the 10 qualities of good technical writing.",
      back: "1. Technically accurate, 2. Useful, 3. Concise, 4. Complete, 5. Clear, 6. Consistent, 7. Correct in language, 8. Targeted, 9. Well organized, 10. Interesting.",
      hint: "A-U + 5 C's + T-W-I (Note: 'Persuasive' is NOT on this list!)."
    },
    {
      id: "trw-f3",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "How does Chapter 1 define conciseness?",
      back: "The whole story in the fewest necessary words — removing repetition, wordy phrases, and needless jargon while preserving complete technical meaning.",
      hint: "Never sacrifice completeness or accuracy."
    },
    {
      id: "trw-f4",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Match each visual: Flowchart, Diagram, Bar chart, Pie chart, Graph, Table.",
      back: "Flowchart = how a process works; Diagram = how parts fit together; Bar chart = compare quantities; Pie chart = proportions/percentages; Graph = variable change relationship; Table = organized data lookup.",
      hint: "Concept visuals vs. Data visuals (Lec 1 pp. 13–14)."
    },
    {
      id: "trw-f5",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "What is the 'gist' test, and what is the Inverted Pyramid organization pattern?",
      back: "Gist test: Can a nontechnical reader still understand the main message? Inverted pyramid: Place the main message first, followed by details in decreasing order of importance.",
      hint: "Audience clarity + executive-first structure."
    },

    // Lec 2a (6)
    {
      id: "trw-f6",
      lectureId: "lec-2a",
      difficulty: "easy",
      front: "State Number Rule 1 and its 8 exceptions.",
      back: "Spell out whole numbers < 10 (zero–nine); use numerals for >= 10. ALWAYS use numerals for: Units of measure (2 yards), Age (6 years old), Time (2 pm), Dates (Oct 7, 1992), Page numbers (page 3), Percentages (4 percent), Money (\\$3), Proportions (70 to 1).",
      hint: "U-A-T-D-P-P-M-P."
    },
    {
      id: "trw-f7",
      lectureId: "lec-2a",
      difficulty: "medium",
      front: "State Rule 4 (Hyphenation) and Rule 5 (Decimals/Fractions <= 1).",
      back: "Rule 4: Hyphenate number + unit when modifying a noun ('15,000-volt charge', '12-inch-long ruler'); omit hyphen after noun ('The charge was 15,000 volts'). Rule 5: Use singular unit for fractions/decimals <= 1 ('0.5 cup', '0.8 ton').",
      hint: "Modifier before noun = hyphen; <= 1 = singular."
    },
    {
      id: "trw-f8",
      lectureId: "lec-2a",
      difficulty: "medium",
      front: "State Rules 9, 10, and 11 for approximations, consecutive numbers, and sentence openings.",
      back: "Rule 9: Write approximations in words ('half a glass', 'twice the pressure'). Rule 10: Spell out one of two consecutive numbers — usually the shorter ('four 4-color photos'). Rule 11: NEVER begin a sentence with numerals.",
      hint: "Rephrase '154,612 soldiers...' to 'A total of 154,612 soldiers...'."
    },
    {
      id: "trw-f9",
      lectureId: "lec-2a",
      difficulty: "medium",
      front: "Give the SI metric, cgs metric, and English units for Mass, Force, Pressure, and Energy (Table 2-1).",
      back: "SI: kilogram, newton, pascal, joule. cgs: gram, dyne, dyne/cm², erg. English: slug, pound, psi (pound/in²), foot-pound. (Time = second in all three; Length = meter / centimeter / foot.)",
      hint: "SI = kg, N, Pa, J."
    },
    {
      id: "trw-f10",
      lectureId: "lec-2a",
      difficulty: "medium",
      front: "State Rules 14, 15, and 16 for writing units of measure.",
      back: "Rule 14: Basic units in word form; derived units as symbols. Rule 15: Multiply unit symbols with a raised dot (·), divide with a slash (/) or 'per' (0.3 J per mol · K). Rule 16: Put secondary units in parentheses after primary units — 10 m (32.8 ft).",
      hint: "Dot multiplies; Slash divides; Secondary in ()."
    },
    {
      id: "trw-f11",
      lectureId: "lec-2a",
      difficulty: "hard",
      front: "Summarize Equation Rules 17–20.",
      back: "Rule 17: Use too few rather than too many. Rule 18: Put long equations on separate centered, numbered lines. Rule 19: Align =, /, ×, +, − on the same horizontal level. Rule 20: Punctuate introductory text and equation endings naturally as part of the sentence (don't force a colon).",
      hint: "Center, number, align operators, natural punctuation."
    },

    // Lec 2b (6)
    {
      id: "trw-f12",
      lectureId: "lec-2b",
      difficulty: "easy",
      front: "Summarize Symbol Rules 21–24.",
      back: "Rule 21: Use too few rather than too many symbols. Rule 22: Define every symbol where introduced in the text (not just a glossary). Rule 23: Avoid duplicating symbols. Rule 24: Fit symbols grammatically as word substitutes.",
      hint: "Few, Defined inline, Unique, Grammatical."
    },
    {
      id: "trw-f13",
      lectureId: "lec-2b",
      difficulty: "medium",
      front: "State Punctuation Rules 25–28 (Hyphens, Serial Comma, Parenthetical Periods).",
      back: "Rule 25: Hyphenate compound adjective modifiers ('sure-fire tip'). Rule 26: Hyphenate adjacent nouns forming one concept ('feed-pipe', 'data-base'). Rule 27: Use serial comma before 'and' in 3+ items. Rule 28: Omit period inside parentheses when part of a sentence; keep it only if standalone.",
      hint: "'(see section 4.2 for details).' — period goes OUTSIDE."
    },
    {
      id: "trw-f14",
      lectureId: "lec-2b",
      difficulty: "medium",
      front: "Distinguish Dangling Participle (Rule 29), Run-On Sentence (Rule 30), and Sentence Fragment (Rule 31).",
      back: "Dangling participle: -ing phrase attached to wrong subject ('Turning over our papers, the exam began'). Run-on: two complete sentences wrongly joined (fix with '.' or ';'). Fragment: missing Subject or Verb (use only sparingly for emphasis).",
      hint: "Ask: Who is doing the -ing action?"
    },
    {
      id: "trw-f15",
      lectureId: "lec-2b",
      difficulty: "easy",
      front: "State Abbreviation Rules 32, 33, and 34.",
      back: "Rule 32: Spell out on first use + (abbrev), except widely accepted terms like AI and DNA. Rule 33: Omit internal/terminal periods (5 pm, psi, RSVP) EXCEPT single-word abbreviations (no., fig.). Rule 34: Match case of full phrase (SDLC, not sdlc).",
      hint: "First-use spell-out; drop dots except no./fig.; match case."
    },
    {
      id: "trw-f16",
      lectureId: "lec-2b",
      difficulty: "medium",
      front: "What is Rule 35 regarding signs like \", ', #, and @?",
      back: "Avoid using signs in running prose (write '15-inch', '75 pounds', 'No. 5' instead of 15\", 75#, #5). Exception: signs may be used inside tables when needed.",
      hint: "Signs belong in tables, words belong in prose."
    },
    {
      id: "trw-f17",
      lectureId: "lec-2b",
      difficulty: "easy",
      front: "Summarize Capitalization Rules 36–39.",
      back: "DO capitalize trade/brand names (Microsoft Word, Google — Rule 36), full organization names (Ministry of Education — Rule 38), and specific proper nouns (Ahmed, Cairo, Monday — Rule 39). DON'T capitalize for emphasis (Rule 37 — use bold or italics instead).",
      hint: "Never SHOUT in ALL CAPS."
    },

    // Lec 3 (4)
    {
      id: "trw-f18",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "How does a Proposal differ from a Feasibility Report?",
      back: "A feasibility report evaluates a project (writer = analyst) and ends with a recommendation. A proposal offers to DO the work (writer = candidate) and asks the audience to approve, fund, or permit it.",
      hint: "Proposal sells BOTH the project AND the proposer."
    },
    {
      id: "trw-f19",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "What are the 4 types of proposals, and which type almost always requires a Background section?",
      back: "Internal vs. External × Solicited (RFP or manager request) vs. Unsolicited (unrequested pitch). Unsolicited proposals almost always require a strong Background section to prove the problem exists.",
      hint: "Prove the need before pitching an unsolicited fix."
    },
    {
      id: "trw-f20",
      lectureId: "lec-3",
      difficulty: "hard",
      front: "Recite the 10-step persuasive proposal arc and state where Costs appear.",
      back: "1. Introduce → 2. Background → 3. Propose → 4. Benefits → 5. Describe result → 6. Method → 7. Schedule → 8. Qualifications → 9. Costs (ONLY NOW!) → 10. Conclude on value.",
      hint: "Never put total cost in the Introduction; wait until Step 9."
    },
    {
      id: "trw-f21",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "What are the 4 proposal packaging formats, and why does the proposal proper repeat cover letter content?",
      back: "Short External = Letter proposal; Short Internal = Memo proposal; Long External = Cover letter + separate proposal; Long Internal = Cover memo + separate proposal. Cover content is repeated because covers get detached or skipped.",
      hint: "Memo = Internal; Letter = External."
    },

    // Lec 4 (3)
    {
      id: "trw-f22",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "What is the main purpose of a software specification, and when is a spec most needed?",
      back: "It documents customer/end-user requirements before development begins (reducing costly late debugging). Most needed when a system is complex, has many users/developers, exceeds one person's memory, or has a long lifetime needing future growth.",
      hint: "Blueprint BEFORE coding."
    },
    {
      id: "trw-f23",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "List the 4 steps to develop a technical specification in exact order.",
      back: "Step 1: Obtain System Requirements (SRS) from customer → Step 2: Analyze & Classify into measurable functions → Step 3: Restate Requirements to customer for confirmation → Step 4: Develop Design Specification (HOW).",
      hint: "O-A-R-D (WHAT before HOW)."
    },
    {
      id: "trw-f24",
      lectureId: "lec-4",
      difficulty: "hard",
      front: "What are the 4 guidelines for writing technical specifications, and which verb tense is preferred?",
      back: "1. Clear technical language (no legalese), 2. Precise & concise (short, testable sentences), 3. Complete without overdoing it (focus on normal expected situations), 4. Use the PRESENT tense (avoids confusion from mixing should/will/is/must).",
      hint: "Present tense + testable numbers (e.g., <= 45 seconds)."
    },

    // Lec 5 (3)
    {
      id: "trw-f25",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "What are the 4 initial decisions and 7 types of technical reports?",
      back: "4 Decisions: Topic, Audience, Purpose, Type. 7 Types: Technical background, Instructions (e.g., GitHub README), Feasibility & recommendation, Primary research, Technical specifications, Report-length proposal, Business plan.",
      hint: "T-A-P-T first; always test for hard data + 1–2 graphics."
    },
    {
      id: "trw-f26",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Distinguish Feasibility, Recommendation, and Evaluation reports.",
      back: "Feasibility = Is the project practical and technologically possible? Recommendation = Compare two or more alternatives and pick one (or none). Evaluation = Judge something's worth or value.",
      hint: "Practical? vs. Which one? vs. Worth?"
    },
    {
      id: "trw-f27",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "Where do the Descriptive and Informative abstracts go in a technical report, and what is the minimum length?",
      back: "Descriptive abstract goes on the Title Page; Informative abstract goes inside the report. Minimum length = at least 8 double-spaced pages (introduction to conclusion), and graphics are required.",
      hint: "Title = Descriptive; Body = Informative; >= 8 double-spaced pp."
    },

    // Lec 6 (3)
    {
      id: "trw-f28",
      lectureId: "lec-6",
      difficulty: "easy",
      front: "What are the 3 purposes of oral technical presentations?",
      back: "1. Informative (report/clarify objective findings, e.g., recycling status to city council), 2. Instructional (train/standardize skills, e.g., text-editing software), 3. Persuasive (drive decisions/approval, e.g., park land reservation).",
      hint: "Inform, Instruct, Persuade."
    },
    {
      id: "trw-f29",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "State the 7-minute talk time split and the 5-stage preparation workflow.",
      back: "Timing: Context (~1 min), Intro (~1 min), Body (~4 min), Conclusion (~1 min); under 6 min = underprepared. 5 Stages: 1. Core Theme (1 jargon-free sentence), 2. Card Outline, 3. Visual Aids (thumbnails), 4. Rehearse x10 (privately & on video), 5. Peer Review (non-specialists).",
      hint: "1-1-4-1 minutes + Rehearse >= 10x."
    },
    {
      id: "trw-f30",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "What is the 4-step Q&A protocol and the rule for laser pointers & verbal crutches?",
      back: "Q&A: (1) Repeat the question, (2) Reflect briefly before speaking, (3) Restate/clarify if vague, (4) Project a composite Q&A slide of miniature key figures. Flash laser pointers briefly (never swirl); replace 'uh'/'you know' with deliberate silence.",
      hint: "Repeat, Reflect, Restate, Composite Slide."
    },

    // Lec 7 (3)
    {
      id: "trw-f31",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "What are the characteristics of a workplace memo and its 4 standard header fields?",
      back: "Internal organizational communication, fairly formal, permanent record, company-specific format. Header fields: To, From, Re (subject), Date.",
      hint: "T-F-R-D + permanent internal record."
    },
    {
      id: "trw-f32",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "What are the 4 body sections of a Summary/Analysis Memo?",
      back: "1. Introduction (why written), 2. Summary (main ideas of the document), 3. Analysis (evaluation & connection to concepts), 4. Recommendation (suggested action).",
      hint: "I-S-A-R."
    },
    {
      id: "trw-f33",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "How did the Fallingwater case study (Lec 7) apply Joel Arthur Barker's 3 paradigm concepts?",
      back: "1. Following established paradigms: original 1937 engineers misapplied cantilever load rules. 2. Paradigms define rules/boundaries: shared principles let Silman's team audit original blueprints. 3. Paradigm shifts: NO new paradigm was needed — established principles + computer analysis produced the post-tensioning fix.",
      hint: "No paradigm shift needed — post-tensioning fixed cantilever stress."
    }
  ],
  mockExam: {
    title: "Technical Report Writing — Full Mock Final Exam",
    durationMinutes: 90,
    totalMarks: 60,
    instructions:
      "Answer all sections. Follow strict SI units, punctuation, abbreviation, memo, proposal, and report conventions taught in lectures.",
    sections: [
      {
        name: "Section A: Rules, Units & Objective (Easy)",
        difficulty: "easy",
        marks: 20,
        mcqIds: [
          "trw-q1",
          "trw-q2",
          "trw-q3",
          "trw-q5",
          "trw-q6",
          "trw-q8",
          "trw-q11",
          "trw-q12",
          "trw-q20",
          "trw-q30",
          "trw-q45",
          "trw-q51"
        ],
        writtenIds: ["trw-wr1", "trw-wr4"]
      },
      {
        name: "Section B: Error Correction & Document Components (Medium)",
        difficulty: "medium",
        marks: 20,
        mcqIds: [
          "trw-q9",
          "trw-q10",
          "trw-q14",
          "trw-q15",
          "trw-q17",
          "trw-q19",
          "trw-q26",
          "trw-q33",
          "trw-q40",
          "trw-q49"
        ],
        writtenIds: ["trw-wr6", "trw-wr12"]
      },
      {
        name: "Section C: Full Drafting — Memo, Proposal & Technical Spec (Hard)",
        difficulty: "hard",
        marks: 20,
        mcqIds: [
          "trw-q18",
          "trw-q37",
          "trw-q38",
          "trw-q41",
          "trw-q47",
          "trw-q53"
        ],
        writtenIds: ["trw-wr11", "trw-wr14"]
      }
    ]
  }
};
