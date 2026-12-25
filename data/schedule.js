window.EXAM_SCHEDULE = {
  termTitle: "Level 3 — First Term Finals",
  startDate: "2026-12-24",
  endDate: "2027-01-17",
  courseOrder: [
    "cloud-computing",
    "modern-regression",
    "machine-learning",
    "number-theory",
    "cryptography",
    "technical-report-writing"
  ],
  exams: [
    { courseId: "cloud-computing", date: "2026-12-27", label: "Cloud Computing" },
    { courseId: "modern-regression", date: "2026-12-31", label: "Modern Regression" },
    { courseId: "machine-learning", date: "2027-01-04", label: "Machine Learning" },
    { courseId: "number-theory", date: "2027-01-11", label: "Number Theory" },
    { courseId: "cryptography", date: "2027-01-14", label: "Cryptography" },
    { courseId: "technical-report-writing", date: "2027-01-17", label: "Technical Report Writing" }
  ],
  days: [
    {
      date: "2026-12-24",
      focusCourseId: "cloud-computing",
      phase: "Cloud Computing Sprint (Day 1/3)",
      tasks: [
        "Master Roadmap Easy + Medium topics for Lec 1–5 (fundamentals, service & deployment models, providers, scenarios).",
        "Drill all real Sheet 1 & Sheet 2 MCQs until accuracy hits 90%+.",
        "Review Flashcards for Lec 1–5."
      ]
    },
    {
      date: "2026-12-25",
      focusCourseId: "cloud-computing",
      phase: "Cloud Computing Sprint (Day 2/3)",
      tasks: [
        "Master Roadmap + Lecture Notes for Lec 6–10 (redundancy math, virtualization, containers, microservices, cloud security).",
        "Work through every Lecture 6 redundancy & sizing walkthrough on paper without peeking.",
        "Review Sections & Labs (CC - Lab 1..4 Azure VM/VMSS/IIS/LB + Sheet 1 & 2 Solutions) and complete Predicted MCQs."
      ]
    },
    {
      date: "2026-12-26",
      focusCourseId: "cloud-computing",
      phase: "Cloud Computing Final Polish",
      tasks: [
        "Take the timed Cloud Computing Mock Exam (90 min) under exam conditions.",
        "Retry every missed MCQ and re-write any weak Written rubric items.",
        "Final 30-min Flashcard sweep before sleep — protect rest for exam morning."
      ]
    },
    {
      date: "2026-12-27",
      focusCourseId: "cloud-computing",
      isExamDay: true,
      examCourseId: "cloud-computing",
      phase: "EXAM DAY: Cloud Computing + MR Kickoff",
      tasks: [
        "Morning: Cloud Computing Final Exam.",
        "After a 2-hour break: Read Modern Regression Roadmap (Easy topics, Lec 1–3 OLS foundations).",
        "Warm up with 15 Modern Regression flashcards."
      ]
    },
    {
      date: "2026-12-28",
      focusCourseId: "modern-regression",
      phase: "Modern Regression Deep Dive (Day 1/3)",
      tasks: [
        "Cover Lec 1–3 & Chapter 4 in Roadmap (OLS matrix form, Gauss-Markov, inference, ANOVA, diagnostics).",
        "Practice the first 5 Proof & Derivation walkthroughs step-by-step on paper.",
        "Solve Assignment 1–2 written drills and Lec 1–4 MCQs."
      ]
    },
    {
      date: "2026-12-29",
      focusCourseId: "modern-regression",
      phase: "Modern Regression Deep Dive (Day 2/3)",
      tasks: [
        "Cover Lec 5–7 & MR Revision in Roadmap.",
        "Practice remaining Proofs & Numericals walkthroughs (Assignments 2–3, Sections 1–4) using Hide Steps mode.",
        "Complete full Modern Regression MCQ bank and retry misses."
      ]
    },
    {
      date: "2026-12-30",
      focusCourseId: "modern-regression",
      phase: "Modern Regression Final Polish",
      tasks: [
        "Take the timed Modern Regression Mock Exam (120 min) — write proofs fully on paper.",
        "Review every missed assumption/condition in proofs and formula flashcards.",
        "Light pass on MR Revision traps before rest."
      ]
    },
    {
      date: "2026-12-31",
      focusCourseId: "modern-regression",
      isExamDay: true,
      examCourseId: "modern-regression",
      phase: "EXAM DAY: Modern Regression + ML Kickoff",
      tasks: [
        "Exam: Modern Regression.",
        "Evening recovery: Skim Machine Learning Roadmap Easy topics (Lec 1–3) and past MCQ bank 1–2."
      ]
    },
    {
      date: "2027-01-01",
      focusCourseId: "machine-learning",
      phase: "Machine Learning Core (Day 1/3)",
      tasks: [
        "Master ML Roadmap Lec 1–4 (supervised models, loss, gradient descent, evaluation, regularization).",
        "Complete all real past MCQs for Lectures 1–4.",
        "Work through the first 5 ML numerical & derivation walkthroughs."
      ]
    },
    {
      date: "2027-01-02",
      focusCourseId: "machine-learning",
      phase: "Machine Learning Advanced (Day 2/3)",
      tasks: [
        "Master ML Roadmap Lec 5–7 (pay extra focus to Lec 6 & 7 which lack past MCQ sheets).",
        "Complete Past Lec 5 MCQs + all Predicted Lec 6–7 MCQs.",
        "Work through remaining numerical walkthroughs + 10 Written comparison/derivation drills."
      ]
    },
    {
      date: "2027-01-03",
      focusCourseId: "machine-learning",
      phase: "Machine Learning Final Polish",
      tasks: [
        "Take the timed Machine Learning Mock Exam (120 min).",
        "Retry all missed MCQs and review formula & metric flashcards.",
        "Quick sanity check on algorithm assumptions & edge cases."
      ]
    },
    {
      date: "2027-01-04",
      focusCourseId: "machine-learning",
      isExamDay: true,
      examCourseId: "machine-learning",
      phase: "EXAM DAY: Machine Learning",
      tasks: [
        "Exam: Machine Learning.",
        "Rest and reset — you have a full 6-day runway for Number Theory (plus early prep buffer)."
      ]
    },
    {
      date: "2027-01-05",
      focusCourseId: "number-theory",
      phase: "Number Theory Foundations (Day 1/6)",
      tasks: [
        "Master NT Roadmap Lec 1–2 (divisibility, division algorithm, GCD, Euclidean algorithm, Bézout).",
        "Work through first 4 NT Proof & Algorithm walkthroughs on paper.",
        "Do Lec 1–2 items in NT MCQ bank & Written Questions."
      ]
    },
    {
      date: "2027-01-06",
      focusCourseId: "number-theory",
      phase: "Number Theory Primes & Congruences (Day 2/6)",
      tasks: [
        "Master NT Roadmap Lec 3–4 (primes, Fundamental Theorem of Arithmetic, congruences, linear congruences).",
        "Practice walkthroughs 5–8 using step-by-step reveal.",
        "Drill Lec 3–4 MCQs and Written proof questions."
      ]
    },
    {
      date: "2027-01-07",
      focusCourseId: "number-theory",
      phase: "Number Theory Core Theorems (Day 3/6)",
      tasks: [
        "Master NT Roadmap Lec 5–6 (including scanned Lecture 6 material!).",
        "Practice walkthroughs 9–11 (Fermat, Euler, Wilson, CRT, or Lec 6 theorems).",
        "Drill Flashcards for theorem hypotheses & edge conditions."
      ]
    },
    {
      date: "2027-01-08",
      focusCourseId: "number-theory",
      phase: "Number Theory Advanced Topics (Day 4/6)",
      tasks: [
        "Master NT Roadmap Lec 7–8 and all remaining Walkthroughs.",
        "Complete the entire NT MCQs PDF set + Written Questions PDF drills.",
        "Optional 45-min early preview: Cryptography Lec 1–2 (shares modular math with NT!)."
      ]
    },
    {
      date: "2027-01-09",
      focusCourseId: "number-theory",
      phase: "Number Theory Proof Intensive (Day 5/6)",
      tasks: [
        "Re-prove every Hard theorem walkthrough from memory without hints.",
        "Retry all missed NT MCQs and self-grade every Written proof.",
        "Optional 45-min early preview: Cryptography Lec 3–4 classical ciphers."
      ]
    },
    {
      date: "2027-01-10",
      focusCourseId: "number-theory",
      phase: "Number Theory Final Polish (Day 6/6)",
      tasks: [
        "Take the timed Number Theory Mock Exam (120 min).",
        "Review every theorem statement, counterexample, and proof trap in Flashcards.",
        "Rest early for exam day."
      ]
    },
    {
      date: "2027-01-11",
      focusCourseId: "number-theory",
      isExamDay: true,
      examCourseId: "number-theory",
      phase: "EXAM DAY: Number Theory + Crypto Kickoff",
      tasks: [
        "Exam: Number Theory.",
        "Evening: Kick off Cryptography Roadmap Easy topics (Lec 1–3 classical & substitution/transposition ciphers)."
      ]
    },
    {
      date: "2027-01-12",
      focusCourseId: "cryptography",
      phase: "Cryptography Sprint (Day 1/2)",
      tasks: [
        "Master Cryptography Roadmap Lec 1–5 + Labs 1–4 + Section 5.",
        "Hand-calculate the first 6 Cipher Encryption/Decryption walkthroughs (check every mod 26 / bit step).",
        "Complete first 25 Cryptography MCQs + 8 Written problems."
      ]
    },
    {
      date: "2027-01-13",
      focusCourseId: "cryptography",
      phase: "Cryptography Final Polish (Day 2/2)",
      tasks: [
        "Master Cryptography Roadmap Lec 6–7 and remaining Walkthroughs.",
        "Take the timed Cryptography Mock Exam (120 min).",
        "Retry all missed MCQs and sweep cipher formula & attack flashcards."
      ]
    },
    {
      date: "2027-01-14",
      focusCourseId: "cryptography",
      isExamDay: true,
      examCourseId: "cryptography",
      phase: "EXAM DAY: Cryptography + TRW Kickoff",
      tasks: [
        "Exam: Cryptography.",
        "Evening: Read Technical Report Writing Roadmap Easy topics (Lec 1–2 SI numbers, units, symbols, punctuation)."
      ]
    },
    {
      date: "2027-01-15",
      focusCourseId: "technical-report-writing",
      phase: "Technical Report Writing Sprint (Day 1/2)",
      tasks: [
        "Master TRW Roadmap Lec 1–7 (units, punctuation, proposals, technical specs, reports, oral presentations, memos).",
        "Drill ALL Question Bank MCQs and fix-the-error exercises.",
        "Study all Template & Rewrite Walkthroughs (Memo, Proposal, Spec, Report)."
      ]
    },
    {
      date: "2027-01-16",
      focusCourseId: "technical-report-writing",
      phase: "Technical Report Writing Final Polish",
      tasks: [
        "Take the timed Technical Report Writing Mock Exam (90 min) — practice drafting a full Memo & Proposal outline.",
        "Retry every missed Question Bank MCQ and review SI/punctuation trap flashcards.",
        "Final stretch — sleep well!"
      ]
    },
    {
      date: "2027-01-17",
      focusCourseId: "technical-report-writing",
      isExamDay: true,
      examCourseId: "technical-report-writing",
      phase: "FINAL EXAM DAY: Technical Report Writing",
      tasks: [
        "Final Exam: Technical Report Writing.",
        "Term 1 Complete! Celebrate and archive your final Readiness snapshot."
      ]
    }
  ]
};
