window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["number-theory"] = {
  id: "number-theory",
  code: "NT",
  name: "Number Theory",
  examDate: "2027-01-11",
  accent: "#C2410C",
  examFormat: "MCQ + Written + Theorems & Formal Proofs",
  hasProofs: true,
  overview:
    "Complete Level 3 Term 1 Elementary Number Theory (BS 208) exam module covering Divisibility & the Division Algorithm, Greatest Common Divisor (GCD), Euclidean Algorithm, Bézout's Identity & LCM, Linear Diophantine Equations, Prime Numbers, the Fundamental Theorem of Arithmetic & Goldbach's Conjecture, Euler's Totient Function, Theory of Congruences, Linear Congruences, Chinese Remainder Theorem (CRT), Fermat's Little Theorem & Euler's Theorem, Distribution of Primes, the Möbius Function, Möbius Inversion & Twin Primes, and Public-Key Cryptography (RSA Encryption). Grounded in all 8 lectures (including Lecture 6), Sections 1–5, the 104-question MCQ bank, and the Written Question bank.",
  sources: [
    "NT - Lecture 1.pdf",
    "NT - Lecture 2.pdf",
    "NT - Lecture 3.pdf",
    "NT - Lecture 4.pdf",
    "NT - Lecture 5.pdf",
    "NT - Lecture 6.pdf",
    "NT - Lecture 7.pdf",
    "NT - Lecture 8.pdf",
    "NT - Section 1.pdf",
    "NT - Section 2.pdf",
    "NT - Section 3.pdf",
    "NT - Section 4.pdf",
    "NT - Section 5.pdf",
    "NT - MCQs.pdf",
    "NT - Written Questions.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Theory of Divisibility & The Division Algorithm",
      source: "NT - Lecture 1.pdf",
      weight: "Core",
      summary:
        "Definition of divisibility ($a \\mid b \\iff b = ka$), transitivity, addition, multiplication, and linear combination properties, the Division Algorithm ($a = dq + r$, $0 \\le r < d$) including negative dividends, parity and squares modulo 4, and proof strategies by cases."
    },
    {
      id: "lec-2",
      number: 2,
      title: "Greatest Common Divisor (GCD), Euclidean Algorithm, Bézout & LCM",
      source: "NT - Lecture 2.pdf",
      weight: "Core",
      summary:
        "Formal GCD definition, Bézout's representation ($\\gcd(a,b) = ax + by$), relative primality, Euclid's Lemma ($a \\mid bc$ and $\\gcd(a,b)=1 \\implies a \\mid c$), GCD characterization (Theorem 2.6), scaling (Theorem 2.7), Euclidean Algorithm with backward substitution, and LCM identity $\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b) = ab$."
    },
    {
      id: "lec-3",
      number: 3,
      title: "Linear Diophantine Equations",
      source: "NT - Lecture 3.pdf",
      weight: "High",
      summary:
        "Linear Diophantine equations $ax + by = c$ over $\\mathbb{Z}$, solvability criterion ($\\gcd(a,b) \\mid c$), finding a particular solution $(x_0, y_0)$ via the Extended Euclidean Algorithm, generating all integer solutions $x = x_0 + (b/d)t$, $y = y_0 - (a/d)t$, and integer word problems."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Fundamental Theorem of Arithmetic, Primes & Goldbach's Conjecture",
      source: "NT - Lecture 4.pdf",
      weight: "Core",
      summary:
        "Prime vs. composite vs. neither ($1$), prime Euclid's Lemma ($p \\mid ab \\implies p \\mid a$ or $p \\mid b$), Fundamental Theorem of Arithmetic (unique canonical factorization), trial division bound $\\sqrt{n}$, GCD/LCM via prime exponents, perfect squares vs. square-free integers, Mersenne primes ($2^k-1$), and Goldbach's Conjecture."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Euler's Totient Function $\\phi(n)$",
      source: "NT - Lecture 5.pdf",
      weight: "Core",
      summary:
        "Definition of $\\phi(n)$ counting coprime integers $1 \\le k \\le n$, prime formula $\\phi(p) = p-1$, prime-power formula $\\phi(p^a) = p^a - p^{a-1}$, general product formula $\\phi(n) = n\\prod_{p\\mid n}(1 - 1/p)$, multiplicativity for $\\gcd(m,n)=1$, and proofs of $\\phi(n)=1$ and even parity for $n>2$."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Theory of Congruences, CRT, Fermat's Little Theorem & Euler's Theorem",
      source: "NT - Lecture 6.pdf",
      weight: "Core",
      summary:
        "Congruence relation $a \\equiv b \\pmod m$, arithmetic and cancellation rules, last digits and divisibility by 9, linear congruences $ax \\equiv b \\pmod m$ (existence and $g$ solutions), modular inverses via Extended Euclid, Chinese Remainder Theorem (CRT), Fermat's Little Theorem, and Euler's Theorem."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Distribution of Primes, Möbius Function $\\mu(n)$ & Twin Primes",
      source: "NT - Lecture 7.pdf",
      weight: "High",
      summary:
        "Sieve of Eratosthenes, prime counting function $\\pi(x)$ and Prime Number Theorem ($\\pi(x) \\sim x/\\ln x$), Möbius function $\\mu(n)$, multiplicativity and divisor-sum identity $\\sum_{d\\mid n}\\mu(d) = 0$ ($n>1$), Mertens function $M(x)$, Möbius Inversion Formula, squarefree counting $Q(x)$, and Twin Primes."
    },
    {
      id: "lec-8",
      number: 8,
      title: "Public-Key Cryptography & RSA Encryption",
      source: "NT - Lecture 8.pdf",
      weight: "High",
      summary:
        "Key-distribution problem ($n(n-1)/2$ symmetric keys vs. $n$ key pairs), modular inverse and fast modular exponentiation (Square-and-Multiply), RSA trapdoor and 4-step key generation, encryption $C = M^e \\bmod n$, decryption $M = C^d \\bmod n$, and 3-line correctness proof via Euler's Theorem."
    }
  ],

  roadmap: [
    // ==================== EASY (7 ITEMS) ====================
    {
      id: "nt-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Definition of Divisibility & Fundamental Properties",
      frequency: "Lec 1, Sec 1, MCQs Q1–Q4 & Written W1, W3, W4, W9",
      keyPoints: [
        "Definition: For integers $a, b$ ($a \\neq 0$), $a \\mid b$ iff there exists $k \\in \\mathbb{Z}$ such that $b = ka$.",
        "Every nonzero integer divides $0$: $a \\mid 0$ because $0 = a \\cdot 0$ (so $7 \\mid 0$ is TRUE; $7 \\nmid 0$ is FALSE).",
        "Negative divisors are valid: $-4 \\mid 20$ because $20 = (-4)(-5)$ with $k = -5 \\in \\mathbb{Z}$.",
        "Transitivity: $a \\mid b$ and $b \\mid c \\implies a \\mid c$.",
        "Linear Combinations: If $a \\mid b$ and $a \\mid c$, then $a \\mid (mb + nc)$ for ALL integers $m, n$ (covers $b+c$, $b-c$, $3b-5c$)."
      ],
      examTrap:
        "Writing $a = bk$ instead of $b = ak$ when translating $a \\mid b$, or thinking $7 \\nmid 0$. Also $a \\mid (b+c)$ alone does NOT imply $a \\mid b$ (e.g., $3 \\mid (1+2)$).",
      memoryHook:
        "'a divides b' puts b on the left: $b = a \\cdot k$. Immediately replace every vertical bar with an equation!"
    },
    {
      id: "nt-r2",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "numerical",
      title: "The Division Algorithm ($a = dq + r$) & Negative Dividends",
      frequency: "Lec 1, Sec 1, MCQs Q5–Q7 & Written W2",
      keyPoints: [
        "For any integer $a$ and positive integer $d > 0$, there exist UNIQUE integers $q$ (quotient) and $r$ (remainder) with $a = dq + r$ and $0 \\le r < d$.",
        "The remainder $r$ is ALWAYS non-negative and strictly less than $d$ (never $r < 0$ and never $r = d$).",
        "For negative $a$, round the quotient $q = \\lfloor a/d \\rfloor$ DOWN (more negative) so $r = a - dq \\ge 0$.",
        "Lecture & Section benchmarks: $-11 = 3(-4) + 1$; $-994 = 4(-249) + 2$; $-29 = 6(-5) + 1$; $-128 = 3(-43) + 1$; $-725 = 6(-121) + 1$."
      ],
      examTrap:
        "Calculator truncation trap: $-11 \\div 3 = -3.66\\ldots$, giving the WRONG pair $q = -3, r = -2$. Always step $q$ down by 1 for negative non-multiples so $r \\ge 0$.",
      memoryHook:
        "Negative dividend? Push $q$ one step more negative so $dq \\le a$, then $r = a - dq$ pops out positive!"
    },
    {
      id: "nt-r3",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "numerical",
      title: "GCD Basics, Relative Primality & the GCD–LCM Identity",
      frequency: "Lec 2, Sec 2–3, MCQs Q10–Q20, Q25–Q31 & Written W13",
      keyPoints: [
        "$d = \\gcd(a,b)$ is always POSITIVE (for $a,b$ not both zero): $\\gcd(-a,-b) = \\gcd(-a,b) = \\gcd(|a|,|b|)$.",
        "Zero rule: $\\gcd(0, b) = |b|$ for $b \\neq 0$ (e.g., $\\gcd(0, -17) = 17$, $\\gcd(0, 81) = 81$).",
        "Relatively prime (coprime): $\\gcd(a,b) = 1$. Neither number needs to be prime (e.g., $\\gcd(9,16)=1$, $\\gcd(27,40)=1$, $\\gcd(n,n+1)=1$).",
        "Scaling (Theorem 2.7): $\\gcd(ka, kb) = |k|\\gcd(a,b)$. Dividing out the GCD leaves coprimes: $\\gcd(a/d, b/d) = 1$.",
        "LCM formula for positive $a, b$: $\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = ab$, so $\\operatorname{lcm}(a,b) = \\frac{ab}{\\gcd(a,b)}$."
      ],
      examTrap:
        "Returning a negative GCD like $\\gcd(0,-17) = -17$, or forgetting that $\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b) = ab$ applies to TWO positive integers (not three!).",
      memoryHook:
        "GCD is always Positive; divide out $d$ to get coprime $1$; Product = GCD $\\times$ LCM."
    },
    {
      id: "nt-r4",
      difficulty: "easy",
      lectureId: "lec-4",
      type: "theory",
      title: "Primes, Composites, Fundamental Theorem of Arithmetic & $\\sqrt{n}$ Bound",
      frequency: "Lec 4, Sec 4, MCQs Q55–Q59, Q64–Q71 & Written W17, W18",
      keyPoints: [
        "A prime $p > 1$ has exactly TWO positive divisors: $1$ and $p$. A composite $n > 1$ has more than two. The integer $1$ is NEITHER prime nor composite.",
        "$2$ is the ONLY even prime; every prime $p > 2$ is odd.",
        "Fundamental Theorem of Arithmetic: every integer $n > 1$ factors UNIQUELY (apart from order) into canonical form $n = p_1^{k_1} p_2^{k_2} \\cdots p_r^{k_r}$ with $p_1 < p_2 < \\cdots < p_r$.",
        "Trial Division Bound: to test whether $n$ is prime, test only primes $p \\le \\sqrt{n}$ (e.g., for $389$, test primes $\\le 19$; for $1009$, test primes $\\le 31$).",
        "Classic deceptive composites from Lectures & Sections: $51 = 3\\cdot 17$, $91 = 7\\cdot 13$, $111 = 3\\cdot 37$, $119 = 7\\cdot 17$, $133 = 7\\cdot 19$, $221 = 13\\cdot 17$."
      ],
      examTrap:
        "Calling $1$ a prime, or assuming $91, 119, 133, 221$ are prime without checking $7$ and $13$.",
      memoryHook:
        "1 has only 1 divisor (needs 2 to be prime!). Test primes only up to $\\lfloor\\sqrt{n}\\rfloor$."
    },
    {
      id: "nt-r5",
      difficulty: "easy",
      lectureId: "lec-5",
      type: "numerical",
      title: "Euler's Totient Function $\\phi(n)$: Definition & Core Formulas",
      frequency: "Lec 5, Sec 5, MCQs Q80–Q100 & Written W25, W27, W32",
      keyPoints: [
        "Definition: $\\phi(n)$ is the count of integers $k$ with $1 \\le k \\le n$ and $\\gcd(k,n) = 1$. Base case: $\\phi(1) = 1$.",
        "Prime formula: $\\phi(p) = p - 1$ (and conversely for $n > 1$, $\\phi(n) = n - 1 \\iff n$ is prime).",
        "Prime-power formula: $\\phi(p^a) = p^a - p^{a-1} = p^{a-1}(p-1)$ (e.g., $\\phi(2^k) = 2^{k-1}$, $\\phi(7^3) = 343 - 49 = 294$).",
        "General product formula: $\\phi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)$ where $p$ runs over DISTINCT prime divisors of $n$ ONLY ONCE.",
        "Complement count: integers in $1 \\dots n$ NOT coprime to $n$ equals $n - \\phi(n)$ (e.g., $30 - \\phi(30) = 30 - 8 = 22$)."
      ],
      examTrap:
        "Repeating $(1 - 1/p)$ for the exponent multiplicity (e.g., for $144 = 2^4\\cdot 3^2$, using $(1/2)^4(2/3)^2$ gives $4$ instead of the true $48$). Also confusing $\\phi(n)$ with the divisor count $\\tau(n)$.",
      memoryHook:
        "Factor $n$, pick each DISTINCT prime ONCE, multiply $n \\cdot \\frac{p-1}{p}$!"
    },
    {
      id: "nt-r6",
      difficulty: "easy",
      lectureId: "lec-6",
      type: "theory",
      title: "Congruences ($a \\equiv b \\pmod m$): Definition, Arithmetic & Cancellation",
      frequency: "Lec 6 (Slides 3–5)",
      keyPoints: [
        "Definition: $a \\equiv b \\pmod m \\iff m \\mid (a - b)$ (equivalently, $a$ and $b$ have the same remainder when divided by $m$).",
        "Congruence modulo $m$ is an equivalence relation: reflexive ($a \\equiv a$), symmetric ($a \\equiv b \\implies b \\equiv a$), and transitive ($a \\equiv b, b \\equiv c \\implies a \\equiv c$).",
        "Arithmetic preservation: if $a \\equiv b$ and $c \\equiv d \\pmod m$, then $a+c \\equiv b+d$, $ac \\equiv bd$, and $a^k \\equiv b^k \\pmod m$.",
        "General Cancellation Law: $ac \\equiv bc \\pmod m \\implies a \\equiv b \\pmod{\\frac{m}{\\gcd(c,m)}}$. You may cancel $c$ keeping modulus $m$ ONLY when $\\gcd(c,m)=1$.",
        "Divisibility by 9 rule: $10 \\equiv 1 \\pmod 9 \\implies 10^k \\equiv 1 \\pmod 9$, so any base-10 integer is congruent mod 9 to the sum of its digits (e.g., $4527 \\equiv 4+5+2+7 = 18 \\equiv 0 \\pmod 9$)."
      ],
      examTrap:
        "Cancelling a factor $c$ directly without dividing the modulus by $\\gcd(c,m)$ (e.g., $2\\cdot 3 \\equiv 2\\cdot 6 \\pmod 6$ does NOT mean $3 \\equiv 6 \\pmod 6$, only $3 \\equiv 6 \\pmod 3$).",
      memoryHook:
        "Add, multiply, and raise powers freely; when dividing by $c$, divide the modulus by $\\gcd(c,m)$!"
    },
    {
      id: "nt-r7",
      difficulty: "easy",
      lectureId: "lec-7",
      type: "comparison",
      title: "Sieve of Eratosthenes, Prime Counting $\\pi(x)$, PNT & Twin Primes",
      frequency: "Lec 7 (Slides 3–4, 11)",
      keyPoints: [
        "Sieve of Eratosthenes: list $2 \\dots N$, cross out multiples of each prime $p \\le \\sqrt{N}$; all uncrossed numbers are prime (for $N=50$, sieve by $2, 3, 5, 7 \\implies \\pi(50) = 15$).",
        "Prime counting function $\\pi(x) = $ number of primes $\\le x$: $\\pi(10)=4$, $\\pi(30)=10$, $\\pi(50)=15$, $\\pi(100)=25$, $\\pi(1000)=168$, $\\pi(10^6)=78{,}498$.",
        "Prime Number Theorem (PNT): $\\pi(x) \\sim \\frac{x}{\\ln x}$ as $x \\to \\infty$ (ratio $\\pi(x)/(x/\\ln x) \\to 1$).",
        "Twin Primes: pairs of primes $(p, p+2)$. Twin Prime Conjecture (unproved): there are infinitely many twin prime pairs.",
        "All 8 twin prime pairs below 100: $(3,5), (5,7), (11,13), (17,19), (29,31), (41,43), (59,61), (71,73)$."
      ],
      comparisonTable: {
        headers: ["$x$", "Exact $\\pi(x)$", "PNT Approx. $x/\\ln x$", "Ratio $\\pi(x)/(x/\\ln x)$"],
        rows: [
          ["$10$", "$4$", "$4.34$", "$0.92$"],
          ["$100$", "$25$", "$21.7$", "$1.15$"],
          ["$1{,}000$", "$168$", "$144.8$", "$1.16$"],
          ["$10^6$", "$78{,}498$", "$72{,}382$", "$1.08$"]
        ]
      },
      examTrap:
        "Forgetting $(5,7)$ or including $(89,91)$ in twin primes below 100 — $91 = 7\\cdot 13$ is composite! Also note $(3,5,7)$ is the only prime triplet of gaps 2.",
      memoryHook:
        "Primes to 30/50/100 = 10 / 15 / 25; Twin pairs below 100 = 8 pairs."
    },

    // ==================== MEDIUM (7 ITEMS) ====================
    {
      id: "nt-r8",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "numerical",
      title: "Euclidean Algorithm & Backward Substitution for Bézout Coefficients",
      frequency: "Lec 2, Sec 2, MCQs Q21–Q23 & Written W10, W14",
      keyPoints: [
        "Key Lemma: if $a = qb + r$, then $\\gcd(a,b) = \\gcd(b,r)$ because any common divisor of $a, b$ divides $r = a - qb$, and vice versa.",
        "Algorithm: repeatedly divide $a = q_1 b + r_1$, $b = q_2 r_1 + r_2$, $\\dots$ until remainder $0$; the LAST NONZERO REMAINDER is $\\gcd(a,b)$.",
        "Worst case for number of steps: consecutive Fibonacci numbers (e.g., $\\gcd(34,21)$ takes 7 divisions, since all quotients equal $1$ until the end).",
        "Bézout's Theorem (Theorem 2.3): $\\gcd(a,b) = ax + by$ for some integers $x, y$ (not unique!). Find $(x,y)$ by expressing each remainder from the bottom up and substituting backward.",
        "Always check your final $(x,y)$ by plugging back into $ax + by$ — it must equal $\\gcd(a,b)$ with the exact right signs!"
      ],
      examTrap:
        "Dropping a minus sign during back-substitution (e.g., forgetting to distribute $-3(272 - 2\\cdot 119) = -3\\cdot 272 + 6\\cdot 119$) or swapping $x$ and $y$ when $b > a$.",
      memoryHook:
        "Forward: divide until $r=0$, grab the last nonzero $r$. Backward: peel off remainders one by one, combining like terms at every line!"
    },
    {
      id: "nt-r9",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "numerical",
      title: "Linear Diophantine Equations ($ax + by = c$): Solvability & General Solution",
      frequency: "Lec 3, Sec 3, MCQs Q32–Q54 & Written W15, W16",
      keyPoints: [
        "Solvability Theorem (FIRST TEST!): $ax + by = c$ has integer solutions iff $d = \\gcd(a,b)$ divides $c$. If $d \\nmid c$, STOP — no integer solutions exist.",
        "Particular solution: find $a u + b v = d$ via Extended Euclid, then multiply by $c/d$ to get $x_0 = u(c/d)$, $y_0 = v(c/d)$ (or divide the equation by $d$ first!).",
        "General solution (infinitely many when $d \\mid c$): $x = x_0 + \\frac{b}{d}t$, $y = y_0 - \\frac{a}{d}t$ for all $t \\in \\mathbb{Z}$.",
        "Notice the OPPOSITE signs on the parameter $t$ (one $+$, one $-$) so that $a(b/d)t + b(-a/d)t = 0$.",
        "Positive-solution problems (e.g., MCQ Q42 & Fruit problem): set $x > 0$ and $y > 0$ (or $\\ge 0$ if zero allowed) to bound the integer values of $t$."
      ],
      examTrap:
        "Using $x = x_0 + bt$ instead of $x_0 + (b/d)t$ (misses solutions when $d > 1$!), or writing the SAME sign for both $t$-terms (watch out: Section 3 p.8 had a slip writing $+35t$ instead of $-35t$!).",
      memoryHook:
        "Check $d \\mid c$ first! Then $x$ steps by $+b/d$ and $y$ steps by $-a/d$ (opposite coefficients, opposite signs)."
    },
    {
      id: "nt-r10",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "comparison",
      title: "Prime Exponents for GCD/LCM, Squares vs. Square-Free & Goldbach",
      frequency: "Lec 4, Sec 4, MCQs Q60–Q63, Q72–Q79 & Written W19, W22, W24",
      keyPoints: [
        "Given $a = \\prod p_i^{\\alpha_i}$ and $b = \\prod p_i^{\\beta_i}$ (allowing exponent $0$), $\\gcd(a,b) = \\prod p_i^{\\min(\\alpha_i, \\beta_i)}$ and $\\operatorname{lcm}(a,b) = \\prod p_i^{\\max(\\alpha_i, \\beta_i)}$.",
        "Perfect square: EVERY exponent in canonical form is EVEN (e.g., $1764 = 2^2\\cdot 3^2\\cdot 7^2 = 42^2$). To make $360 = 2^3\\cdot 3^2\\cdot 5$ a square, multiply by $k = 2\\cdot 5 = 10$.",
        "Square-free: NO prime exponent exceeds $1$ (no $p^2$ divides $n$; e.g., $30 = 2\\cdot 3\\cdot 5$, $210 = 2\\cdot 3\\cdot 5\\cdot 7$).",
        "Primes dividing $N!$: every prime $p \\le N$ divides $N!$, and no prime $p > N$ divides $N!$ (e.g., $100!$ has $\\pi(100) = 25$ distinct prime factors).",
        "Goldbach's Conjecture (OPEN / UNPROVED): every even integer $> 2$ is a sum of two primes. Computational verification supports it but is NOT a proof."
      ],
      comparisonTable: {
        headers: ["Property", "Canonical Exponent Rule", "Example", "Non-Example"],
        rows: [
          ["Perfect Square", "Every $k_i$ is even ($2 \\mid k_i$)", "$144 = 2^4\\cdot 3^2$, $1764 = 2^2\\cdot 3^2\\cdot 7^2$", "$360 = 2^3\\cdot 3^2\\cdot 5$"],
          ["Square-Free", "Every $k_i = 1$ (no $p^2 \\mid n$)", "$30 = 2\\cdot 3\\cdot 5$, $210 = 2\\cdot 3\\cdot 5\\cdot 7$", "$60 = 2^2\\cdot 3\\cdot 5$"],
          ["GCD via Primes", "$\\min(\\alpha_i, \\beta_i)$ for common primes", "$\\gcd(4725, 17460) = 3^2\\cdot 5 = 45$", "Using $\\max$ instead of $\\min$"],
          ["LCM via Primes", "$\\max(\\alpha_i, \\beta_i)$ for all primes", "$\\operatorname{lcm}(1980, 2520) = 2^3\\cdot 3^2\\cdot 5\\cdot 7\\cdot 11$", "Omitting unshared primes"]
        ]
      },
      examTrap:
        "In Goldbach representations, verify BOTH addends are prime! Watch out for $39 = 3\\cdot 13$, $51 = 3\\cdot 17$, $93 = 3\\cdot 31$ (these slipped into Section 4 notes — never write $11+39$ or $7+93$ as prime sums!). Also note Lec 4 slide 7 had a typo factoring $17460$; the true factorization is $2^2\\cdot 3^2\\cdot 5\\cdot 97$.",
      memoryHook:
        "GCD = MIN exponents; LCM = MAX exponents; Square = EVEN exponents; Square-free = ALL exponents 1."
    },
    {
      id: "nt-r11",
      difficulty: "medium",
      lectureId: "lec-5",
      type: "comparison",
      title: "Multiplicativity of $\\phi(n)$ & Coprime Decomposition",
      frequency: "Lec 5, Sec 5, MCQs Q95–Q96, Q101 & Written W28, W31",
      keyPoints: [
        "Multiplicativity: If $\\gcd(m,n) = 1$, then $\\phi(mn) = \\phi(m)\\phi(n)$.",
        "Fast mental computation: split $n$ into pairwise coprime prime powers, e.g., $\\phi(2^4\\cdot 3^3\\cdot 7) = \\phi(16)\\phi(27)\\phi(7) = 8\\cdot 18\\cdot 6 = 864$.",
        "RSA special case: for distinct primes $p, q$, $\\phi(pq) = (p-1)(q-1)$ (e.g., $\\phi(143) = \\phi(11)\\phi(13) = 10\\cdot 12 = 120$).",
        "Crucial Counterexample when $\\gcd(m,n) \\neq 1$: take $m = n = 3$; $\\phi(9) = 6 \\neq 4 = \\phi(3)\\phi(3)$ (or $m=n=2$: $\\phi(4)=2 \\neq 1 = \\phi(2)\\phi(2)$)."
      ],
      comparisonTable: {
        headers: ["Decomposition", "Coprime?", "Valid Formula", "Result"],
        rows: [
          ["$45 = 5 \\times 9$", "Yes ($\\gcd(5,9)=1$)", "$\\phi(5)\\phi(9) = 4 \\times 6$", "$24$"],
          ["$100 = 4 \\times 25$", "Yes ($\\gcd(4,25)=1$)", "$\\phi(2^2)\\phi(5^2) = 2 \\times 20$", "$40$"],
          ["$100 = 10 \\times 10$", "No ($\\gcd(10,10)=10$)", "$\\phi(10)\\phi(10) = 16 \\neq 40$", "INVALID"],
          ["$9 = 3 \\times 3$", "No ($\\gcd(3,3)=3$)", "$\\phi(3)\\phi(3) = 4 \\neq 6$", "INVALID"]
        ]
      },
      examTrap:
        "Assuming $\\phi(mn) = \\phi(m)\\phi(n)$ holds for ALL integers $m,n$ (MCQ/True-False favorite!). Always check $\\gcd(m,n) = 1$ first.",
      memoryHook:
        "Split into coprime prime-power islands; never split a prime power in half!"
    },
    {
      id: "nt-r12",
      difficulty: "medium",
      lectureId: "lec-6",
      type: "numerical",
      title: "Linear Congruences ($ax \\equiv b \\pmod m$) & Modular Inverses",
      frequency: "Lec 6 (Slides 6–9, 14) & Lec 8 (Slide 7)",
      keyPoints: [
        "Existence & Count: $ax \\equiv b \\pmod m$ is solvable iff $g = \\gcd(a,m)$ divides $b$. When $g \\mid b$, there are EXACTLY $g$ incongruent solutions modulo $m$.",
        "Case $g = 1$: $a$ has a unique modular inverse $a^{-1} \\pmod m$ (from $ax + my = 1$ via Extended Euclid), and the unique solution is $x \\equiv a^{-1} b \\pmod m$.",
        "Case $g > 1$ (with $g \\mid b$): divide $a, b, m$ ALL by $g$ to solve $(a/g)x \\equiv (b/g) \\pmod{m/g}$ for a unique $x_0 \\pmod{m/g}$, then list the $g$ solutions $x_0 + k(m/g)$ for $k = 0, 1, \\dots, g-1$.",
        "Lecture 6 benchmark: $6x \\equiv 9 \\pmod{15} \\implies g=3 \\mid 9 \\implies 2x \\equiv 3 \\pmod 5 \\implies x \\equiv 4 \\pmod 5 \\implies x \\equiv 4, 9, 14 \\pmod{15}$.",
        "Lecture 6 RSA inverse benchmark: $17^{-1} \\equiv -367 \\equiv 2753 \\pmod{3120}$."
      ],
      examTrap:
        "Stopping after finding only $x_0 = 4$ for $6x \\equiv 9 \\pmod{15}$ instead of listing ALL $g = 3$ solutions mod $15$ ($4, 9, 14$). Also forgetting to convert a negative Bézout coefficient (e.g., $-17 \\bmod 40 = 23$) into $[0, m-1]$.",
      memoryHook:
        "Check $g = \\gcd(a,m) \\mid b$; divide EVERYTHING by $g$; solve mod $m/g$; then add $m/g$ repeatedly to harvest all $g$ roots!"
    },
    {
      id: "nt-r13",
      difficulty: "medium",
      lectureId: "lec-7",
      type: "numerical",
      title: "Möbius Function $\\mu(n)$, Divisor Sum, Mertens $M(x)$ & Squarefree $Q(x)$",
      frequency: "Lec 7 (Slides 5–8, 10, 12)",
      keyPoints: [
        "Definition: $\\mu(1) = 1$; $\\mu(n) = 0$ if $n$ has a repeated prime factor ($p^2 \\mid n$); $\\mu(n) = (-1)^k$ if $n$ is a product of $k$ distinct primes.",
        "Multiplicativity: $\\mu(mn) = \\mu(m)\\mu(n)$ whenever $\\gcd(m,n) = 1$.",
        "Key Divisor-Sum Identity: $\\sum_{d \\mid n} \\mu(d) = 1$ if $n = 1$, and $0$ if $n > 1$ (e.g., for $n=12$: $1-1-1+0+1+0 = 0$).",
        "Mertens Function: $M(x) = \\sum_{n \\le x} \\mu(n)$ (running total; $M(10) = -1$). The Riemann Hypothesis is equivalent to $M(x) = O(x^{1/2+\\varepsilon})$ for every $\\varepsilon > 0$.",
        "Squarefree Counting Function: $Q(x) = \\sum_{d \\ge 1} \\mu(d)\\left\\lfloor \\frac{x}{d^2} \\right\\rfloor \\approx \\frac{6}{\\pi^2}x \\approx 0.608x$ (e.g., $Q(30) = 30 - 7 - 3 - 1 = 19$)."
      ],
      examTrap:
        "Forgetting $\\mu(1) = 1$ (treating $1$ as having $k=1$ prime factor) or including $d=4$ in $Q(30)$ when $\\mu(4) = 0$. Remember $d=6$ contributes $0$ once $d^2 > x$.",
      memoryHook:
        "Square factor $\\to 0$; even # distinct primes $\\to +1$; odd # distinct primes $\\to -1$; $\\mu(1)=+1$."
    },
    {
      id: "nt-r14",
      difficulty: "medium",
      lectureId: "lec-8",
      type: "comparison",
      title: "Key Distribution, Square-and-Multiply & RSA Key Generation",
      frequency: "Lec 8 (Slides 3–5, 8–10, 13)",
      keyPoints: [
        "Key Distribution Problem: for $n$ users, symmetric cryptography requires $K = \\frac{n(n-1)}{2}$ shared keys ($O(n^2)$: 6 users $\\to 15$, 100 users $\\to 4{,}950$), while public-key needs only $n$ key pairs ($O(n)$).",
        "Square-and-Multiply (Fast Modular Exponentiation): convert exponent $k$ to binary, square repeatedly mod $n$, and multiply powers matching 1-bits — runs in $O(\\log_2 k)$ steps.",
        "RSA 4-Step Key Generation: (1) Pick large secret primes $p, q$; (2) Compute $n = pq$ and $\\phi(n) = (p-1)(q-1)$; (3) Choose $1 < e < \\phi(n)$ with $\\gcd(e, \\phi(n)) = 1$; (4) Compute $d \\equiv e^{-1} \\pmod{\\phi(n)}$.",
        "Public key is $(n, e)$ (locks/encrypts); Private key is $d$ (unlocks/decrypts); $p, q, \\phi(n)$ remain secret.",
        "Why $e$ can NEVER be $2$ for odd primes $p, q$: $\\phi(n) = (p-1)(q-1)$ is even, so $\\gcd(2, \\phi(n)) = 2 \\neq 1$. Why $0 \\le M < n$: if $M \\ge n$, reduction mod $n$ loses information."
      ],
      comparisonTable: {
        headers: ["Feature", "Symmetric Cryptography", "Public-Key (RSA)"],
        rows: [
          ["Keys for $n$ users", "$K = \\frac{n(n-1)}{2}$ shared keys ($O(n^2)$)", "$K = n$ key pairs ($O(n)$)"],
          ["For $n = 100$ users", "$4{,}950$ shared keys", "$100$ key pairs"],
          ["Key Roles", "Same secret key encrypts & decrypts", "Public $(n,e)$ encrypts; Private $d$ decrypts"],
          ["Strength / Role", "Fast; ideal for bulk data", "Solves key distribution; trapdoor = factoring $n$"]
        ]
      },
      examTrap:
        "Computing $d \\equiv e^{-1} \\pmod n$ instead of $\\pmod{\\phi(n)}$! The modular inverse for $d$ is ALWAYS taken modulo $\\phi(n) = (p-1)(q-1)$, NEVER modulo $n$.",
      memoryHook:
        "Encrypt/Decrypt mod $n$; compute $d = e^{-1}$ mod $\\phi(n)$!"
    },

    // ==================== HARD (7 ITEMS) ====================
    {
      id: "nt-r15",
      difficulty: "hard",
      lectureId: "lec-1",
      type: "proof",
      title: "Case-Analysis Divisibility Proofs via the Division Algorithm",
      frequency: "Lec 1, Sec 1, MCQs Q8–Q9 & Written W6, W7, W8",
      keyPoints: [
        "Parity & Squares mod 4: by Division Algorithm ($d=2$), $n=2q \\implies n^2 = 4q^2$ (rem $0$) and $n=2q+1 \\implies n^2 = 4(q^2+q)+1$ (rem $1$). Thus no integer $\\equiv 2, 3 \\pmod 4$ (like $1999$) is a square.",
        "Proving $3 \\mid (n^3 - n)$: split into $n = 3q, 3q+1, 3q+2$ and factor out $3$ in all three cases (or note $n^3-n = (n-1)n(n+1)$, a product of 3 consecutive integers!).",
        "Proving $8 \\mid (n^2 - 1)$ for odd $n$: write $n = 2q+1 \\implies n^2-1 = 4q(q+1)$, then split $q$ by parity ($2s$ vs $2s+1$) so $q(q+1)$ is always even, yielding a factor of $8$.",
        "Section 1 classic: product of two consecutive integers $n(n+1)$ is always even; if $n$ is odd then $n^2$ is odd."
      ],
      examTrap:
        "Algebraic slip when cubing $(3q+1)^3$: it equals $27q^3 + 27q^2 + 9q + 1$, NOT $27q^3 + 18q^2 + 6q + 1$ (there was a typo in Section 1 p.17). Always use $(a+b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ carefully.",
      memoryHook:
        "To prove $d \\mid f(n)$, split $n$ into $dq + r$ cases ($r=0,\\dots,d-1$), expand, and pull out a factor of $d$!"
    },
    {
      id: "nt-r16",
      difficulty: "hard",
      lectureId: "lec-2",
      type: "proof",
      title: "Core GCD Proofs: Euclid's Lemma, Product Divisibility & $\\gcd(a+b, a-b)$",
      frequency: "Lec 2 (Slides 8–12, 26, 32–33) & Written W11, W12",
      keyPoints: [
        "Euclid's Lemma Proof: given $\\gcd(a,b)=1$ and $a \\mid bc$, write $ax + by = 1$ (Bézout), multiply by $c$ to get $c = acx + bcy$; since $a \\mid acx$ and $a \\mid bcy$, $a \\mid c$.",
        "Product Divisibility Corollary: if $a \\mid c$, $b \\mid c$, and $\\gcd(a,b)=1$, then $ab \\mid c$ (fails without coprimality: $6 \\mid 24$ and $8 \\mid 24$, but $48 \\nmid 24$).",
        "Proof of $\\gcd(a+b, a-b) \\in \\{1, 2\\}$ when $\\gcd(a,b)=1$: let $g = \\gcd(a+b, a-b)$. Then $g \\mid [(a+b)+(a-b)] = 2a$ and $g \\mid [(a+b)-(a-b)] = 2b$, so $g \\mid \\gcd(2a,2b) = 2\\gcd(a,b) = 2$.",
        "Characterization of GCD (Theorem 2.6): $d > 0$ is $\\gcd(a,b)$ iff (a) $d \\mid a, d \\mid b$ AND (b) every common divisor $e$ of $a, b$ satisfies $e \\mid d$."
      ],
      examTrap:
        "Applying Euclid's Lemma when $\\gcd(a,b) \\neq 1$ (e.g., $6 \\mid 4c \\not\\Rightarrow 6 \\mid c$). In $\\gcd(a+b, a-b)$, explicitly show $g \\mid 2$ via $2ax+2by=2$ or Theorem 2.7.",
      memoryHook:
        "Whenever you see $\\gcd(a,b)=1$ in a proof, immediately unleash Bézout: $ax + by = 1$!"
    },
    {
      id: "nt-r17",
      difficulty: "hard",
      lectureId: "lec-4",
      type: "proof",
      title: "Prime & Factorization Proofs: $p \\mid a^n$, Squares, Mersenne & Goldbach",
      frequency: "Lec 4 (Exercises 5, 6, 9, 24) & Written W20, W21, W23, W24",
      keyPoints: [
        "Induction proof of $p \\mid a^n \\implies p \\mid a$ ($p$ prime): base $n=1$ trivial; inductive step $p \\mid a \\cdot a^{n-1} \\implies p \\mid a$ or $p \\mid a^{n-1}$ (Euclid's Lemma), and by IH $p \\mid a$.",
        "Iff Proof for Perfect Squares: ($\\Rightarrow$) $a = m^2$ doubles every prime exponent in $m$; ($\\Leftarrow$) $a = \\prod p_i^{2r_i} = (\\prod p_i^{r_i})^2$.",
        "Mersenne Exponent Proof: if $2^k - 1$ is prime and $k > 2$ were even ($k = 2m, m \\ge 2$), then $2^{2m}-1 = (2^m - 1)(2^m + 1)$ with both factors $> 1$ (composite — contradiction). Note: converse is FALSE ($2^{11}-1 = 2047 = 23\\cdot 89$).",
        "Goldbach Odd-Prime Implication: if $n > 7$ is odd, then $n - 3 > 4$ is even; by Goldbach $n-3 = p+q$; neither $p,q$ can be $2$ (else the other would be $n-5 > 2$ even, impossible), so $n = 3+p+q$ is a sum of 3 odd primes."
      ],
      examTrap:
        "Forgetting to rule out $p = 2$ in the Goldbach 3-odd-primes proof, or forgetting $m \\ge 2 \\implies 2^m - 1 \\ge 3 > 1$ in the Mersenne proof (why $k=2$ is an exception: $2^1-1 = 1$, not a proper factor!).",
      memoryHook:
        "Mersenne composite trick: difference of squares $2^{2m}-1 = (2^m-1)(2^m+1)$!"
    },
    {
      id: "nt-r18",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "proof",
      title: "Euler Totient Proofs: $\\phi(p^a)$, $\\phi(n)=1$, and Even Parity for $n>2$",
      frequency: "Lec 5 (Slide 21, 27) & Written W26, W29, W30",
      keyPoints: [
        "Proof of $\\phi(p^a) = p^a - p^{a-1}$: among $1, 2, \\dots, p^a$, an integer $k$ fails $\\gcd(k, p^a)=1$ iff $p \\mid k$. There are $p^a/p = p^{a-1}$ multiples of $p$ ($p, 2p, \\dots, p^{a-1}\\cdot p$), leaving $p^a - p^{a-1}$ coprime integers.",
        "Proof of $\\phi(n) = 1 \\iff n \\in \\{1, 2\\}$: directly $\\phi(1)=1, \\phi(2)=1$. For $n \\ge 3$, $1$ and $n-1$ are DISTINCT integers in $[1, n]$ both coprime to $n$, so $\\phi(n) \\ge 2$.",
        "Proof that $\\phi(n)$ is EVEN for all $n > 2$: pair each coprime $k \\in [1, n-1]$ with $n - k$. Since $\\gcd(n-k, n) = \\gcd(k, n) = 1$, $n-k$ is also coprime. Moreover $k \\neq n-k$ because $k = n/2$ has $\\gcd(n/2, n) = n/2 > 1$ for $n > 2$. Hence the coprime set partitions into disjoint pairs $\\{k, n-k\\}$."
      ],
      examTrap:
        "In the parity proof, forgetting to prove that $k$ and $n-k$ are DISTINCT ($k \\neq n-k$ because $n/2$ is never coprime to $n$ when $n > 2$). Without that step, a self-paired element could make the count odd!",
      memoryHook:
        "Totient parity = Symmetry pairing $\\{k, n-k\\}$; middle point $n/2$ is never coprime for $n > 2$!"
    },
    {
      id: "nt-r19",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "numerical",
      title: "Chinese Remainder Theorem (CRT), Fermat's Little Theorem & Euler's Theorem",
      frequency: "Lec 6 (Slides 10–14) & Lec 8 (Slide 6)",
      keyPoints: [
        "Chinese Remainder Theorem (CRT): if $m_1, \\dots, m_k$ are PAIRWISE COPRIME, then $x \\equiv a_i \\pmod{m_i}$ has a UNIQUE solution modulo $M = m_1 m_2 \\cdots m_k$.",
        "CRT Formula Method: set $M_i = M/m_i$, find $y_i \\equiv M_i^{-1} \\pmod{m_i}$, and compute $x \\equiv \\sum a_i M_i y_i \\pmod M$.",
        "CRT Substitution Method (fastest for 2 equations): from $x \\equiv a_1 \\pmod{m_1}$, write $x = a_1 + m_1 k$, substitute into the second congruence, and solve for $k$.",
        "Fermat's Little Theorem (FLT): if $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod p$ (always $a^p \\equiv a \\pmod p$). Reduce exponents mod $p-1$.",
        "Euler's Theorem (generalizes FLT): if $\\gcd(a, m) = 1$, then $a^{\\phi(m)} \\equiv 1 \\pmod m$. Reduce exponents mod $\\phi(m)$."
      ],
      examTrap:
        "Applying Fermat's Little Theorem to a composite modulus (must use Euler's $\\phi(m)$ instead!) or forgetting to check $\\gcd(a, m) = 1$ before reducing exponents mod $\\phi(m)$.",
      memoryHook:
        "CRT: pairwise coprime $\\implies$ unique mod $M = \\prod m_i$. Powers: prime mod $p$ reduces exponent mod $p-1$; composite mod $m$ reduces exponent mod $\\phi(m)$."
    },
    {
      id: "nt-r20",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "proof",
      title: "Möbius Inversion Formula & Computing $\\phi(n)$ via Inversion",
      frequency: "Lec 7 (Slides 6–9)",
      keyPoints: [
        "Möbius Inversion Theorem: if $f(n) = \\sum_{d \\mid n} g(d)$ for all $n \\ge 1$, then $g(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) f(d)$ (equivalently $\\sum_{d \\mid n} \\mu(d) f(n/d)$).",
        "Gauss's Totient Identity: $\\sum_{d \\mid n} \\phi(d) = n$ (here $g(d) = \\phi(d)$ and $f(n) = n$).",
        "Inverting Gauss's identity yields $\\phi(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) d$.",
        "Lecture 7 benchmark for $n = 12$: divisors $d \\in \\{1,2,3,4,6,12\\}$ give $\\mu(12)\\cdot 1 + \\mu(6)\\cdot 2 + \\mu(4)\\cdot 3 + \\mu(3)\\cdot 4 + \\mu(2)\\cdot 6 + \\mu(1)\\cdot 12 = 0 + 2 + 0 - 4 - 6 + 12 = 4 = \\phi(12)$."
      ],
      examTrap:
        "Evaluating $\\mu(d)\\cdot d$ instead of $\\mu(n/d)\\cdot d$! The argument of $\\mu$ is the COMPLEMENTARY divisor $n/d$ while $f$ takes $d$.",
      memoryHook:
        "Inversion pairs $d$ with its partner $n/d$: $\\phi(n) = \\sum_{d \\mid n} \\mu(n/d) \\cdot d$."
    },
    {
      id: "nt-r21",
      difficulty: "hard",
      lectureId: "lec-8",
      type: "proof",
      title: "RSA Encryption/Decryption & Formal Correctness Proof ($M^{ed} \\equiv M \\pmod n$)",
      frequency: "Lec 8 (Slides 10–13)",
      keyPoints: [
        "Encryption: $C = M^e \\bmod n$ using public key $(n, e)$, where $0 \\le M < n$.",
        "Decryption: $M = C^d \\bmod n$ using private key $d$, where $ed \\equiv 1 \\pmod{\\phi(n)}$.",
        "3-Line Proof (when $\\gcd(M, n) = 1$): since $ed \\equiv 1 \\pmod{\\phi(n)}$, write $ed = 1 + k\\phi(n)$ ($k \\ge 1$). Then $C^d \\equiv (M^e)^d = M^{ed} = M^{1 + k\\phi(n)} = M \\cdot (M^{\\phi(n)})^k \\equiv M \\cdot 1^k = M \\pmod n$ by Euler's Theorem.",
        "When $\\gcd(M, n) \\neq 1$: it STILL holds via Fermat's Little Theorem modulo $p$ and modulo $q$ separately, combined by the Chinese Remainder Theorem (CRT).",
        "Security basis: computing $\\phi(n) = (p-1)(q-1)$ (and hence $d$) from $n$ is computationally as hard as factoring $n$ into $p \\cdot q$."
      ],
      examTrap:
        "Writing $M^{ed} = M^{1+kn}$ instead of $M^{1+k\\phi(n)}$, or forgetting to justify why $(M^{\\phi(n)})^k \\equiv 1 \\pmod n$ requires Euler's Theorem (and CRT when $\\gcd(M,n) > 1$).",
      memoryHook:
        "$ed = 1 + k\\phi(n) \\implies M^{ed} = M \\cdot (M^{\\phi(n)})^k \\equiv M \\cdot 1^k = M \\pmod n$."
    }
  ],

  walkthroughs: [
    {
      id: "nt-w1",
      kind: "proof",
      difficulty: "easy",
      lectureId: "lec-1",
      source: "NT - Lecture 1.pdf & NT - Written Questions.pdf (W4, W5)",
      title: "Formal Proofs: Linear Combinations & Antisymmetry of Divisibility",
      statement:
        "(a) Prove that if $a \\mid b$ and $a \\mid c$, then $a \\mid (mb + nc)$ for all integers $m, n$. (b) Prove that if $a, b$ are positive integers with $a \\mid b$ and $b \\mid a$, then $a = b$.",
      prerequisites: [
        "Definition of divisibility: $a \\mid b \\iff \\exists k \\in \\mathbb{Z}$ such that $b = ak$.",
        "Closure of $\\mathbb{Z}$ under addition and multiplication.",
        "The only positive integer divisors of $1$ are $1$ itself."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Translate divisibility hypotheses into equations",
          content:
            "Since $a \\mid b$, there exists an integer $k$ such that $b = ak$. Since $a \\mid c$, there exists an integer $\\ell$ such that $c = a\\ell$."
        },
        {
          label: "Part (a), Step 2: Substitute into the linear combination and factor",
          content:
            "For any integers $m, n$: $$mb + nc = m(ak) + n(a\\ell) = a(mk + n\\ell).$$"
        },
        {
          label: "Part (a), Step 3: Conclude by definition",
          content:
            "Because $m, n, k, \\ell \\in \\mathbb{Z}$, the quantity $mk + n\\ell$ is an integer. By definition of divisibility, $a \\mid (mb + nc)$."
        },
        {
          label: "Part (b), Step 1: Translate both divisibility hypotheses",
          content:
            "Since $a \\mid b$, write $b = ak$ for some $k \\in \\mathbb{Z}$. Since $b \\mid a$, write $a = b\\ell$ for some $\\ell \\in \\mathbb{Z}$."
        },
        {
          label: "Part (b), Step 2: Substitute and cancel $a > 0$",
          content:
            "Substituting $b = ak$ into $a = b\\ell$ gives $a = (ak)\\ell = a(k\\ell)$. Since $a > 0$ (in particular $a \\neq 0$), we divide both sides by $a$ to obtain $1 = k\\ell$."
        },
        {
          label: "Part (b), Step 3: Use positivity of $a, b$",
          content:
            "Since $a > 0$ and $b > 0$, both $k = b/a > 0$ and $\\ell = a/b > 0$ are positive integers whose product is $1$. Thus $k = \\ell = 1$, which implies $b = a(1) = a$."
        }
      ],
      finalAnswer:
        "(a) $mb + nc = a(mk + n\\ell) \\implies a \\mid (mb + nc)$. (b) $k\\ell = 1$ with $k,\\ell > 0 \\implies k = \\ell = 1 \\implies a = b$. $\\square$",
      commonMistakes: [
        "Using the same letter $k$ for both $b = ak$ and $c = ak$ (falsely forces $b = c$!).",
        "Forgetting to justify why $k = \\ell = -1$ is impossible in Part (b) — you MUST cite $a, b > 0$ (for arbitrary nonzero integers, $a \\mid b$ and $b \\mid a$ only implies $a = \\pm b$).",
        "Failing to state explicitly that $mk + n\\ell \\in \\mathbb{Z}$."
      ],
      markingTip:
        "Graders award 1 mark for distinct integer variables ($k, \\ell$), 1 mark for factoring out $a$, and 1 mark for stating closure in $\\mathbb{Z}$ / positivity of $k, \\ell$."
    },
    {
      id: "nt-w2",
      kind: "proof",
      difficulty: "medium",
      lectureId: "lec-1",
      source: "NT - Lecture 1.pdf, Section 1 & NT - Written Questions.pdf (W7, W8)",
      title: "Division Algorithm Case Proofs: $3 \\mid (n^3 - n)$ and $8 \\mid (n^2 - 1)$",
      statement:
        "(a) Prove using Division Algorithm cases that $3 \\mid (n^3 - n)$ for every integer $n$. (b) Prove that if $n$ is an odd integer, then $8 \\mid (n^2 - 1)$.",
      prerequisites: [
        "Division Algorithm: any integer $n$ takes the form $dq + r$ with $0 \\le r < d$.",
        "Binomial cube expansion: $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$."
      ],
      steps: [
        {
          label: "Part (a), Setup: Split $n$ by remainder modulo 3",
          content:
            "By the Division Algorithm with $d = 3$, every integer $n$ has one of three forms: $n = 3q$, $n = 3q + 1$, or $n = 3q + 2$ for some $q \\in \\mathbb{Z}$."
        },
        {
          label: "Part (a), Case 1 ($n = 3q$)",
          content:
            "$$n^3 - n = (3q)^3 - 3q = 27q^3 - 3q = 3(9q^3 - q).$$ Since $9q^3 - q \\in \\mathbb{Z}$, $3 \\mid (n^3 - n)$."
        },
        {
          label: "Part (a), Case 2 ($n = 3q + 1$)",
          content:
            "$$n^3 - n = (3q+1)^3 - (3q+1) = (27q^3 + 27q^2 + 9q + 1) - 3q - 1 = 27q^3 + 27q^2 + 6q = 3(9q^3 + 9q^2 + 2q).$$ Since $9q^3 + 9q^2 + 2q \\in \\mathbb{Z}$, $3 \\mid (n^3 - n)$."
        },
        {
          label: "Part (a), Case 3 ($n = 3q + 2$)",
          content:
            "$$n^3 - n = (3q+2)^3 - (3q+2) = (27q^3 + 54q^2 + 36q + 8) - 3q - 2 = 27q^3 + 54q^2 + 33q + 6 = 3(9q^3 + 18q^2 + 11q + 2).$$ Since the parenthesized expression is an integer, $3 \\mid (n^3 - n)$."
        },
        {
          label: "Part (b), Step 1: Substitute odd $n = 2q + 1$",
          content:
            "Since $n$ is odd, write $n = 2q + 1$ for some $q \\in \\mathbb{Z}$. Then: $$n^2 - 1 = (2q+1)^2 - 1 = 4q^2 + 4q = 4q(q+1).$$"
        },
        {
          label: "Part (b), Step 2: Split $q$ by parity to extract the extra factor of 2",
          content:
            "By the Division Algorithm ($d=2$), either $q = 2s$ or $q = 2s+1$ ($s \\in \\mathbb{Z}$). If $q = 2s$: $4q(q+1) = 4(2s)(2s+1) = 8s(2s+1)$. If $q = 2s+1$: $4q(q+1) = 4(2s+1)(2s+2) = 8(2s+1)(s+1)$. In both cases, $8 \\mid (n^2 - 1)$."
        }
      ],
      finalAnswer:
        "(a) $3 \\mid (n^3 - n)$ in all three remainder cases. (b) $n^2 - 1 = 4q(q+1)$ is always a multiple of $8$ for odd $n$. $\\square$",
      commonMistakes: [
        "Mis-expanding $(3q+1)^3$: $3(3q)^2(1) = 27q^2$ (NOT $18q^2$) and $3(3q)(1)^2 = 9q$ (NOT $6q$).",
        "In Part (b), stopping at $4q(q+1)$ without proving that $q(q+1)$ is always even."
      ],
      markingTip:
        "Sanity-check algebraic expansions by plugging $q = 1$: for Case 2, $n = 4 \\implies n^3 - n = 60$, and $3(9+9+2) = 3(20) = 60$."
    },
    {
      id: "nt-w3",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-2",
      source: "NT - Lecture 2.pdf, Section 3 & NT - Written Questions.pdf (W10)",
      title: "Euclidean Algorithm, Bézout Back-Substitution & LCM for $(1479, 272)$",
      statement:
        "Use the Euclidean Algorithm to find $\\gcd(1479, 272)$, express it as $1479x + 272y$ with integers $x, y$, and compute $\\operatorname{lcm}(1479, 272)$.",
      prerequisites: [
        "Key Lemma: if $a = qb + r$, then $\\gcd(a,b) = \\gcd(b,r)$.",
        "Bézout's Theorem: $\\gcd(a,b) = ax + by$ for some $x, y \\in \\mathbb{Z}$.",
        "LCM identity: $\\operatorname{lcm}(a,b) = \\frac{ab}{\\gcd(a,b)}$."
      ],
      steps: [
        {
          label: "Step 1: Forward Euclidean Algorithm",
          content:
            "Divide repeatedly until remainder $0$: $$1479 = 5(272) + 119$$ $$272 = 2(119) + 34$$ $$119 = 3(34) + 17$$ $$34 = 2(17) + 0$$ The last nonzero remainder is $17$, so $\\gcd(1479, 272) = 17$."
        },
        {
          label: "Step 2: Isolate the last nonzero remainder",
          content:
            "From the third division equation: $$17 = 119 - 3(34).$$"
        },
        {
          label: "Step 3: Substitute $34$ from the second equation",
          content:
            "Since $34 = 272 - 2(119)$, substitute and collect terms: $$17 = 119 - 3[272 - 2(119)] = 119 - 3(272) + 6(119) = 7(119) - 3(272).$$"
        },
        {
          label: "Step 4: Substitute $119$ from the first equation",
          content:
            "Since $119 = 1479 - 5(272)$, substitute and collect terms: $$17 = 7[1479 - 5(272)] - 3(272) = 7(1479) - 35(272) - 3(272) = 7(1479) - 38(272).$$ Thus $x = 7$ and $y = -38$."
        },
        {
          label: "Step 5: Verify Bézout and compute LCM",
          content:
            "Verification: $7(1479) - 38(272) = 10{,}353 - 10{,}336 = 17$. Finally, $$\\operatorname{lcm}(1479, 272) = \\frac{1479 \\times 272}{17} = 1479 \\times 16 = 23{,}664.$$"
        }
      ],
      finalAnswer:
        "$\\gcd(1479, 272) = 17$; $17 = 7(1479) + (-38)(272)$ so $(x, y) = (7, -38)$; $\\operatorname{lcm}(1479, 272) = 23{,}664$.",
      commonMistakes: [
        "Multiplying out $7(119) = 833$ during back-substitution — NEVER multiply out the remainders; treat $119, 272, 1479$ as algebraic variables!",
        "Computing $1479 \\times 272$ first before cancelling $272/17 = 16$, which invites arithmetic errors."
      ],
      markingTip:
        "Always write a 1-line numerical check $7(1479) - 38(272) = 10353 - 10336 = 17$ at the end — it catches sign errors immediately."
    },
    {
      id: "nt-w4",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-2",
      source: "NT - Lecture 2.pdf & NT - Written Questions.pdf (W11, W12)",
      title: "Formal Proofs: Euclid's Lemma & $\\gcd(a+b, a-b) \\in \\{1, 2\\}$",
      statement:
        "(a) Prove Euclid's Lemma: if $\\gcd(a,b) = 1$ and $a \\mid bc$, then $a \\mid c$. (b) Prove that if $\\gcd(a,b) = 1$, then $\\gcd(a+b, a-b)$ is either $1$ or $2$.",
      prerequisites: [
        "Bézout's Theorem: $\\gcd(a,b) = 1 \\iff \\exists x, y \\in \\mathbb{Z}$ with $ax + by = 1$.",
        "Linear combination property of divisibility.",
        "Theorem 2.7 (Scaling): $\\gcd(2a, 2b) = 2\\gcd(a,b)$."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Apply Bézout's Theorem",
          content:
            "Since $\\gcd(a,b) = 1$, by Bézout's Theorem there exist integers $x$ and $y$ such that $ax + by = 1$."
        },
        {
          label: "Part (a), Step 2: Multiply both sides by $c$",
          content:
            "Multiplying by $c$ gives $$c = acx + bcy = a(cx) + (bc)y.$$"
        },
        {
          label: "Part (a), Step 3: Show $a$ divides both terms",
          content:
            "Clearly $a \\mid a(cx)$ since $cx \\in \\mathbb{Z}$. We are given $a \\mid bc$, so $a \\mid (bc)y$. By the addition property of divisibility, $a$ divides their sum $a(cx) + (bc)y = c$. Hence $a \\mid c$."
        },
        {
          label: "Part (b), Step 1: Name the GCD and combine $(a+b)$ and $(a-b)$",
          content:
            "Let $g = \\gcd(a+b, a-b)$. Then $g \\mid (a+b)$ and $g \\mid (a-b)$."
        },
        {
          label: "Part (b), Step 2: Show $g$ divides $2a$ and $2b$",
          content:
            "By the linear combination property: $g \\mid [(a+b) + (a-b)] = 2a$ and $g \\mid [(a+b) - (a-b)] = 2b$."
        },
        {
          label: "Part (b), Step 3: Prove $g \\mid 2$ and conclude",
          content:
            "Since $\\gcd(a,b) = 1$, there exist integers $x, y$ with $ax + by = 1$, so $2ax + 2by = 2$. Because $g \\mid 2a$ and $g \\mid 2b$, we have $g \\mid (2ax + 2by) = 2$. (Equivalently, $g \\mid \\gcd(2a,2b) = 2\\gcd(a,b) = 2$.) Since $g > 0$, the only positive divisors of $2$ are $1$ and $2$, so $g = 1$ or $g = 2$."
        }
      ],
      finalAnswer:
        "(a) $c = a(cx) + (bc)y \\implies a \\mid c$. (b) $g \\mid 2$ and $g > 0 \\implies \\gcd(a+b, a-b) \\in \\{1, 2\\}$. $\\square$",
      commonMistakes: [
        "Trying to prove Euclid's Lemma using prime factorization (circular reasoning — Fundamental Theorem of Arithmetic DEPENDS on Euclid's Lemma!).",
        "Concluding $g \\le 2$ without stating $g > 0$ (or concluding $g$ is always $1$, forgetting e.g. $a=3, b=1 \\implies \\gcd(4,2) = 2$)."
      ],
      markingTip:
        "Never use unique prime factorization to prove Euclid's Lemma! Bézout's identity $ax + by = 1$ is the exact non-circular proof expected on exams."
    },
    {
      id: "nt-w5",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-3",
      source: "NT - Lecture 3.pdf, Section 3 & NT - Written Questions.pdf (W15)",
      title: "Linear Diophantine Equations: $35x + 22y = 3$ & The Fruit Word Problem",
      statement:
        "(a) Find all integer solutions of $35x + 22y = 3$. (b) A customer bought a dozen apples and oranges for 132 cents. An apple costs 3 cents more than an orange, and more apples than oranges were bought. How many of each were bought?",
      prerequisites: [
        "Solvability: $ax + by = c$ is solvable iff $d = \\gcd(a,b) \\mid c$.",
        "General solution: $x = x_0 + (b/d)t$, $y = y_0 - (a/d)t$, $t \\in \\mathbb{Z}$."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Test solvability with Euclidean Algorithm",
          content:
            "$$35 = 1(22) + 13, \\quad 22 = 1(13) + 9, \\quad 13 = 1(9) + 4, \\quad 9 = 2(4) + 1.$$ Thus $d = \\gcd(35, 22) = 1$. Since $1 \\mid 3$, integer solutions exist."
        },
        {
          label: "Part (a), Step 2: Back-substitute to solve $35u + 22v = 1$",
          content:
            "$$1 = 9 - 2(4) = 9 - 2(13 - 9) = 3(9) - 2(13)$$ $$= 3(22 - 13) - 2(13) = 3(22) - 5(13)$$ $$= 3(22) - 5(35 - 22) = 8(22) - 5(35).$$ So $35(-5) + 22(8) = 1$."
        },
        {
          label: "Part (a), Step 3: Scale by $c/d = 3$ and write general solution",
          content:
            "Multiply by $3$: $x_0 = -15$, $y_0 = 24$ (check: $35(-15) + 22(24) = -525 + 528 = 3$). With $d = 1$: $$x = -15 + 22t, \\quad y = 24 - 35t, \\quad t \\in \\mathbb{Z}.$$ Check $t = 1$: $(7, -11) \\implies 35(7) + 22(-11) = 245 - 242 = 3$."
        },
        {
          label: "Part (b), Step 1: Model the word problem as a Diophantine equation",
          content:
            "Let $x =$ apples, $y =$ oranges, and $z =$ price of one orange in cents. Then $x + y = 12$ and $(z + 3)x + zy = 132$. Expanding gives $3x + z(x + y) = 132$. Substituting $x + y = 12$ yields $3x + 12z = 132$."
        },
        {
          label: "Part (b), Step 2: Simplify and apply real-world inequalities",
          content:
            "Since $\\gcd(3, 12) = 3 \\mid 132$, divide by $3$: $x + 4z = 44 \\implies x = 44 - 4z$ and $y = 12 - x$. We require $x > y$ (so $x > 6$) and $x \\le 12$ ($y \\ge 0$): $6 < 44 - 4z \\le 12 \\implies 32 \\le 4z < 38 \\implies z \\in \\{8, 9\\}$."
        },
        {
          label: "Part (b), Step 3: Evaluate valid integer cases",
          content:
            "$z = 9$ cents $\\implies x = 8$ apples (12 cents each), $y = 4$ oranges (9 cents each). Check: $8(12) + 4(9) = 96 + 36 = 132$. $z = 8$ cents $\\implies x = 12$ apples, $y = 0$ oranges (valid only if zero oranges is allowed)."
        }
      ],
      finalAnswer:
        "(a) $x = -15 + 22t$, $y = 24 - 35t$ ($t \\in \\mathbb{Z}$). (b) 8 apples and 4 oranges (or 12 apples and 0 oranges if zero oranges is permitted).",
      commonMistakes: [
        "Forgetting to multiply the Bézout solution $(-5, 8)$ by $c = 3$ before writing the general solution.",
        "Writing $y = 24 + 35t$ instead of $y = 24 - 35t$ (always verify with $t = 1$!)."
      ],
      markingTip:
        "Always check BOTH $t = 0$ and $t = 1$ in the original equation $ax + by = c$ — if both work, your signs and steps are guaranteed 100% right."
    },
    {
      id: "nt-w6",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-4",
      source: "NT - Lecture 4.pdf & NT - Written Questions.pdf (W20, W21, W23)",
      title: "Prime Factorization Proofs: $p \\mid a^n$, Perfect Squares & Mersenne Exponents",
      statement:
        "(a) Prove by induction: if $p$ is prime and $p \\mid a^n$ ($n \\ge 1$), then $p \\mid a$. (b) Prove that an integer $a > 1$ is a perfect square iff every exponent in its canonical factorization is even. (c) Show that if $2^k - 1$ is prime, then $k$ is odd (except $k = 2$).",
      prerequisites: [
        "Prime Euclid's Lemma: if $p$ is prime and $p \\mid xy$, then $p \\mid x$ or $p \\mid y$.",
        "Fundamental Theorem of Arithmetic (uniqueness of canonical prime factorization)."
      ],
      steps: [
        {
          label: "Part (a), Base Case ($n = 1$)",
          content:
            "If $p \\mid a^1$, then $p \\mid a$ holds immediately."
        },
        {
          label: "Part (a), Inductive Step",
          content:
            "Assume that for some $n \\ge 2$, $p \\mid a^{n-1} \\implies p \\mid a$. Now suppose $p \\mid a^n = a \\cdot a^{n-1}$. Since $p$ is prime, Euclid's Lemma gives $p \\mid a$ or $p \\mid a^{n-1}$. If $p \\mid a^{n-1}$, the induction hypothesis yields $p \\mid a$. In either case $p \\mid a$."
        },
        {
          label: "Part (b), Forward Direction ($\\Rightarrow$)",
          content:
            "Suppose $a = m^2$ for some integer $m > 1$. Let $m = p_1^{r_1} p_2^{r_2} \\cdots p_s^{r_s}$ be the canonical prime factorization of $m$. Squaring gives $a = m^2 = p_1^{2r_1} p_2^{2r_2} \\cdots p_s^{2r_s}$. By uniqueness in the Fundamental Theorem of Arithmetic, this IS the canonical factorization of $a$, so every exponent $2r_i$ is even."
        },
        {
          label: "Part (b), Converse Direction ($\\Leftarrow$)",
          content:
            "Suppose every exponent in the canonical factorization of $a$ is even: $a = p_1^{2r_1} p_2^{2r_2} \\cdots p_s^{2r_s}$. Setting $m = p_1^{r_1} p_2^{r_2} \\cdots p_s^{r_s} \\in \\mathbb{Z}$, we obtain $a = m^2$, so $a$ is a perfect square."
        },
        {
          label: "Part (c), Proof by Contradiction",
          content:
            "Suppose $p = 2^k - 1$ is prime and $k > 2$ is even. Write $k = 2m$ with $m \\ge 2$. Then $$2^k - 1 = 2^{2m} - 1 = (2^m - 1)(2^m + 1).$$ Since $m \\ge 2$, we have $2^m - 1 \\ge 2^2 - 1 = 3 > 1$ and $2^m + 1 \\ge 5 > 1$, so $2^k - 1$ is composite — contradicting that $p$ is prime. Hence $k$ must be odd (except $k = 2$, where $2^2 - 1 = 3$ is prime)."
        }
      ],
      finalAnswer:
        "All three results proved via Induction + Euclid's Lemma, Uniqueness of Factorization, and Difference-of-Squares Contradiction. $\\square$",
      commonMistakes: [
        "In Part (b), proving only one direction of an 'if and only if' ($\\iff$) statement — always prove BOTH $(\\Rightarrow)$ and $(\\Leftarrow)$!",
        "In Part (c), omitting $m \\ge 2 \\implies 2^m - 1 > 1$ (without proving both factors exceed $1$, the factorization does not prove compositeness)."
      ],
      markingTip:
        "For any 'if and only if' proof, explicitly label your two paragraphs '($\\Rightarrow$)' and '($\\Leftarrow$)' so the grader immediately awards full marks for both directions."
    },
    {
      id: "nt-w7",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-4",
      source: "NT - Lecture 4.pdf, Section 4 & NT - Written Questions.pdf (W18, W19)",
      title: "Trial Division of $2093$ & Prime-Factorization GCD/LCM of $(4725, 17460)$",
      statement:
        "(a) Factor $2093$ into primes, justifying which primes must be tested. (b) Find $\\gcd(4725, 17460)$ and $\\operatorname{lcm}(4725, 17460)$ using canonical prime factorizations.",
      prerequisites: [
        "Trial division bound: a composite $n$ must have a prime factor $p \\le \\sqrt{n}$.",
        "Prime exponent formulas: $\\gcd$ uses $\\min$ exponents; $\\operatorname{lcm}$ uses $\\max$ exponents."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Bound the search with $\\sqrt{2093}$",
          content:
            "Compute $45^2 = 2025 < 2093 < 2116 = 46^2$, so $\\sqrt{2093} \\in (45, 46)$. We only need to test primes $p \\le 43$."
        },
        {
          label: "Part (a), Step 2: Divide out small primes sequentially",
          content:
            "$2 \\nmid 2093$ (odd), $3 \\nmid 2093$ (digit sum $14$), $5 \\nmid 2093$ (ends in $3$). Try $7$: $2093 = 7 \\times 299$."
        },
        {
          label: "Part (a), Step 3: Factor the quotient $299$",
          content:
            "Since $17^2 = 289 < 299 < 324 = 18^2$, test primes from $7$ up to $17$: $7 \\nmid 299$, $11 \\nmid 299$, $13 \\mid 299$ giving $299 = 13 \\times 23$. Since $23$ is prime, $2093 = 7 \\cdot 13 \\cdot 23$."
        },
        {
          label: "Part (b), Step 1: Canonical factorizations of $4725$ and $17460$",
          content:
            "$$4725 = 25 \\times 189 = 5^2 \\times 27 \\times 7 = 3^3 \\cdot 5^2 \\cdot 7$$ $$17460 = 10 \\times 1746 = 2 \\cdot 5 \\cdot 2 \\cdot 873 = 2^2 \\cdot 5 \\cdot 9 \\cdot 97 = 2^2 \\cdot 3^2 \\cdot 5 \\cdot 97$$ (Check: $97$ is prime since primes $\\le \\sqrt{97} < 10$, namely $2,3,5,7$, do not divide $97$. Note: Lecture 4 slide 7 had a typo writing $17460 = 2^2\\cdot 3^3\\cdot 5\\cdot 7$ — always verify by multiplying back!)"
        },
        {
          label: "Part (b), Step 2: Take minimum exponents for GCD and maximum for LCM",
          content:
            "$$\\gcd(4725, 17460) = 2^0 \\cdot 3^{\\min(3,2)} \\cdot 5^{\\min(2,1)} \\cdot 7^0 \\cdot 97^0 = 3^2 \\cdot 5 = 45.$$ $$\\operatorname{lcm}(4725, 17460) = 2^2 \\cdot 3^3 \\cdot 5^2 \\cdot 7 \\cdot 97 = 1{,}833{,}300.$$ Check: $45 \\times 1{,}833{,}300 = 82{,}498{,}500 = 4725 \\times 17460$."
        }
      ],
      finalAnswer:
        "(a) $2093 = 7 \\cdot 13 \\cdot 23$. (b) $\\gcd(4725, 17460) = 45$ and $\\operatorname{lcm}(4725, 17460) = 1{,}833{,}300$.",
      commonMistakes: [
        "Copying the slide typo $17460 = 2^2 \\cdot 3^3 \\cdot 5 \\cdot 7$ (which equals $3780$, not $17460$!).",
        "Stopping too early on $299$ and assuming it is prime without checking $13$."
      ],
      markingTip:
        "Always check your prime factorization by multiplying back, and verify $\\gcd \\times \\operatorname{lcm} = a \\times b$!"
    },
    {
      id: "nt-w8",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "NT - Lecture 5.pdf & NT - Written Questions.pdf (W26, W29, W30)",
      title: "Formal Proofs for Euler's Totient: $\\phi(p^a)$ & Even Parity for $n > 2$",
      statement:
        "(a) Prove that $\\phi(p^a) = p^a - p^{a-1}$ for any prime $p$ and integer $a \\ge 1$. (b) Prove that $\\phi(n)$ is even for every integer $n > 2$.",
      prerequisites: [
        "Definition: $\\phi(n) = |\\{k \\in \\{1, \\dots, n\\} : \\gcd(k, n) = 1\\}|$.",
        "GCD identity: $\\gcd(n - k, n) = \\gcd(k, n)$."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Characterize integers NOT coprime to $p^a$",
          content:
            "Consider the set $S = \\{1, 2, \\dots, p^a\\}$, which has $p^a$ integers. Because $p$ is prime, the only prime divisor of $p^a$ is $p$. Therefore, $\\gcd(k, p^a) > 1$ if and only if $p \\mid k$."
        },
        {
          label: "Part (a), Step 2: Count the multiples of $p$ in $S$ and subtract",
          content:
            "The multiples of $p$ in $S$ are $1\\cdot p, 2\\cdot p, 3\\cdot p, \\dots, p^{a-1}\\cdot p$. There are exactly $p^{a-1}$ such multiples. Subtracting from the total $p^a$ gives $$\\phi(p^a) = p^a - p^{a-1} = p^a\\left(1 - \\frac{1}{p}\\right).$$"
        },
        {
          label: "Part (b), Step 1: Pair each coprime integer $k$ with $n - k$",
          content:
            "Let $n > 2$ and let $U_n = \\{k : 1 \\le k \\le n-1,\\; \\gcd(k,n) = 1\\}$, so $|U_n| = \\phi(n)$. For any $k \\in U_n$, we have $1 \\le n - k \\le n - 1$, and $\\gcd(n - k, n) = \\gcd(-k, n) = \\gcd(k, n) = 1$. Thus $n - k \\in U_n$."
        },
        {
          label: "Part (b), Step 2: Prove no element is paired with itself ($k \\neq n - k$)",
          content:
            "Suppose for contradiction that $k = n - k$. Then $2k = n$, so $k = n/2$ (meaning $n$ is even). Since $n > 2$, we have $n/2 \\ge 2$, and therefore $\\gcd(k, n) = \\gcd(n/2, n) = n/2 > 1$, contradicting $\\gcd(k, n) = 1$."
        },
        {
          label: "Part (b), Step 3: Conclude $\\phi(n)$ is even",
          content:
            "Because the involution $k \\mapsto n - k$ pairs every element of $U_n$ with a DISTINCT partner in $U_n$, the set $U_n$ partitions into disjoint 2-element subsets $\\{k, n-k\\}$. Hence $\\phi(n) = |U_n|$ is even for all $n > 2$."
        }
      ],
      finalAnswer:
        "(a) $\\phi(p^a) = p^a - p^{a-1}$. (b) $U_n$ partitions into disjoint pairs $\\{k, n-k\\}$, so $2 \\mid \\phi(n)$ for all $n > 2$. $\\square$",
      commonMistakes: [
        "In Part (b), omitting the proof that $k \\neq n - k$ (this is why $n = 2$ fails: for $n = 2$, $k = 1 = 2 - 1$ pairs with itself, giving $\\phi(2) = 1$ odd!).",
        "Trying to prove Part (b) only by testing small examples like $n = 3, 4, 12$."
      ],
      markingTip:
        "Mentioning why $n = 2$ is excluded ($n/2 = 1$ IS coprime to $2$, whereas $n/2 > 1$ is NOT coprime to $n$ for $n > 2$) shows complete mastery."
    },
    {
      id: "nt-w9",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-6",
      source: "NT - Lecture 6.pdf (Slides 6–9)",
      title: "Linear Congruences & RSA Modular Inverse: $6x \\equiv 9 \\pmod{15}$ & $17^{-1} \\pmod{3120}$",
      statement:
        "(a) Find all incongruent solutions modulo $15$ to $6x \\equiv 9 \\pmod{15}$. (b) Use the Extended Euclidean Algorithm to find the modular inverse of $17$ modulo $3120$ (the realistic RSA private key from Lectures 6 & 8).",
      prerequisites: [
        "$ax \\equiv b \\pmod m$ is solvable iff $g = \\gcd(a,m) \\mid b$, yielding $g$ incongruent solutions mod $m$.",
        "Modular inverse $a^{-1} \\pmod m$ comes from $ax + my = 1$ via Extended Euclid."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Check solvability and count solutions",
          content:
            "Compute $g = \\gcd(6, 15) = 3$. Since $3 \\mid 9$, the congruence is solvable and has EXACTLY $g = 3$ incongruent solutions modulo $15$."
        },
        {
          label: "Part (a), Step 2: Divide $a, b, m$ by $g = 3$ and solve",
          content:
            "Dividing every number (including the modulus!) by $3$ gives $2x \\equiv 3 \\pmod 5$. Since $2 \\cdot 3 = 6 \\equiv 1 \\pmod 5$, $2^{-1} \\equiv 3 \\pmod 5$. Multiply both sides by $3$: $$x \\equiv 3 \\cdot 3 = 9 \\equiv 4 \\pmod 5.$$"
        },
        {
          label: "Part (a), Step 3: Lift to all $g = 3$ solutions modulo $15$",
          content:
            "Add multiples of $m/g = 5$ to $x_0 = 4$: $x \\equiv 4, 9, 14 \\pmod{15}$. Check: $6(4)=24 \\equiv 9$, $6(9)=54 \\equiv 9$, $6(14)=84 = 5(15)+9 \\equiv 9 \\pmod{15}$."
        },
        {
          label: "Part (b), Step 1: Forward Euclidean Algorithm on $(3120, 17)$",
          content:
            "$$3120 = 183(17) + 9$$ $$17 = 1(9) + 8$$ $$9 = 1(8) + 1$$ Thus $\\gcd(3120, 17) = 1$, so $17^{-1} \\pmod{3120}$ exists."
        },
        {
          label: "Part (b), Step 2: Back-substitute to express $1$ in terms of $3120$ and $17$",
          content:
            "$$1 = 9 - 1(8) = 9 - (17 - 9) = 2(9) - 17$$ $$= 2[3120 - 183(17)] - 17 = 2(3120) - 367(17).$$"
        },
        {
          label: "Part (b), Step 3: Reduce modulo $3120$ to a positive representative",
          content:
            "Reducing modulo $3120$ gives $-367(17) \\equiv 1 \\pmod{3120}$, so $$17^{-1} \\equiv -367 \\equiv 3120 - 367 = 2753 \\pmod{3120}.$$ Check: $17 \\times 2753 = 46{,}801 = 15 \\times 3120 + 1 \\equiv 1 \\pmod{3120}$."
        }
      ],
      finalAnswer:
        "(a) $x \\equiv 4, 9, 14 \\pmod{15}$. (b) $17^{-1} \\equiv 2753 \\pmod{3120}$.",
      commonMistakes: [
        "Leaving only $x \\equiv 4 \\pmod{15}$ instead of all $3$ solutions modulo $15$.",
        "Reporting $-367$ as the final RSA private key instead of adding $3120$ to get $2753$."
      ],
      markingTip:
        "In linear congruences, ALWAYS check that the number of solutions you list modulo $m$ equals $g = \\gcd(a,m)$."
    },
    {
      id: "nt-w10",
      kind: "algorithm",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "NT - Lecture 6.pdf (Slides 10–11)",
      title: "Chinese Remainder Theorem (CRT): Formula Method & Substitution Method",
      statement:
        "(a) Solve the system $x \\equiv 2 \\pmod 3$, $x \\equiv 3 \\pmod 5$, $x \\equiv 2 \\pmod 7$ using the CRT construction formula. (b) Solve $x \\equiv 1 \\pmod 4$, $x \\equiv 2 \\pmod 9$ using substitution.",
      prerequisites: [
        "CRT: pairwise coprime moduli $m_1, \\dots, m_k$ guarantee a unique solution modulo $M = m_1 m_2 \\cdots m_k$.",
        "Modular inverses $M_i y_i \\equiv 1 \\pmod{m_i}$ where $M_i = M/m_i$."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Verify pairwise coprimality & compute $M, M_i$",
          content:
            "The moduli $3, 5, 7$ are distinct primes, hence pairwise coprime. Compute $M = 3 \\cdot 5 \\cdot 7 = 105$, and $$M_1 = \\frac{105}{3} = 35, \\quad M_2 = \\frac{105}{5} = 21, \\quad M_3 = \\frac{105}{7} = 15.$$"
        },
        {
          label: "Part (a), Step 2: Find each modular inverse $y_i \\equiv M_i^{-1} \\pmod{m_i}$",
          content:
            "$M_1 = 35 \\equiv 2 \\pmod 3 \\implies y_1 = 2$ (since $2\\cdot 2 = 4 \\equiv 1 \\pmod 3$). $M_2 = 21 \\equiv 1 \\pmod 5 \\implies y_2 = 1$. $M_3 = 15 \\equiv 1 \\pmod 7 \\implies y_3 = 1$."
        },
        {
          label: "Part (a), Step 3: Combine and reduce modulo $M = 105$",
          content:
            "$$x \\equiv a_1 M_1 y_1 + a_2 M_2 y_2 + a_3 M_3 y_3 = 2(35)(2) + 3(21)(1) + 2(15)(1) = 140 + 63 + 30 = 233.$$ Reduce mod $105$: $233 - 2(105) = 233 - 210 = 23$. Check: $23 \\equiv 2 \\pmod 3$, $23 \\equiv 3 \\pmod 5$, $23 \\equiv 2 \\pmod 7$."
        },
        {
          label: "Part (b), Step 1: Parameterize the first congruence",
          content:
            "Since $\\gcd(4, 9) = 1$, a unique solution exists modulo $4 \\cdot 9 = 36$. From $x \\equiv 1 \\pmod 4$, write $x = 1 + 4k$ for some $k \\in \\mathbb{Z}$."
        },
        {
          label: "Part (b), Step 2: Substitute into the second congruence and solve for $k$",
          content:
            "Substitute $x = 1 + 4k$ into $x \\equiv 2 \\pmod 9$: $$1 + 4k \\equiv 2 \\pmod 9 \\implies 4k \\equiv 1 \\pmod 9.$$ Since $4 \\cdot 7 = 28 = 3(9) + 1 \\equiv 1 \\pmod 9$, we get $k \\equiv 7 \\pmod 9$, i.e., $k = 7 + 9t$."
        },
        {
          label: "Part (b), Step 3: Substitute back and check",
          content:
            "$$x = 1 + 4(7 + 9t) = 29 + 36t \\implies x \\equiv 29 \\pmod{36}.$$ Check: $29 = 7(4) + 1 \\equiv 1 \\pmod 4$ and $29 = 3(9) + 2 \\equiv 2 \\pmod 9$."
        }
      ],
      finalAnswer:
        "(a) $x \\equiv 23 \\pmod{105}$. (b) $x \\equiv 29 \\pmod{36}$.",
      commonMistakes: [
        "Forgetting to reduce $M_i$ modulo $m_i$ before finding its inverse (e.g., inverting $35 \\pmod 3$ is much easier as $2^{-1} \\pmod 3$).",
        "Writing $x = 233$ without reducing modulo $M = 105$, or omitting the final modulus $\\pmod{105}$ / $\\pmod{36}$."
      ],
      markingTip:
        "Checking your final answer against ALL original congruences takes 5 seconds and guarantees 100% accuracy on CRT problems."
    },
    {
      id: "nt-w11",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-6",
      source: "NT - Lecture 6.pdf (Slides 4–5, 12–13)",
      title: "High Modular Powers via Fermat's Little Theorem: $7^{100} \\pmod{13}$, $3^{200} \\pmod{17}$ & $3^{2026} \\pmod{10}$",
      statement:
        "Compute: (a) $7^{100} \\bmod 13$, (b) $3^{200} \\bmod 17$, and (c) the last decimal digit of $3^{2026}$.",
      prerequisites: [
        "Fermat's Little Theorem: if $p$ is prime and $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod p$.",
        "Euler's Theorem: if $\\gcd(a, m) = 1$, then $a^{\\phi(m)} \\equiv 1 \\pmod m$."
      ],
      steps: [
        {
          label: "Part (a): Reduce exponent mod $12$ using Fermat ($p = 13$)",
          content:
            "Since $13$ is prime and $13 \\nmid 7$, Fermat's Little Theorem gives $7^{12} \\equiv 1 \\pmod{13}$. Divide the exponent by $12$: $100 = 8(12) + 4$. Thus $$7^{100} = (7^{12})^8 \\cdot 7^4 \\equiv 1^8 \\cdot 7^4 = 7^4 \\pmod{13}.$$ Compute $7^2 = 49 = 3(13) + 10 \\equiv 10 \\pmod{13}$, then $7^4 \\equiv 10^2 = 100 = 7(13) + 9 \\equiv 9 \\pmod{13}$."
        },
        {
          label: "Part (b): Reduce exponent mod $16$ using Fermat ($p = 17$)",
          content:
            "Since $17$ is prime and $17 \\nmid 3$, Fermat gives $3^{16} \\equiv 1 \\pmod{17}$. Divide $200$ by $16$: $200 = 12(16) + 8$. Thus $$3^{200} = (3^{16})^{12} \\cdot 3^8 \\equiv 3^8 \\pmod{17}.$$ Repeated squaring: $3^2 = 9$, $3^4 = 81 = 4(17) + 13 \\equiv 13 \\pmod{17}$, and $3^8 \\equiv 13^2 = 169 = 9(17) + 16 \\equiv 16 \\pmod{17}$."
        },
        {
          label: "Part (c): Last digit = remainder modulo $10$",
          content:
            "The last digit of $3^{2026}$ is $3^{2026} \\bmod 10$. Since $\\gcd(3, 10) = 1$ and $\\phi(10) = 4$ (or directly $3^4 = 81 \\equiv 1 \\pmod{10}$), divide the exponent by $4$: $2026 = 4(506) + 2$. Therefore $$3^{2026} = (3^4)^{506} \\cdot 3^2 \\equiv 1^{506} \\cdot 9 = 9 \\pmod{10}.$$"
        }
      ],
      finalAnswer:
        "(a) $7^{100} \\equiv 9 \\pmod{13}$. (b) $3^{200} \\equiv 16 \\pmod{17}$. (c) Last digit of $3^{2026}$ is $9$.",
      commonMistakes: [
        "Dividing the exponent by $p$ instead of $p - 1$ (e.g., dividing $200$ by $17$ instead of $16$!).",
        "Using Fermat's Little Theorem mod $10$ (wrong: $10$ is composite; use $\\phi(10) = 4$, not $9$!)."
      ],
      markingTip:
        "You can speed up $3^4 \\equiv 13 \\equiv -4 \\pmod{17}$ so $3^8 \\equiv (-4)^2 = 16 \\pmod{17}$ — using negative residues like $-4$ shrinks the arithmetic dramatically!"
    },
    {
      id: "nt-w12",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "NT - Lecture 7.pdf (Slides 7, 9, 10)",
      title: "Möbius Inversion for $\\phi(12)$ & Counting Squarefree Integers $Q(30)$",
      statement:
        "(a) Use the Möbius Inversion Formula to compute $\\phi(12)$ from $\\sum_{d \\mid n} \\phi(d) = n$. (b) Use the Möbius inclusion-exclusion formula $Q(x) = \\sum_{d \\ge 1} \\mu(d)\\lfloor x/d^2 \\rfloor$ to count how many squarefree integers exist in $1 \\dots 30$.",
      prerequisites: [
        "Möbius function: $\\mu(1)=1$, $\\mu(p_1\\cdots p_k) = (-1)^k$, $\\mu(n)=0$ if $p^2 \\mid n$.",
        "Möbius Inversion: $f(n) = \\sum_{d\\mid n} g(d) \\iff g(n) = \\sum_{d\\mid n} \\mu(n/d)f(d)$."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Write the inverted totient formula",
          content:
            "From $\\sum_{d \\mid n} \\phi(d) = n$, Möbius Inversion gives $$\\phi(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) \\cdot d.$$"
        },
        {
          label: "Part (a), Step 2: Evaluate term-by-term over all divisors of $12$",
          content:
            "The positive divisors of $12$ are $d = 1, 2, 3, 4, 6, 12$: \n• $d = 1$: $\\mu(12)\\cdot 1 = 0 \\cdot 1 = 0$ ($2^2 \\mid 12$)\n• $d = 2$: $\\mu(6)\\cdot 2 = (+1)\\cdot 2 = +2$ ($6 = 2\\cdot 3$)\n• $d = 3$: $\\mu(4)\\cdot 3 = 0 \\cdot 3 = 0$ ($2^2 \\mid 4$)\n• $d = 4$: $\\mu(3)\\cdot 4 = (-1)\\cdot 4 = -4$\n• $d = 6$: $\\mu(2)\\cdot 6 = (-1)\\cdot 6 = -6$\n• $d = 12$: $\\mu(1)\\cdot 12 = (+1)\\cdot 12 = +12$."
        },
        {
          label: "Part (a), Step 3: Sum and verify",
          content:
            "$$\\phi(12) = 0 + 2 + 0 - 4 - 6 + 12 = 4.$$ Check: integers in $1 \\dots 12$ coprime to $12$ are $\\{1, 5, 7, 11\\}$ — count is $4$."
        },
        {
          label: "Part (b), Step 1: Determine the upper bound on $d$",
          content:
            "We need $d^2 \\le 30$, so $d \\in \\{1, 2, 3, 4, 5\\}$ (for $d \\ge 6$, $d^2 \\ge 36 > 30$, so $\\lfloor 30/d^2 \\rfloor = 0$)."
        },
        {
          label: "Part (b), Step 2: Evaluate each term $\\mu(d)\\lfloor 30/d^2 \\rfloor$",
          content:
            "• $d = 1$: $\\mu(1)\\lfloor 30/1 \\rfloor = (+1)(30) = +30$\n• $d = 2$: $\\mu(2)\\lfloor 30/4 \\rfloor = (-1)(7) = -7$\n• $d = 3$: $\\mu(3)\\lfloor 30/9 \\rfloor = (-1)(3) = -3$\n• $d = 4$: $\\mu(4)\\lfloor 30/16 \\rfloor = (0)(1) = 0$\n• $d = 5$: $\\mu(5)\\lfloor 30/25 \\rfloor = (-1)(1) = -1$."
        },
        {
          label: "Part (b), Step 3: Sum and cross-check by listing non-squarefrees",
          content:
            "$$Q(30) = 30 - 7 - 3 + 0 - 1 = 19.$$ Cross-check: non-squarefree integers $\\le 30$ are multiples of $4, 9, 25$: $\\{4, 8, 9, 12, 16, 18, 20, 24, 25, 27, 28\\}$ (11 numbers), leaving $30 - 11 = 19$."
        }
      ],
      finalAnswer:
        "(a) $\\phi(12) = 4$. (b) $Q(30) = 19$ squarefree integers $\\le 30$.",
      commonMistakes: [
        "Computing $\\mu(d)\\cdot d$ instead of $\\mu(n/d)\\cdot d$ in Möbius Inversion.",
        "Forgetting $\\mu(4) = 0$ in $Q(30)$ and mistakenly subtracting $\\lfloor 30/16 \\rfloor = 1$."
      ],
      markingTip:
        "Make a clean 3-column table ($d$, $\\mu(n/d)$ or $\\mu(d)$, term value) — it prevents skipped divisors and sign errors."
    },
    {
      id: "nt-w13",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-8",
      source: "NT - Lecture 8.pdf (Slide 8)",
      title: "Fast Modular Exponentiation (Square-and-Multiply): $4^{13} \\bmod 497$",
      statement:
        "Compute $4^{13} \\bmod 497$ using the Square-and-Multiply (binary exponentiation) algorithm without ever computing $4^{13}$ directly.",
      prerequisites: [
        "Binary representation of exponents: $13 = 8 + 4 + 1 = (1101)_2$.",
        "Modular multiplication property: $(ab) \\bmod n = ((a \\bmod n)(b \\bmod n)) \\bmod n$."
      ],
      steps: [
        {
          label: "Step 1: Convert exponent $13$ to binary",
          content:
            "$$13 = 8 + 4 + 1 = 2^3 + 2^2 + 2^0 = (1101)_2.$$ Therefore, $4^{13} = 4^8 \\cdot 4^4 \\cdot 4^1$."
        },
        {
          label: "Step 2: Repeatedly square modulo $497$",
          content:
            "• $4^1 \\equiv 4 \\pmod{497}$\n• $4^2 \\equiv 16 \\pmod{497}$\n• $4^4 \\equiv 16^2 = 256 \\pmod{497}$\n• $4^8 \\equiv 256^2 = 65{,}536 \\pmod{497}$. Divide $65{,}536$ by $497$: $131 \\times 497 = 65{,}107$, remainder $65{,}536 - 65{,}107 = 429$. So $4^8 \\equiv 429 \\pmod{497}$."
        },
        {
          label: "Step 3: Multiply the powers corresponding to 1-bits (reducing at every step)",
          content:
            "Multiply $4^8 \\cdot 4^4 \\pmod{497}$: $$429 \\times 256 = 109{,}824.$$ Divide by $497$: $220 \\times 497 = 109{,}340$, remainder $109{,}824 - 109{,}340 = 484$. So $4^{12} \\equiv 484 \\pmod{497}$."
        },
        {
          label: "Step 4: Multiply by the final $4^1$ term",
          content:
            "$$4^{13} \\equiv 484 \\times 4 = 1{,}936 \\pmod{497}.$$ Divide by $497$: $3 \\times 497 = 1{,}491$, remainder $1{,}936 - 1{,}491 = 445$."
        }
      ],
      finalAnswer:
        "$4^{13} \\equiv 445 \\pmod{497}$.",
      commonMistakes: [
        "Multiplying all three factors $429 \\times 256 \\times 4$ before reducing mod $497$ (creates larger numbers and more error risk).",
        "Including $4^2$ even though the $2^1$ bit of $13 = (1101)_2$ is $0$."
      ],
      markingTip:
        "Even faster trick: $484 \\equiv -13 \\pmod{497}$, so $484 \\times 4 \\equiv -52 \\equiv 497 - 52 = 445 \\pmod{497}$!"
    },
    {
      id: "nt-w14",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-8",
      source: "NT - Lecture 8.pdf (Slides 7, 10–12)",
      title: "Full RSA Walkthrough ($p=5, q=11, e=7, M=9$) & Formal Correctness Proof",
      statement:
        "(a) Generate the RSA public and private keys for $p = 5$, $q = 11$, $e = 7$, then encrypt $M = 9$ and decrypt the resulting ciphertext $C$. (b) Prove mathematically why RSA decryption always recovers $M$ (when $\\gcd(M, n) = 1$, and remark on $\\gcd(M, n) \\neq 1$).",
      prerequisites: [
        "Euler's Totient Formula: $\\phi(pq) = (p-1)(q-1)$ for distinct primes $p, q$.",
        "Extended Euclidean Algorithm for $d \\equiv e^{-1} \\pmod{\\phi(n)}$.",
        "Euler's Theorem & Chinese Remainder Theorem."
      ],
      steps: [
        {
          label: "Part (a), Step 1: Compute $n$ and $\\phi(n)$",
          content:
            "$$n = p \\cdot q = 5 \\cdot 11 = 55, \\quad \\phi(n) = (p-1)(q-1) = 4 \\cdot 10 = 40.$$ Check: $\\gcd(e, \\phi(n)) = \\gcd(7, 40) = 1$, so $e = 7$ is valid."
        },
        {
          label: "Part (a), Step 2: Compute private key $d \\equiv 7^{-1} \\pmod{40}$ via Extended Euclid",
          content:
            "$40 = 5(7) + 5$, $7 = 1(5) + 2$, $5 = 2(2) + 1$. Back-substitute: $$1 = 5 - 2(2) = 5 - 2(7 - 5) = 3(5) - 2(7) = 3(40 - 5\\cdot 7) - 2(7) = 3(40) - 17(7).$$ Thus $d \\equiv -17 \\equiv 40 - 17 = 23 \\pmod{40}$. Check: $7 \\cdot 23 = 161 = 4(40) + 1$. Public key: $(55, 7)$; Private key: $d = 23$."
        },
        {
          label: "Part (a), Step 3: Encrypt $M = 9$ ($C = 9^7 \\bmod 55$)",
          content:
            "Write $7 = 4 + 2 + 1$. Repeated squaring mod $55$: $9^1 = 9$, $9^2 = 81 \\equiv 26$, $9^4 \\equiv 26^2 = 676 = 12(55) + 16 \\equiv 16$. Combine: $$C \\equiv 9^4 \\cdot 9^2 \\cdot 9^1 \\equiv 16 \\cdot 26 \\cdot 9 = 416 \\cdot 9 \\equiv 31 \\cdot 9 = 279 = 5(55) + 4 \\equiv 4 \\pmod{55}.$$ So $C = 4$."
        },
        {
          label: "Part (a), Step 4: Decrypt $C = 4$ ($M = 4^{23} \\bmod 55$)",
          content:
            "Write $23 = 16 + 4 + 2 + 1$. Repeated squaring mod $55$: $4^1 = 4$, $4^2 = 16$, $4^4 = 256 \\equiv 36$, $4^8 \\equiv 36^2 = 1296 \\equiv 31$, $4^{16} \\equiv 31^2 = 961 \\equiv 26$. Combine: $$4^{23} \\equiv 26 \\cdot 36 \\cdot 16 \\cdot 4 \\pmod{55}.$$ $26 \\cdot 36 = 936 \\equiv 1 \\pmod{55}$! And $16 \\cdot 4 = 64 \\equiv 9 \\pmod{55}$. Thus $M \\equiv 1 \\cdot 9 = 9 \\pmod{55}$ — original message recovered!"
        },
        {
          label: "Part (b): Formal Proof of RSA Correctness",
          content:
            "By construction, $ed \\equiv 1 \\pmod{\\phi(n)}$, so there exists a positive integer $k$ such that $ed = 1 + k\\phi(n)$. When $\\gcd(M, n) = 1$, Euler's Theorem guarantees $M^{\\phi(n)} \\equiv 1 \\pmod n$. Therefore: $$C^d \\equiv (M^e)^d = M^{ed} = M^{1 + k\\phi(n)} = M \\cdot \\left(M^{\\phi(n)}\\right)^k \\equiv M \\cdot 1^k = M \\pmod n.$$ Because $0 \\le M < n$, the unique remainder $C^d \\bmod n$ equals $M$. (Remark: if $\\gcd(M, n) \\neq 1$, then $M^{ed} \\equiv M \\pmod p$ and $M^{ed} \\equiv M \\pmod q$ each hold by Fermat's Little Theorem or $0 \\equiv 0$, so by CRT, $M^{ed} \\equiv M \\pmod{pq}$ still holds!)"
        }
      ],
      finalAnswer:
        "(a) Public key $(55, 7)$, private key $d = 23$, $C = 4$, decrypted $M = 9$. (b) $M^{ed} = M(M^{\\phi(n)})^k \\equiv M \\pmod n$. $\\square$",
      commonMistakes: [
        "Computing $d = e^{-1} \\bmod n$ instead of $\\bmod \\phi(n)$.",
        "Forgetting to explain why $0 \\le M < n$ is required so that $C^d \\bmod n$ equals $M$ exactly (not just congruent to $M$)."
      ],
      markingTip:
        "In the RSA proof, always state ALL three key ingredients: (1) $ed = 1 + k\\phi(n)$, (2) Euler's Theorem $M^{\\phi(n)} \\equiv 1 \\pmod n$, and (3) $0 \\le M < n$ ensures exact recovery."
    }
  ],

  mcqs: [
    // ==================== LECTURE 1 (PAST) ====================
    {
      id: "nt-q1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q1)",
      question: "If $a$ divides $b$ (written $a \\mid b$), then by definition:",
      options: [
        "$b = ak$ for some integer $k$",
        "$a = bk$ for some integer $k$",
        "$b/a$ is always positive",
        "$a$ and $b$ must both be positive"
      ],
      answerIndex: 0,
      explanation:
        "By definition, $a \\mid b$ iff there exists an integer $k \\in \\mathbb{Z}$ (positive, zero, or negative) such that $b = ak$."
    },
    {
      id: "nt-q2",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q2)",
      question: "Which divisibility statement is TRUE?",
      options: [
        "$5 \\mid 12$",
        "$-4 \\mid 20$",
        "$7 \\nmid 0$",
        "$3 \\mid 10$"
      ],
      answerIndex: 1,
      explanation:
        "Since $20 = (-4)(-5)$ with $-5 \\in \\mathbb{Z}$, $-4 \\mid 20$ is true. Note that $7 \\mid 0$ is true ($0 = 7\\cdot 0$), so $7 \\nmid 0$ is false."
    },
    {
      id: "nt-q3",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q4)",
      question: "If $a \\mid b$ and $a \\mid c$, which expression must be divisible by $a$?",
      options: [
        "$b - c$",
        "$3b + 5c$",
        "Both $b - c$ and $3b + 5c$",
        "Neither $b - c$ nor $3b + 5c$"
      ],
      answerIndex: 2,
      explanation:
        "By the linear combination property, $a \\mid (mb + nc)$ for all $m, n \\in \\mathbb{Z}$. Taking $(m,n)=(1,-1)$ gives $b-c$, and $(3,5)$ gives $3b+5c$."
    },
    {
      id: "nt-q4",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q6)",
      question: "When $-11$ is divided by $3$ using the Division Algorithm, the quotient $q$ and remainder $r$ are:",
      options: [
        "$q = -3,\\; r = -2$",
        "$q = -4,\\; r = 1$",
        "$q = -4,\\; r = -1$",
        "$q = -3,\\; r = 2$"
      ],
      answerIndex: 1,
      explanation:
        "$-11 = 3(-4) + 1$ satisfies $0 \\le r < 3$. The remainder must never be negative."
    },
    {
      id: "nt-q5",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q7)",
      question: "What is the remainder when $-994$ is divided by $4$ using the Division Algorithm?",
      options: [
        "$-2$",
        "$0$",
        "$2$",
        "$3$"
      ],
      answerIndex: 2,
      explanation:
        "$-994 = 4(-249) + 2$ since $4(-249) = -996$ and $-996 + 2 = -994$, with $0 \\le 2 < 4$."
    },
    {
      id: "nt-q6",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q8)",
      question: "The square of any integer, when divided by $4$, leaves a remainder of:",
      options: [
        "only $0$",
        "only $1$",
        "$0$ or $1$",
        "$2$ or $3$"
      ],
      answerIndex: 2,
      explanation:
        "Every integer is $2q$ (square $4q^2$, rem $0$) or $2q+1$ (square $4q^2+4q+1$, rem $1$)."
    },

    // ==================== LECTURE 2 (PAST) ====================
    {
      id: "nt-q7",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q11)",
      question: "What is $\\gcd(-91, 143)$?",
      options: [
        "$13$",
        "$1$",
        "$7$",
        "$11$"
      ],
      answerIndex: 0,
      explanation:
        "$\\gcd(-91, 143) = \\gcd(91, 143)$. Using Euclid: $143 = 1(91)+52$, $91 = 1(52)+39$, $52 = 1(39)+13$, $39 = 3(13)+0$, so $\\gcd = 13$."
    },
    {
      id: "nt-q8",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q14)",
      question: "What is $\\gcd(0, -17)$?",
      options: [
        "$17$",
        "$0$",
        "$1$",
        "$-17$"
      ],
      answerIndex: 0,
      explanation:
        "Every integer divides $0$, so the greatest positive common divisor of $0$ and $-17$ is $|-17| = 17$."
    },
    {
      id: "nt-q9",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q17)",
      question: "What is $\\operatorname{lcm}(91, 143)$?",
      options: [
        "$13$",
        "$1001$",
        "$13013$",
        "$2002$"
      ],
      answerIndex: 1,
      explanation:
        "$\\gcd(91, 143) = 13$, so $\\operatorname{lcm}(91, 143) = \\frac{91 \\times 143}{13} = 7 \\times 143 = 1001$."
    },
    {
      id: "nt-q10",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q19)",
      question: "If $\\gcd(a, b) = 7$ and $\\operatorname{lcm}(a, b) = 210$ (with $a, b > 0$), then $ab =$",
      options: [
        "$1470$",
        "$30$",
        "$217$",
        "$203$"
      ],
      answerIndex: 0,
      explanation:
        "For positive integers $a, b$, $ab = \\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = 7 \\times 210 = 1470$."
    },
    {
      id: "nt-q11",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q22)",
      question: "How many divisions (including the final one with remainder $0$) does the Euclidean Algorithm require for $\\gcd(34, 21)$?",
      options: [
        "$5$",
        "$7$",
        "$6$",
        "$8$"
      ],
      answerIndex: 1,
      explanation:
        "$34=1(21)+13$; $21=1(13)+8$; $13=1(8)+5$; $8=1(5)+3$; $5=1(3)+2$; $3=1(2)+1$; $2=2(1)+0$ — exactly $7$ divisions (consecutive Fibonacci numbers are the worst case)."
    },
    {
      id: "nt-q12",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q25)",
      question: "For any integer $n$, what is $\\gcd(n, n + 1)$?",
      options: [
        "$n$",
        "$n + 1$",
        "$1$",
        "$2$"
      ],
      answerIndex: 2,
      explanation:
        "Any common divisor $d$ divides $(n+1) - n = 1$, so the only positive common divisor is $1$."
    },
    {
      id: "nt-q13",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q26)",
      question: "If $\\gcd(a, b) = 5$, then $\\gcd(3a, 3b) =$",
      options: [
        "$5$",
        "$8$",
        "$15$",
        "$45$"
      ],
      answerIndex: 2,
      explanation:
        "By Theorem 2.7 (Scaling), $\\gcd(ka, kb) = |k|\\gcd(a, b) = 3 \\times 5 = 15$."
    },
    {
      id: "nt-q14",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q29)",
      question: "Which implication is VALID by Euclid's Lemma?",
      options: [
        "$6 \\mid 4c \\implies 6 \\mid c$",
        "$9 \\mid 4c \\implies 9 \\mid c$",
        "$10 \\mid 15c \\implies 10 \\mid c$",
        "$12 \\mid 18c \\implies 12 \\mid c$"
      ],
      answerIndex: 1,
      explanation:
        "Euclid's Lemma requires $\\gcd(a, b) = 1$. Only $\\gcd(9, 4) = 1$ holds; the others have $\\gcd = 2, 5, 6$ (e.g., $6 \\mid 4\\cdot 3$ but $6 \\nmid 3$)."
    },
    {
      id: "nt-q15",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q13)",
      question: "What is $\\gcd(7469, 2464)$?",
      options: [
        "$7$",
        "$11$",
        "$77$",
        "$154$"
      ],
      answerIndex: 2,
      explanation:
        "$7469 = 3(2464) + 77$ and $2464 = 32(77) + 0$, so $\\gcd(7469, 2464) = 77$."
    },

    // ==================== LECTURE 3 (PAST) ====================
    {
      id: "nt-q16",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q32)",
      question: "The linear Diophantine equation $10x + 15y = 12$ has:",
      options: [
        "exactly one integer solution",
        "exactly two integer solutions",
        "no integer solutions",
        "infinitely many integer solutions"
      ],
      answerIndex: 2,
      explanation:
        "$\\gcd(10, 15) = 5$, and $5 \\nmid 12$, so no integer solutions exist."
    },
    {
      id: "nt-q17",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q35)",
      question: "What is the smallest positive value of $c$ for which $18x + 30y = c$ is solvable in integers?",
      options: [
        "$1$",
        "$3$",
        "$12$",
        "$6$"
      ],
      answerIndex: 3,
      explanation:
        "Solvable values of $c$ are exactly multiples of $\\gcd(18, 30) = 6$, so the smallest positive one is $6$."
    },
    {
      id: "nt-q18",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q39)",
      question: "What is the general integer solution of $2x + 3y = 5$ (for $t \\in \\mathbb{Z}$)?",
      options: [
        "$x = 1 + 3t,\\; y = 1 - 2t$",
        "$x = 1 + 2t,\\; y = 1 - 3t$",
        "$x = 1 + 3t,\\; y = 1 + 2t$",
        "$x = 5 + 3t,\\; y = 5 - 2t$"
      ],
      answerIndex: 0,
      explanation:
        "$(1, 1)$ is a particular solution and $d = \\gcd(2,3) = 1$, so $x = 1 + (b/d)t = 1 + 3t$ and $y = 1 - (a/d)t = 1 - 2t$."
    },
    {
      id: "nt-q19",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q42)",
      question: "How many solutions of $3x + 5y = 40$ satisfy $x > 0$ and $y > 0$?",
      options: [
        "$2$",
        "$1$",
        "$3$",
        "$4$"
      ],
      answerIndex: 0,
      explanation:
        "From particular solution $(10, 2)$, $x = 10 + 5t$ and $y = 2 - 3t$. For $x > 0$: $t > -2$ ($t \\ge -1$); for $y > 0$: $t < 2/3$ ($t \\le 0$). Thus $t \\in \\{-1, 0\\}$ gives exactly $2$ solutions: $(5, 5)$ and $(10, 2)$."
    },
    {
      id: "nt-q20",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q48)",
      question: "Which integer pair $(x, y)$ solves $13x + 8y = 1$?",
      options: [
        "$(-3, 5)$",
        "$(3, -5)$",
        "$(5, -3)$",
        "$(-5, 3)$"
      ],
      answerIndex: 0,
      explanation:
        "$13(-3) + 8(5) = -39 + 40 = 1$."
    },
    {
      id: "nt-q21",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q54)",
      question: "For $20x + 30y = 10$, consecutive $x$-values in the general solution differ by multiples of:",
      options: [
        "$2$",
        "$10$",
        "$3$",
        "$30$"
      ],
      answerIndex: 2,
      explanation:
        "$d = \\gcd(20, 30) = 10$, and the $x$-step is $b/d = 30/10 = 3$."
    },

    // ==================== LECTURE 4 (PAST) ====================
    {
      id: "nt-q22",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q55)",
      question: "Which of the following numbers is PRIME?",
      options: [
        "$139$",
        "$111$",
        "$119$",
        "$133$"
      ],
      answerIndex: 0,
      explanation:
        "$111 = 3 \\cdot 37$, $119 = 7 \\cdot 17$, and $133 = 7 \\cdot 19$. Since $\\sqrt{139} < 12$ and none of $2, 3, 5, 7, 11$ divides $139$, $139$ is prime."
    },
    {
      id: "nt-q23",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q60)",
      question: "Which integer is a perfect square?",
      options: [
        "$1764$",
        "$1800$",
        "$1500$",
        "$1260$"
      ],
      answerIndex: 0,
      explanation:
        "$1764 = 2^2 \\cdot 3^2 \\cdot 7^2 = 42^2$ has all even prime exponents. The others have odd exponents ($1800 = 2^3\\cdot 3^2\\cdot 5^2$, $1500 = 2^2\\cdot 3\\cdot 5^3$, $1260 = 2^2\\cdot 3^2\\cdot 5\\cdot 7$)."
    },
    {
      id: "nt-q24",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q61)",
      question: "Which integer is square-free?",
      options: [
        "$60$",
        "$90$",
        "$210$",
        "$150$"
      ],
      answerIndex: 2,
      explanation:
        "$210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$ has no repeated prime factor, whereas $4 \\mid 60$, $9 \\mid 90$, and $25 \\mid 150$."
    },
    {
      id: "nt-q25",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q63)",
      question: "What is $\\operatorname{lcm}(2^3 \\cdot 3^2 \\cdot 5,\\; 2^2 \\cdot 3 \\cdot 7)$?",
      options: [
        "$2520$",
        "$12$",
        "$360$",
        "$5040$"
      ],
      answerIndex: 0,
      explanation:
        "Take the maximum exponent of every prime appearing in either factorization: $2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = 8 \\cdot 9 \\cdot 35 = 2520$."
    },
    {
      id: "nt-q26",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q65)",
      question: "To decide whether $1009$ is prime, it is sufficient to test all primes:",
      options: [
        "$\\le 17$",
        "$\\le 31$",
        "$\\le 101$",
        "$\\le 503$"
      ],
      answerIndex: 1,
      explanation:
        "Since $31^2 = 961 < 1009 < 1024 = 32^2$, $\\lfloor\\sqrt{1009}\\rfloor = 31$, so testing primes $\\le 31$ suffices."
    },
    {
      id: "nt-q27",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q70)",
      question: "How many distinct primes divide $100!$?",
      options: [
        "$24$",
        "$26$",
        "$25$",
        "$50$"
      ],
      answerIndex: 2,
      explanation:
        "A prime divides $100!$ iff $p \\le 100$. There are $\\pi(100) = 25$ primes $\\le 100$."
    },
    {
      id: "nt-q28",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q75)",
      question: "Which example proves that $2^k - 1$ can be composite even when $k$ is prime?",
      options: [
        "$2^5 - 1 = 31$",
        "$2^3 - 1 = 7$",
        "$2^7 - 1 = 127$",
        "$2^{11} - 1 = 2047 = 23 \\cdot 89$"
      ],
      answerIndex: 3,
      explanation:
        "$k = 11$ is prime, yet $2^{11} - 1 = 2047 = 23 \\times 89$ is composite. Meanwhile $7, 31, 127$ are Mersenne primes."
    },
    {
      id: "nt-q29",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q74)",
      question: "Verifying Goldbach's Conjecture by computer up to a very large bound:",
      options: [
        "proves the conjecture",
        "supports the conjecture but does not prove it",
        "disproves the conjecture",
        "proves it only for odd numbers"
      ],
      answerIndex: 1,
      explanation:
        "Goldbach's Conjecture remains an open problem; finite computational checks provide strong evidence, never a mathematical proof."
    },

    // ==================== LECTURE 5 (PAST) ====================
    {
      id: "nt-q30",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "NT - MCQs.pdf (Q83)",
      question: "What is $\\phi(36)$?",
      options: [
        "$12$",
        "$35$",
        "$18$",
        "$24$"
      ],
      answerIndex: 0,
      explanation:
        "$36 = 2^2 \\cdot 3^2$, so $\\phi(36) = 36(1 - 1/2)(1 - 1/3) = 36 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} = 12$."
    },
    {
      id: "nt-q31",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q90)",
      question: "What is $\\phi(900)$?",
      options: [
        "$899$",
        "$450$",
        "$480$",
        "$240$"
      ],
      answerIndex: 3,
      explanation:
        "$900 = 2^2 \\cdot 3^2 \\cdot 5^2$, so $\\phi(900) = 900 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 240$."
    },
    {
      id: "nt-q32",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q94)",
      question: "What is $\\phi(7^3)$?",
      options: [
        "$294$",
        "$342$",
        "$343$",
        "$336$"
      ],
      answerIndex: 0,
      explanation:
        "By the prime-power formula, $\\phi(7^3) = 7^3 - 7^2 = 343 - 49 = 294$."
    },
    {
      id: "nt-q33",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q99)",
      question: "How many integers $k$ with $1 \\le k \\le 30$ are NOT coprime to $30$?",
      options: [
        "$22$",
        "$8$",
        "$15$",
        "$29$"
      ],
      answerIndex: 0,
      explanation:
        "$\\phi(30) = 30(1/2)(2/3)(4/5) = 8$ integers are coprime to $30$, so $30 - 8 = 22$ are NOT coprime to $30$."
    },
    {
      id: "nt-q34",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "NT - MCQs.pdf (Q103)",
      question: "For every integer $n > 2$, $\\phi(n)$ is ALWAYS:",
      options: [
        "odd",
        "prime",
        "a power of $2$",
        "even"
      ],
      answerIndex: 3,
      explanation:
        "For $n > 2$, the integers coprime to $n$ partition into distinct pairs $\\{k, n-k\\}$, so $\\phi(n)$ is always even."
    },
    {
      id: "nt-q35",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "past",
      source: "NT - MCQs.pdf (Q104)",
      question: "What is $\\phi(2310)$?",
      options: [
        "$2310$",
        "$480$",
        "$2309$",
        "$240$"
      ],
      answerIndex: 1,
      explanation:
        "$2310 = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$, so $\\phi(2310) = (2-1)(3-1)(5-1)(7-1)(11-1) = 1 \\cdot 2 \\cdot 4 \\cdot 6 \\cdot 10 = 480$."
    },

    // ==================== LECTURE 6 (PREDICTED) ====================
    {
      id: "nt-q36",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slide 3)",
      question: "If $ac \\equiv bc \\pmod m$, which congruence ALWAYS follows by the cancellation rule?",
      options: [
        "$a \\equiv b \\pmod m$",
        "$a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}$",
        "$a \\equiv b \\pmod{cm}$",
        "$a \\equiv b \\pmod{\\gcd(c, m)}$"
      ],
      answerIndex: 1,
      explanation:
        "Dividing a congruence by $c$ requires dividing the modulus by $\\gcd(c, m)$: $a \\equiv b \\pmod{m/\\gcd(c,m)}$."
    },
    {
      id: "nt-q37",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 4–5)",
      question: "What is the last decimal digit of $3^{2026}$?",
      options: [
        "$1$",
        "$3$",
        "$7$",
        "$9$"
      ],
      answerIndex: 3,
      explanation:
        "$3^4 = 81 \\equiv 1 \\pmod{10}$ and $2026 = 4(506) + 2$, so $3^{2026} \\equiv 3^2 = 9 \\pmod{10}$."
    },
    {
      id: "nt-q38",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 6–7)",
      question: "How many incongruent solutions modulo $15$ does $6x \\equiv 9 \\pmod{15}$ have, and what are they?",
      options: [
        "1 solution: $x \\equiv 4 \\pmod{15}$",
        "3 solutions: $x \\equiv 4, 9, 14 \\pmod{15}$",
        "3 solutions: $x \\equiv 1, 6, 11 \\pmod{15}$",
        "No solutions"
      ],
      answerIndex: 1,
      explanation:
        "$g = \\gcd(6,15) = 3 \\mid 9$, giving $3$ solutions. Dividing by $3$: $2x \\equiv 3 \\pmod 5 \\implies x \\equiv 4 \\pmod 5$, so $x \\equiv 4, 9, 14 \\pmod{15}$."
    },
    {
      id: "nt-q39",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slide 6)",
      question: "What is the unique solution modulo $20$ of $7x \\equiv 3 \\pmod{20}$?",
      options: [
        "$x \\equiv 3 \\pmod{20}$",
        "$x \\equiv 9 \\pmod{20}$",
        "$x \\equiv 13 \\pmod{20}$",
        "$x \\equiv 17 \\pmod{20}$"
      ],
      answerIndex: 1,
      explanation:
        "Since $7 \\cdot 3 = 21 \\equiv 1 \\pmod{20}$, $7^{-1} \\equiv 3 \\pmod{20}$. Multiplying by $3$ gives $x \\equiv 3 \\cdot 3 = 9 \\pmod{20}$ (check: $7\\cdot 9 = 63 = 3\\cdot 20 + 3$)."
    },
    {
      id: "nt-q40",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 10–11)",
      question: "What is the unique solution modulo $105$ of the CRT system $x \\equiv 2 \\pmod 3$, $x \\equiv 3 \\pmod 5$, $x \\equiv 2 \\pmod 7$?",
      options: [
        "$x \\equiv 17 \\pmod{105}$",
        "$x \\equiv 23 \\pmod{105}$",
        "$x \\equiv 53 \\pmod{105}$",
        "$x \\equiv 83 \\pmod{105}$"
      ],
      answerIndex: 1,
      explanation:
        "$M = 105$, $M_i = 35, 21, 15$, inverses $2, 1, 1$: $x \\equiv 2(35)(2) + 3(21)(1) + 2(15)(1) = 233 \\equiv 23 \\pmod{105}$."
    },
    {
      id: "nt-q41",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 12–13)",
      question: "Using Fermat's Little Theorem, what is $3^{200} \\bmod 17$?",
      options: [
        "$1$",
        "$9$",
        "$13$",
        "$16$"
      ],
      answerIndex: 3,
      explanation:
        "By Fermat, $3^{16} \\equiv 1 \\pmod{17}$. Since $200 = 12(16) + 8$, $3^{200} \\equiv 3^8 \\equiv (3^4)^2 \\equiv 13^2 = 169 \\equiv 16 \\pmod{17}$."
    },
    {
      id: "nt-q42",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slide 14)",
      question: "What is the remainder when $2^{100}$ is divided by $7$?",
      options: [
        "$1$",
        "$2$",
        "$4$",
        "$6$"
      ],
      answerIndex: 1,
      explanation:
        "Notice $2^3 = 8 \\equiv 1 \\pmod 7$ (or $2^6 \\equiv 1 \\pmod 7$ by Fermat). Since $100 = 33(3) + 1$, $2^{100} = (2^3)^{33} \\cdot 2 \\equiv 2 \\pmod 7$."
    },

    // ==================== LECTURE 7 (PREDICTED) ====================
    {
      id: "nt-q43",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slide 5 & 12)",
      question: "What are the values of the Möbius function $\\mu(30)$, $\\mu(12)$, and $\\mu(210)$, respectively?",
      options: [
        "$-1,\\; 0,\\; +1$",
        "$+1,\\; 0,\\; -1$",
        "$-1,\\; -1,\\; +1$",
        "$0,\\; 0,\\; +1$"
      ],
      answerIndex: 0,
      explanation:
        "$30 = 2\\cdot 3\\cdot 5$ ($k=3 \\implies \\mu=-1$); $12 = 2^2\\cdot 3$ (square factor $\\implies \\mu=0$); $210 = 2\\cdot 3\\cdot 5\\cdot 7$ ($k=4 \\implies \\mu=+1$)."
    },
    {
      id: "nt-q44",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slides 6–7)",
      question: "For any integer $n > 1$, what is the value of the divisor sum $\\sum_{d \\mid n} \\mu(d)$?",
      options: [
        "$1$",
        "$-1$",
        "$0$",
        "$\\phi(n)$"
      ],
      answerIndex: 2,
      explanation:
        "The key Möbius identity states $\\sum_{d \\mid n} \\mu(d) = 1$ if $n = 1$, and $0$ for every $n > 1$."
    },
    {
      id: "nt-q45",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slide 8)",
      question: "What is the Mertens function $M(10) = \\sum_{n=1}^{10} \\mu(n)$?",
      options: [
        "$0$",
        "$-1$",
        "$-2$",
        "$1$"
      ],
      answerIndex: 1,
      explanation:
        "Values of $\\mu(1\\dots 10)$ are $1, -1, -1, 0, -1, 1, -1, 0, 0, 1$. Their sum is $1 - 1 - 1 + 0 - 1 + 1 - 1 + 0 + 0 + 1 = -1$."
    },
    {
      id: "nt-q46",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slide 10)",
      question: "Using $Q(x) = \\sum_{d \\ge 1} \\mu(d)\\lfloor x/d^2 \\rfloor$, how many squarefree integers are $\\le 30$, and what is the asymptotic density of squarefree integers?",
      options: [
        "$19$, density $\\frac{6}{\\pi^2} \\approx 0.608$",
        "$18$, density $\\frac{1}{\\ln 30} \\approx 0.294$",
        "$20$, density $\\frac{6}{\\pi^2} \\approx 0.608$",
        "$19$, density $\\frac{\\pi^2}{6} \\approx 1.645$"
      ],
      answerIndex: 0,
      explanation:
        "$Q(30) = 30 - \\lfloor 30/4 \\rfloor - \\lfloor 30/9 \\rfloor - \\lfloor 30/25 \\rfloor = 30 - 7 - 3 - 1 = 19$, and $Q(x) \\approx \\frac{6}{\\pi^2}x \\approx 0.608x$."
    },
    {
      id: "nt-q47",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slides 4 & 11)",
      question: "How many twin prime pairs $(p, p+2)$ exist below $100$?",
      options: [
        "$6$",
        "$7$",
        "$8$",
        "$9$"
      ],
      answerIndex: 2,
      explanation:
        "There are exactly $8$ twin prime pairs below $100$: $(3,5), (5,7), (11,13), (17,19), (29,31), (41,43), (59,61), (71,73)$."
    },

    // ==================== LECTURE 8 (PREDICTED) ====================
    {
      id: "nt-q48",
      lectureId: "lec-8",
      difficulty: "easy",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slides 3–5)",
      question: "For $100$ users to communicate privately pairwise, how many symmetric shared keys are needed compared to public-key pairs?",
      options: [
        "$4{,}950$ shared keys vs. $100$ key pairs",
        "$9{,}900$ shared keys vs. $100$ key pairs",
        "$5{,}000$ shared keys vs. $200$ key pairs",
        "$100$ shared keys vs. $4{,}950$ key pairs"
      ],
      answerIndex: 0,
      explanation:
        "Symmetric pairwise keys equal $K = \\frac{n(n-1)}{2} = \\frac{100 \\times 99}{2} = 4{,}950$, whereas public-key requires only $n = 100$ key pairs."
    },
    {
      id: "nt-q49",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slides 10 & 13)",
      question: "In RSA with $p = 3$, $q = 11$, and $e = 3$, what are $n$, $\\phi(n)$, and the private exponent $d$?",
      options: [
        "$n = 33,\\; \\phi(n) = 20,\\; d = 7$",
        "$n = 33,\\; \\phi(n) = 32,\\; d = 11$",
        "$n = 33,\\; \\phi(n) = 20,\\; d = 13$",
        "$n = 33,\\; \\phi(n) = 30,\\; d = 7$"
      ],
      answerIndex: 0,
      explanation:
        "$n = 3 \\cdot 11 = 33$, $\\phi(33) = 2 \\cdot 10 = 20$, and $d \\equiv 3^{-1} \\pmod{20} = 7$ since $3 \\cdot 7 = 21 \\equiv 1 \\pmod{20}$."
    },
    {
      id: "nt-q50",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slide 13)",
      question: "In RSA with two odd primes $p$ and $q$, why can the public exponent $e$ NEVER be chosen equal to $2$?",
      options: [
        "Because $2$ is prime and RSA requires $e$ to be composite",
        "Because $\\phi(n) = (p-1)(q-1)$ is even, so $\\gcd(2, \\phi(n)) = 2 \\neq 1$",
        "Because $M^2 \\bmod n$ is always $0$",
        "Because $2$ divides $n = pq$"
      ],
      answerIndex: 1,
      explanation:
        "Since $p$ and $q$ are odd primes, $p-1$ and $q-1$ are even, making $\\phi(n)$ even. Thus $\\gcd(2, \\phi(n)) = 2 \\neq 1$, so $2$ has no inverse modulo $\\phi(n)$."
    },
    {
      id: "nt-q51",
      lectureId: "lec-8",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slide 8)",
      question: "Using Square-and-Multiply, what is $4^{13} \\bmod 497$?",
      options: [
        "$429$",
        "$484$",
        "$445$",
        "$256$"
      ],
      answerIndex: 2,
      explanation:
        "$13 = (1101)_2$: $4^1 \\equiv 4$, $4^4 \\equiv 256$, $4^8 \\equiv 429$; then $429\\cdot 256 \\equiv 484$, and $484 \\cdot 4 = 1936 \\equiv 445 \\pmod{497}$."
    },
    {
      id: "nt-q52",
      lectureId: "lec-8",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slides 9 & 12)",
      question: "In the RSA decryption proof $M^{ed} = M^{1 + k\\phi(n)} = M(M^{\\phi(n)})^k \\equiv M \\pmod n$, which theorem turns $M^{\\phi(n)}$ into $1 \\pmod n$ (for $\\gcd(M,n)=1$), and what handles the case $\\gcd(M,n) \\neq 1$?",
      options: [
        "Euclidean Algorithm; Goldbach's Conjecture",
        "Euler's Theorem; Chinese Remainder Theorem (CRT)",
        "Prime Number Theorem; Möbius Inversion",
        "Division Algorithm; Sieve of Eratosthenes"
      ],
      answerIndex: 1,
      explanation:
        "Euler's Theorem gives $M^{\\phi(n)} \\equiv 1 \\pmod n$ whenever $\\gcd(M,n)=1$; when $\\gcd(M,n) > 1$, CRT combines the congruences mod $p$ and mod $q$."
    }
  ],

  written: [
    // ==================== EASY (4 ITEMS) ====================
    {
      id: "nt-wr1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "NT - Written Questions.pdf (W2) & Section 1",
      marks: 4,
      type: "numerical",
      question:
        "Use the Division Algorithm $a = dq + r$ ($0 \\le r < d$) to find the quotient $q$ and remainder $r$ for: (a) $a = 101, d = 11$; (b) $a = -11, d = 3$; (c) $a = -994, d = 4$; (d) $a = -725, d = 6$.",
      modelAnswer:
        "(a) $101 = 11(9) + 2 \\implies q = 9,\\; r = 2$.\n(b) $-11 = 3(-4) + 1 \\implies q = -4,\\; r = 1$ (since $0 \\le 1 < 3$).\n(c) $-994 = 4(-249) + 2 \\implies q = -249,\\; r = 2$ (check: $4(-249) = -996$ and $-996 + 2 = -994$).\n(d) $-725 = 6(-121) + 1 \\implies q = -121,\\; r = 1$ (check: $6(-121) = -726$ and $-726 + 1 = -725$).",
      rubric: [
        "1 mark per part for correct $(q, r)$ satisfying $a = dq + r$ AND $0 \\le r < d$."
      ],
      commonTrap:
        "Writing negative remainders such as $-11 = 3(-3) + (-2)$ or $-725 = 6(-120) + (-5)$."
    },
    {
      id: "nt-wr2",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "NT - Written Questions.pdf (W14) & Section 2",
      marks: 4,
      type: "numerical",
      question:
        "Find $\\gcd(56, 72)$ using the Euclidean Algorithm and determine integers $x, y$ such that $56x + 72y = \\gcd(56, 72)$.",
      modelAnswer:
        "Step 1 (Euclidean Algorithm):\n$72 = 1(56) + 16$\n$56 = 3(16) + 8$\n$16 = 2(8) + 0$\nLast nonzero remainder is $8$, so $\\gcd(56, 72) = 8$.\n\nStep 2 (Back-Substitution):\n$8 = 56 - 3(16)$\nSubstitute $16 = 72 - 1(56)$:\n$8 = 56 - 3(72 - 56) = 56 - 3(72) + 3(56) = 4(56) - 3(72)$.\n\nTherefore, $x = 4$ and $y = -3$.\nCheck: $56(4) + 72(-3) = 224 - 216 = 8$.",
      rubric: [
        "1.5 marks for correct Euclidean Algorithm steps and $\\gcd = 8$.",
        "2 marks for clean backward substitution.",
        "0.5 marks for identifying $(x, y) = (4, -3)$ with verification."
      ],
      commonTrap:
        "Swapping $x$ and $y$ because $72 > 56$ came first in the Euclidean Algorithm."
    },
    {
      id: "nt-wr3",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "NT - Written Questions.pdf (W16) & Section 3",
      marks: 4,
      type: "numerical",
      question:
        "(a) Decide whether $14x + 21y = 10$ and $14x + 21y = 35$ have integer solutions. (b) Find the general integer solution of the solvable equation.",
      modelAnswer:
        "(a) Compute $d = \\gcd(14, 21) = 7$.\n• For $14x + 21y = 10$: $7 \\nmid 10$, so NO integer solution exists.\n• For $14x + 21y = 35$: $7 \\mid 35$, so infinitely many integer solutions exist.\n\n(b) Divide $14x + 21y = 35$ by $7$: $2x + 3y = 5$.\nBy inspection (or Extended Euclid), one particular solution is $(x_0, y_0) = (1, 1)$.\nWith $a/d = 2$ and $b/d = 3$, the general integer solution is:\n$$x = 1 + 3t, \\quad y = 1 - 2t, \\quad t \\in \\mathbb{Z}.$$\nCheck ($t = 2$): $(7, -3) \\implies 14(7) + 21(-3) = 98 - 63 = 35$.",
      rubric: [
        "1.5 marks for computing $\\gcd(14,21)=7$ and applying the solvability test to both equations.",
        "1 mark for finding a valid particular solution.",
        "1.5 marks for the general solution with $b/d = 3$, $-a/d = -2$, and $t \\in \\mathbb{Z}$."
      ],
      commonTrap:
        "Using $x = 1 + 21t$, $y = 1 - 14t$ instead of dividing the steps by $d = 7$."
    },
    {
      id: "nt-wr4",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "NT - Written Questions.pdf (W25, W27) & Section 5",
      marks: 4,
      type: "numerical",
      question:
        "Compute $\\phi(252)$, $\\phi(360)$, and $\\phi(1001)$, showing each canonical prime factorization clearly.",
      modelAnswer:
        "1. $252 = 2^2 \\cdot 3^2 \\cdot 7$:\n$$\\phi(252) = 252\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{7}\\right) = 252 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{6}{7} = 72.$$\n\n2. $360 = 2^3 \\cdot 3^2 \\cdot 5$:\n$$\\phi(360) = 360\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{5}\\right) = 360 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 96.$$\n\n3. $1001 = 7 \\cdot 11 \\cdot 13$:\n$$\\phi(1001) = (7-1)(11-1)(13-1) = 6 \\cdot 10 \\cdot 12 = 720.$$",
      rubric: [
        "1.5 marks for $\\phi(252) = 72$ with factorization.",
        "1.5 marks for $\\phi(360) = 96$ with factorization.",
        "1 mark for $\\phi(1001) = 720$ with $1001 = 7\\cdot 11\\cdot 13$."
      ],
      commonTrap:
        "Repeating $(1 - 1/2)$ or $(1 - 1/3)$ multiple times for higher exponents."
    },

    // ==================== MEDIUM (7 ITEMS) ====================
    {
      id: "nt-wr5",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "past",
      source: "NT - Written Questions.pdf (W6) & Lecture 1",
      marks: 6,
      type: "proof",
      question:
        "Prove that the square of any integer leaves remainder $0$ or $1$ when divided by $4$. Hence explain why $1999$ cannot be a perfect square.",
      modelAnswer:
        "By the Division Algorithm with $d = 2$, every integer $n$ is either even or odd:\n\n• Case 1 ($n$ even): Write $n = 2q$ ($q \\in \\mathbb{Z}$). Then $n^2 = (2q)^2 = 4q^2 = 4(q^2) + 0$, which leaves remainder $0$ upon division by $4$.\n\n• Case 2 ($n$ odd): Write $n = 2q + 1$ ($q \\in \\mathbb{Z}$). Then $n^2 = (2q+1)^2 = 4q^2 + 4q + 1 = 4(q^2 + q) + 1$, which leaves remainder $1$ upon division by $4$.\n\nTherefore, every perfect square has remainder $0$ or $1$ modulo $4$. $\\square$\n\nApplication to $1999$: Dividing by $4$ gives $1999 = 4(499) + 3$, which has remainder $3 \\notin \\{0, 1\\}$. Hence $1999$ cannot be a perfect square.",
      rubric: [
        "1 mark for invoking the Division Algorithm ($d = 2$).",
        "2 marks for Case 1 ($n = 2q$) and Case 2 ($n = 2q+1$) with explicit $4k$ and $4k+1$ forms.",
        "3 marks for dividing $1999 = 4(499) + 3$ and concluding $r = 3$ makes a square impossible."
      ],
      commonTrap:
        "Splitting into 4 cases ($4q, 4q+1, 4q+2, 4q+3$) still works, but wastes time compared to $d = 2$."
    },
    {
      id: "nt-wr6",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "past",
      source: "NT - Written Questions.pdf (W7) & Section 1",
      marks: 6,
      type: "proof",
      question:
        "Using the Division Algorithm, prove that $3 \\mid (n^3 - n)$ for every integer $n$.",
      modelAnswer:
        "By the Division Algorithm with $d = 3$, any integer $n$ satisfies $n = 3q$, $n = 3q + 1$, or $n = 3q + 2$ for some $q \\in \\mathbb{Z}$.\n\n• Case 1 ($n = 3q$): $n^3 - n = 27q^3 - 3q = 3(9q^3 - q)$.\n• Case 2 ($n = 3q + 1$): $n^3 - n = (27q^3 + 27q^2 + 9q + 1) - (3q + 1) = 27q^3 + 27q^2 + 6q = 3(9q^3 + 9q^2 + 2q)$.\n• Case 3 ($n = 3q + 2$): $n^3 - n = (27q^3 + 54q^2 + 36q + 8) - (3q + 2) = 27q^3 + 54q^2 + 33q + 6 = 3(9q^3 + 18q^2 + 11q + 2)$.\n\nIn every case, the parenthesized factor is an integer, so $3 \\mid (n^3 - n)$. $\\square$",
      rubric: [
        "1 mark for stating the 3 Division Algorithm cases.",
        "1.5 marks each for Cases 1, 2, and 3 correctly expanded and factored.",
        "0.5 marks for concluding $3 \\mid (n^3 - n)$."
      ],
      commonTrap:
        "Incorrectly expanding $(3q+1)^3$ as $27q^3 + 18q^2 + 6q + 1$ instead of $27q^3 + 27q^2 + 9q + 1$."
    },
    {
      id: "nt-wr7",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "NT - Written Questions.pdf (W10) & Section 2",
      marks: 6,
      type: "numerical",
      question:
        "Use the Euclidean Algorithm to find $\\gcd(1769, 2378)$, then find integers $x, y$ such that $1769x + 2378y = \\gcd(1769, 2378)$.",
      modelAnswer:
        "Step 1 (Euclidean Algorithm):\n$2378 = 1(1769) + 609$\n$1769 = 2(609) + 551$\n$609 = 1(551) + 58$\n$551 = 9(58) + 29$\n$58 = 2(29) + 0$\nThus $\\gcd(1769, 2378) = 29$.\n\nStep 2 (Back-Substitution):\n$29 = 551 - 9(58)$\n$= 551 - 9(609 - 551) = 10(551) - 9(609)$\n$= 10(1769 - 2\\cdot 609) - 9(609) = 10(1769) - 29(609)$\n$= 10(1769) - 29(2378 - 1769) = 39(1769) - 29(2378)$.\n\nHence $x = 39$ and $y = -29$.\nCheck: $39(1769) - 29(2378) = 68{,}991 - 68{,}962 = 29$.",
      rubric: [
        "2.5 marks for all 5 Euclidean division steps and $\\gcd = 29$.",
        "3 marks for step-by-step back-substitution.",
        "0.5 marks for final $(x, y) = (39, -29)$ and verification."
      ],
      commonTrap:
        "Sign error when substituting $609 = 2378 - 1769$ inside $-29(609)$ (must become $-29(2378) + 29(1769)$)."
    },
    {
      id: "nt-wr8",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "NT - Written Questions.pdf (W22, W24) & Section 4",
      marks: 6,
      type: "short",
      question:
        "(a) Factor $360$ into primes and find the smallest positive integer $k$ such that $360k$ is a perfect square. (b) Explain why Goldbach's Conjecture implies every odd integer $n > 7$ is a sum of three odd primes, and illustrate with $n = 21$.",
      modelAnswer:
        "(a) $360 = 2^3 \\cdot 3^2 \\cdot 5^1$.\nA positive integer is a perfect square iff every prime exponent is even. Here the exponents of $2$ (which is $3$) and $5$ (which is $1$) are odd. Multiplying by $k = 2 \\cdot 5 = 10$ gives $3600 = 2^4 \\cdot 3^2 \\cdot 5^2 = 60^2$. Thus $k = 10$.\n\n(b) Let $n > 7$ be odd. Then $n - 3$ is even and $n - 3 > 4$. Assuming Goldbach's Conjecture, $n - 3 = p + q$ for primes $p, q$. Neither $p$ nor $q$ can equal $2$: if $p = 2$, then $q = n - 5 > 2$ would be an even prime, impossible. Hence $p, q$ are both odd primes, and $n = 3 + p + q$ is a sum of three odd primes.\nIllustration ($n = 21$): $21 - 3 = 18 = 7 + 11 \\implies 21 = 3 + 7 + 11$ (or $3 + 5 + 13$).",
      rubric: [
        "2.5 marks for $360 = 2^3\\cdot 3^2\\cdot 5$ and $k = 10$ with even-exponent justification.",
        "2.5 marks for the Goldbach argument including ruling out $p = 2$.",
        "1 mark for valid representation of $21$ as a sum of three odd primes."
      ],
      commonTrap:
        "Forgetting to explain why $p$ and $q$ must be ODD primes (since $n - 3 > 4$, $2 + (n-5)$ cannot be a sum of two primes)."
    },
    {
      id: "nt-wr9",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 4, 6–7, 12–13)",
      marks: 6,
      type: "numerical",
      question:
        "(a) Solve the linear congruence $4x \\equiv 6 \\pmod{10}$, listing all incongruent solutions modulo $10$. (b) Use Fermat's Little Theorem to evaluate $7^{100} \\bmod 13$ and $3^{200} \\bmod 17$.",
      modelAnswer:
        "(a) Compute $g = \\gcd(4, 10) = 2$. Since $2 \\mid 6$, there are exactly $2$ incongruent solutions mod $10$.\nDivide by $2$: $2x \\equiv 3 \\pmod 5$. Since $2^{-1} \\equiv 3 \\pmod 5$, $x \\equiv 9 \\equiv 4 \\pmod 5$.\nLifting to mod $10$: $x \\equiv 4, 9 \\pmod{10}$. Check: $4(4) = 16 \\equiv 6$ and $4(9) = 36 \\equiv 6 \\pmod{10}$.\n\n(b) For $7^{100} \\bmod 13$: $13$ is prime and $13 \\nmid 7$, so $7^{12} \\equiv 1 \\pmod{13}$. Since $100 = 8(12) + 4$, $7^{100} \\equiv 7^4 = (7^2)^2 = 49^2 \\equiv 10^2 = 100 \\equiv 9 \\pmod{13}$.\nFor $3^{200} \\bmod 17$: $17$ is prime and $17 \\nmid 3$, so $3^{16} \\equiv 1 \\pmod{17}$. Since $200 = 12(16) + 8$, $3^{200} \\equiv 3^8 \\equiv (81)^2 \\equiv 13^2 = 169 \\equiv 16 \\pmod{17}$.",
      rubric: [
        "2 marks for $x \\equiv 4, 9 \\pmod{10}$ with $g = 2$ check.",
        "2 marks for $7^{100} \\equiv 9 \\pmod{13}$ via Fermat.",
        "2 marks for $3^{200} \\equiv 16 \\pmod{17}$ via Fermat."
      ],
      commonTrap:
        "Missing the second solution $x = 9$ in part (a), or reducing exponents mod $p$ instead of mod $p - 1$."
    },
    {
      id: "nt-wr10",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slides 5–10)",
      marks: 6,
      type: "numerical",
      question:
        "(a) Evaluate $\\mu(77)$, $\\mu(97)$, and $\\mu(360)$, and verify the identity $\\sum_{d \\mid 30} \\mu(d) = 0$. (b) Compute $Q(30)$, the number of squarefree integers $\\le 30$, using $Q(x) = \\sum_{d \\ge 1} \\mu(d)\\lfloor x/d^2 \\rfloor$.",
      modelAnswer:
        "(a) • $77 = 7 \\cdot 11$ ($k=2$ distinct primes) $\\implies \\mu(77) = (-1)^2 = +1$.\n• $97$ is prime ($k=1$) $\\implies \\mu(97) = -1$.\n• $360 = 2^3 \\cdot 3^2 \\cdot 5$ (has square factors) $\\implies \\mu(360) = 0$.\n\nDivisors of $30$: $1, 2, 3, 5, 6, 10, 15, 30$.\nCorresponding $\\mu(d)$: $1, -1, -1, -1, +1, +1, +1, -1$.\nSum $= 1 - 3 + 3 - 1 = 0$.\n\n(b) Only $d \\le \\sqrt{30} \\approx 5.47$ contribute:\n• $d = 1$: $(+1)\\lfloor 30/1 \\rfloor = +30$\n• $d = 2$: $(-1)\\lfloor 30/4 \\rfloor = -7$\n• $d = 3$: $(-1)\\lfloor 30/9 \\rfloor = -3$\n• $d = 4$: $(0)\\lfloor 30/16 \\rfloor = 0$\n• $d = 5$: $(-1)\\lfloor 30/25 \\rfloor = -1$\nThus $Q(30) = 30 - 7 - 3 - 1 = 19$.",
      rubric: [
        "1.5 marks for $\\mu(77), \\mu(97), \\mu(360)$.",
        "2 marks for listing all 8 divisors of $30$ and verifying sum $= 0$.",
        "2.5 marks for $Q(30) = 19$ with correct floor values and $\\mu(4) = 0$."
      ],
      commonTrap:
        "Missing divisors of $30$ (such as $10$ or $15$) or subtracting $1$ for $d = 4$ in $Q(30)$."
    },
    {
      id: "nt-wr11",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slide 13)",
      marks: 6,
      type: "numerical",
      question:
        "An RSA system uses $p = 3$, $q = 11$, and $e = 3$. (a) Find $n$, $\\phi(n)$, and the private key $d$. (b) Encrypt the message $M = 4$, then decrypt the ciphertext $C$ to recover $M$. (c) State why $M < n$ is required.",
      modelAnswer:
        "(a) $n = 3 \\cdot 11 = 33$, $\\phi(33) = (3-1)(11-1) = 20$.\nSince $\\gcd(3, 20) = 1$, find $d \\equiv 3^{-1} \\pmod{20}$: $3 \\cdot 7 = 21 \\equiv 1 \\pmod{20} \\implies d = 7$.\nPublic key: $(33, 3)$; Private key: $d = 7$.\n\n(b) Encrypt $M = 4$:\n$$C = 4^3 \\bmod 33 = 64 \\bmod 33 = 31.$$\nDecrypt $C = 31$ (note $31 \\equiv -2 \\pmod{33}$):\n$$M = 31^7 \\bmod 33 \\equiv (-2)^7 = -128 \\equiv -128 + 4(33) = -128 + 132 = 4 \\pmod{33}.$$\n(Or via squaring: $31^2 \\equiv 4$, $31^4 \\equiv 16$, $31^7 = 31^4\\cdot 31^2\\cdot 31 \\equiv 16\\cdot 4\\cdot 31 = 64\\cdot 31 \\equiv 31\\cdot 31 \\equiv 4$.)\n\n(c) If $M \\ge n$, reduction modulo $n$ collapses distinct messages $M$ and $M \\bmod n$ to the same ciphertext, losing information and preventing unique recovery.",
      rubric: [
        "2 marks for $n = 33$, $\\phi(33) = 20$, and $d = 7$.",
        "3 marks for $C = 31$ and verifying $31^7 \\equiv 4 \\pmod{33}$.",
        "1 mark for explaining information loss when $M \\ge n$."
      ],
      commonTrap:
        "Computing $31^7$ raw without reducing mod $33$ at intermediate steps (or using $-2 \\equiv 31 \\pmod{33}$)."
    },

    // ==================== HARD (7 ITEMS) ====================
    {
      id: "nt-wr12",
      lectureId: "lec-1",
      difficulty: "hard",
      origin: "past",
      source: "NT - Written Questions.pdf (W8)",
      marks: 6,
      type: "proof",
      question:
        "Prove that if $n$ is an odd integer, then $8 \\mid (n^2 - 1)$.",
      modelAnswer:
        "Since $n$ is odd, write $n = 2q + 1$ for some integer $q$. Then:\n$$n^2 - 1 = (2q + 1)^2 - 1 = 4q^2 + 4q = 4q(q + 1).$$\nNow apply the Division Algorithm ($d = 2$) to $q$:\n• Case 1 ($q$ even): $q = 2s$ ($s \\in \\mathbb{Z}$). Then $n^2 - 1 = 4(2s)(2s + 1) = 8s(2s + 1)$, which is divisible by $8$.\n• Case 2 ($q$ odd): $q = 2s + 1$ ($s \\in \\mathbb{Z}$). Then $n^2 - 1 = 4(2s + 1)(2s + 2) = 8(2s + 1)(s + 1)$, which is divisible by $8$.\n\nIn both cases, $8 \\mid (n^2 - 1)$. $\\square$",
      rubric: [
        "2 marks for writing $n = 2q + 1$ and factoring $n^2 - 1 = 4q(q + 1)$.",
        "3 marks for proving $2 \\mid q(q + 1)$ rigorously via parity cases.",
        "1 mark for factoring out $8$ and concluding $8 \\mid (n^2 - 1)$."
      ],
      commonTrap:
        "Leaving $4q(q+1)$ without proving that one of two consecutive integers $q, q+1$ is even."
    },
    {
      id: "nt-wr13",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "past",
      source: "NT - Written Questions.pdf (W11, W12)",
      marks: 6,
      type: "proof",
      question:
        "(a) Prove Euclid's Lemma: if $\\gcd(a, b) = 1$ and $a \\mid bc$, then $a \\mid c$. (b) Prove that if $\\gcd(a, b) = 1$, then $\\gcd(a + b, a - b)$ is $1$ or $2$.",
      modelAnswer:
        "(a) Since $\\gcd(a, b) = 1$, by Bézout's Theorem there exist integers $x, y$ with $ax + by = 1$. Multiplying by $c$ gives $c = acx + bcy$. Clearly $a \\mid acx$, and since $a \\mid bc$, $a \\mid bcy$. Therefore $a \\mid (acx + bcy) = c$. $\\square$\n\n(b) Let $g = \\gcd(a + b, a - b)$. Then $g \\mid (a + b)$ and $g \\mid (a - b)$, so $g$ divides their sum $(a+b)+(a-b) = 2a$ and their difference $(a+b)-(a-b) = 2b$. Since $\\gcd(a, b) = 1$, there exist integers $x, y$ with $ax + by = 1$, hence $2ax + 2by = 2$. Because $g \\mid 2a$ and $g \\mid 2b$, we get $g \\mid (2ax + 2by) = 2$. Since $g > 0$, the only positive divisors of $2$ are $1$ and $2$, so $g = 1$ or $g = 2$. $\\square$",
      rubric: [
        "3 marks for Euclid's Lemma via Bézout $ax + by = 1$ (no circular prime-factorization argument).",
        "3 marks for showing $g \\mid 2a$, $g \\mid 2b$, hence $g \\mid 2$, and concluding $g \\in \\{1, 2\\}$."
      ],
      commonTrap:
        "Using the Fundamental Theorem of Arithmetic to prove Euclid's Lemma (circular logic!)."
    },
    {
      id: "nt-wr14",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "past",
      source: "NT - Written Questions.pdf (W21, W23)",
      marks: 6,
      type: "proof",
      question:
        "(a) Prove that an integer $a > 1$ is a perfect square if and only if every exponent in its canonical prime factorization is even. (b) Show that if $2^k - 1$ is prime, then $k$ is odd, except for $k = 2$.",
      modelAnswer:
        "(a) ($\\Rightarrow$) Suppose $a = m^2$ where $m > 1$ has canonical factorization $m = \\prod_{i=1}^r p_i^{r_i}$. Then $a = m^2 = \\prod_{i=1}^r p_i^{2r_i}$. By uniqueness in the Fundamental Theorem of Arithmetic, this is the canonical factorization of $a$, and every exponent $2r_i$ is even.\n($\\Leftarrow$) Suppose $a = \\prod_{i=1}^r p_i^{2r_i}$. Letting $m = \\prod_{i=1}^r p_i^{r_i} \\in \\mathbb{Z}$, we have $a = m^2$, so $a$ is a perfect square. $\\square$\n\n(b) Suppose for contradiction that $p = 2^k - 1$ is prime with $k$ even and $k > 2$. Write $k = 2m$ ($m \\ge 2$). Then:\n$$2^k - 1 = 2^{2m} - 1 = (2^m - 1)(2^m + 1).$$\nSince $m \\ge 2$, both $2^m - 1 \\ge 3 > 1$ and $2^m + 1 \\ge 5 > 1$, so $p$ is composite — contradiction. Thus $k$ is odd (except $k = 2$, which gives $2^2 - 1 = 3$). $\\square$",
      rubric: [
        "3 marks for Part (a): 1.5 marks per direction (must invoke uniqueness for $\\Rightarrow$).",
        "3 marks for Part (b): factoring $2^{2m}-1$ AND proving both factors are $> 1$ for $m \\ge 2$."
      ],
      commonTrap:
        "Forgetting one direction of the 'if and only if' proof or omitting the check $2^m - 1 > 1$."
    },
    {
      id: "nt-wr15",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "past",
      source: "NT - Written Questions.pdf (W26, W30)",
      marks: 6,
      type: "proof",
      question:
        "(a) Prove that $\\phi(p^a) = p^a - p^{a-1}$ for any prime $p$ and integer $a \\ge 1$. (b) Prove that $\\phi(n)$ is even for every integer $n > 2$.",
      modelAnswer:
        "(a) Among $1, 2, \\dots, p^a$, an integer $k$ is NOT coprime to $p^a$ iff $p \\mid k$ (since $p$ is the sole prime factor of $p^a$). The multiples of $p$ in this range are $p, 2p, \\dots, p^{a-1}\\cdot p$, giving $p^{a-1}$ excluded integers. Hence $\\phi(p^a) = p^a - p^{a-1}$. $\\square$\n\n(b) Let $U_n = \\{k : 1 \\le k \\le n-1,\\; \\gcd(k, n) = 1\\}$. For each $k \\in U_n$, we have $1 \\le n-k \\le n-1$ and $\\gcd(n-k, n) = \\gcd(k, n) = 1$, so $n-k \\in U_n$. Moreover, $k \\neq n-k$: if $k = n-k$, then $k = n/2$, so $\\gcd(n/2, n) = n/2 > 1$ (because $n > 2$), contradicting $k \\in U_n$. Thus $U_n$ partitions into disjoint pairs $\\{k, n-k\\}$, proving $\\phi(n) = |U_n|$ is even. $\\square$",
      rubric: [
        "2.5 marks for counting multiples of $p$ in $[1, p^a]$ and subtracting.",
        "3.5 marks for pairing $k \\leftrightarrow n-k$, verifying $\\gcd(n-k,n)=1$, and proving $k \\neq n-k$ for $n > 2$."
      ],
      commonTrap:
        "Not proving $k \\neq n - k$ in Part (b) — that step is essential to show why $n > 2$ is needed."
    },
    {
      id: "nt-wr16",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 6.pdf (Slides 8, 10–11)",
      marks: 6,
      type: "numerical",
      question:
        "(a) Solve the system of congruences $x \\equiv 2 \\pmod 3$, $x \\equiv 3 \\pmod 5$, $x \\equiv 2 \\pmod 7$ using the Chinese Remainder Theorem. (b) Solve $x \\equiv 1 \\pmod 5$, $x \\equiv 4 \\pmod 6$.",
      modelAnswer:
        "(a) Moduli $3, 5, 7$ are pairwise coprime; $M = 3 \\cdot 5 \\cdot 7 = 105$.\n$M_1 = 35 \\equiv 2 \\pmod 3 \\implies y_1 = 2$.\n$M_2 = 21 \\equiv 1 \\pmod 5 \\implies y_2 = 1$.\n$M_3 = 15 \\equiv 1 \\pmod 7 \\implies y_3 = 1$.\n$$x \\equiv 2(35)(2) + 3(21)(1) + 2(15)(1) = 140 + 63 + 30 = 233 \\equiv 23 \\pmod{105}.$$\nCheck: $23 \\bmod 3 = 2$, $23 \\bmod 5 = 3$, $23 \\bmod 7 = 2$.\n\n(b) Since $\\gcd(5, 6) = 1$, a unique solution exists mod $30$.\nFrom $x \\equiv 1 \\pmod 5$, write $x = 1 + 5k$.\nSubstitute into $x \\equiv 4 \\pmod 6$: $1 + 5k \\equiv 4 \\pmod 6 \\implies 5k \\equiv 3 \\pmod 6$.\nSince $5 \\cdot 5 = 25 \\equiv 1 \\pmod 6$, $5^{-1} \\equiv 5 \\pmod 6$, so $k \\equiv 15 \\equiv 3 \\pmod 6$.\nThus $x = 1 + 5(3) = 16 \\pmod{30}$. Check: $16 = 3(5) + 1$ and $16 = 2(6) + 4$.",
      rubric: [
        "3.5 marks for Part (a): verifying coprimality, computing $M_i, y_i$, and reducing $233 \\equiv 23 \\pmod{105}$.",
        "2.5 marks for Part (b): substitution, inverse $5^{-1} \\equiv 5 \\pmod 6$, and $x \\equiv 16 \\pmod{30}$."
      ],
      commonTrap:
        "Forgetting to reduce $233$ modulo $105$ or forgetting the modulus $\\pmod{30}$ in the final answer."
    },
    {
      id: "nt-wr17",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 7.pdf (Slides 6–9)",
      marks: 6,
      type: "proof",
      question:
        "(a) State the Möbius Inversion Formula and explain how it yields $\\phi(n) = \\sum_{d \\mid n} \\mu(n/d) d$ from $\\sum_{d \\mid n} \\phi(d) = n$. (b) Compute $\\phi(12)$ explicitly via this inversion formula and verify against the product formula.",
      modelAnswer:
        "(a) Möbius Inversion Formula: If $f(n) = \\sum_{d \\mid n} g(d)$ for all $n \\ge 1$, then\n$$g(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) f(d).$$\nApplying this with $g(d) = \\phi(d)$ and $f(n) = n$ (using Gauss's identity $\\sum_{d \\mid n} \\phi(d) = n$) directly gives:\n$$\\phi(n) = \\sum_{d \\mid n} \\mu\\!\\left(\\frac{n}{d}\\right) d.$$\n\n(b) For $n = 12$, the divisors are $d \\in \\{1, 2, 3, 4, 6, 12\\}$:\n• $d=1$: $\\mu(12)\\cdot 1 = 0$\n• $d=2$: $\\mu(6)\\cdot 2 = (+1)(2) = +2$\n• $d=3$: $\\mu(4)\\cdot 3 = 0$\n• $d=4$: $\\mu(3)\\cdot 4 = (-1)(4) = -4$\n• $d=6$: $\\mu(2)\\cdot 6 = (-1)(6) = -6$\n• $d=12$: $\\mu(1)\\cdot 12 = (+1)(12) = +12$\nSum $= 0 + 2 + 0 - 4 - 6 + 12 = 4$.\nVerification: $12 = 2^2 \\cdot 3 \\implies \\phi(12) = 12(1 - 1/2)(1 - 1/3) = 4$.",
      rubric: [
        "2.5 marks for exact statement of Möbius Inversion and derivation of $\\phi(n) = \\sum_{d\\mid n}\\mu(n/d)d$.",
        "3 marks for evaluating all 6 divisor terms accurately.",
        "0.5 marks for verifying $\\phi(12) = 4$."
      ],
      commonTrap:
        "Swapping $\\mu(n/d)$ with $\\mu(d)$ (which would give $1 - 2 - 3 + 0 + 6 + 0 = 2 \\neq 4$!)."
    },
    {
      id: "nt-wr18",
      lectureId: "lec-8",
      difficulty: "hard",
      origin: "predicted",
      source: "NT - Lecture 8.pdf (Slides 8 & 12)",
      marks: 6,
      type: "proof",
      question:
        "(a) Prove that RSA decryption recovers the original plaintext $M$ ($0 \\le M < n$) when $\\gcd(M, n) = 1$, and explain briefly why it still holds when $\\gcd(M, n) \\neq 1$. (b) Compute $4^{13} \\bmod 497$ using Square-and-Multiply.",
      modelAnswer:
        "(a) In RSA, $n = pq$ ($p, q$ distinct primes), $\\phi(n) = (p-1)(q-1)$, and $ed \\equiv 1 \\pmod{\\phi(n)}$, so $ed = 1 + k\\phi(n)$ for some integer $k \\ge 1$.\nCiphertext is $C \\equiv M^e \\pmod n$. Decrypting yields:\n$$C^d \\equiv (M^e)^d = M^{ed} = M^{1 + k\\phi(n)} = M \\cdot (M^{\\phi(n)})^k \\pmod n.$$\nSince $\\gcd(M, n) = 1$, Euler's Theorem gives $M^{\\phi(n)} \\equiv 1 \\pmod n$, so:\n$$C^d \\equiv M \\cdot 1^k = M \\pmod n.$$\nBecause $0 \\le M < n$, $C^d \\bmod n = M$ exactly. $\\square$\nIf $\\gcd(M, n) \\neq 1$, then $M^{ed} \\equiv M \\pmod p$ and $M^{ed} \\equiv M \\pmod q$ each hold separately (by Fermat's Little Theorem or $0 \\equiv 0$), so by the Chinese Remainder Theorem, $M^{ed} \\equiv M \\pmod{pq}$ still holds.\n\n(b) Write $13 = (1101)_2 = 8 + 4 + 1$:\n$4^1 \\equiv 4$, $4^2 \\equiv 16$, $4^4 \\equiv 256$, $4^8 \\equiv 256^2 = 65{,}536 \\equiv 429 \\pmod{497}$.\nMultiply 1-bit powers: $429 \\cdot 256 = 109{,}824 \\equiv 484 \\pmod{497}$, then $484 \\cdot 4 = 1{,}936 \\equiv 445 \\pmod{497}$.\nAnswer: $4^{13} \\equiv 445 \\pmod{497}$.",
      rubric: [
        "3 marks for the 3-line Euler's Theorem proof + $0 \\le M < n$ + CRT remark.",
        "3 marks for binary decomposition $13 = 8+4+1$, squaring table, and final reduction $445$."
      ],
      commonTrap:
        "Writing $ed = 1 + kn$ instead of $1 + k\\phi(n)$ in the RSA proof."
    }
  ],

  flashcards: [
    {
      id: "nt-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Formal definition of divisibility ($a \\mid b$)",
      back: "For integers $a, b$ ($a \\neq 0$), $a \\mid b$ iff there exists an integer $k \\in \\mathbb{Z}$ such that $b = ak$.",
      hint: "Does $k$ have to be positive?"
    },
    {
      id: "nt-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Does $7 \\mid 0$? Does $0 \\mid 7$?",
      back: "$7 \\mid 0$ is TRUE ($0 = 7 \\cdot 0$, $k = 0$). $0 \\mid 7$ is FALSE (no integer $k$ satisfies $7 = 0 \\cdot k$).",
      hint: "Substitute into $b = ak$."
    },
    {
      id: "nt-f3",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "State the Linear Combination Property of divisibility.",
      back: "If $a \\mid b$ and $a \\mid c$, then $a \\mid (mb + nc)$ for ALL integers $m, n$.",
      hint: "Covers addition, subtraction, and arbitrary integer multiples."
    },
    {
      id: "nt-f4",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "State the Division Algorithm and its exact remainder bounds.",
      back: "For any $a \\in \\mathbb{Z}$ and $d > 0$, there exist UNIQUE $q, r \\in \\mathbb{Z}$ such that $a = dq + r$ and $0 \\le r < d$.",
      hint: "Can $r$ ever be negative or equal to $d$?"
    },
    {
      id: "nt-f5",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Possible remainders of $n^2$ when divided by $4$ (and proof idea).",
      back: "Only $0$ or $1$. Proof: $n = 2q \\implies n^2 = 4q^2$ (rem $0$); $n = 2q+1 \\implies n^2 = 4(q^2+q) + 1$ (rem $1$).",
      hint: "Use Division Algorithm with $d = 2$."
    },
    {
      id: "nt-f6",
      lectureId: "lec-1",
      difficulty: "hard",
      front: "How do you prove $8 \\mid (n^2 - 1)$ for every odd integer $n$?",
      back: "Write $n = 2q+1 \\implies n^2 - 1 = 4q(q+1)$. Split $q$ into even ($2s$) and odd ($2s+1$) cases to show $2 \\mid q(q+1)$, giving $8 \\mid 4q(q+1)$.",
      hint: "Factor out $4$, then look at two consecutive integers."
    },
    {
      id: "nt-f7",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "What is $\\gcd(0, b)$ for $b \\neq 0$, and what sign does $\\gcd(a, b)$ always have?",
      back: "$\\gcd(0, b) = |b|$. The GCD is ALWAYS positive ($> 0$), and $\\gcd(-a, -b) = \\gcd(|a|, |b|)$.",
      hint: "Example: $\\gcd(0, -17) = ?$"
    },
    {
      id: "nt-f8",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "State Bézout's Theorem (Theorem 2.3) & Test for Relative Primality (Theorem 2.4).",
      back: "$\\gcd(a,b) = ax + by$ for some $x, y \\in \\mathbb{Z}$. Moreover, $\\gcd(a,b) = 1 \\iff \\exists x, y \\in \\mathbb{Z}$ with $ax + by = 1$.",
      hint: "Linear combination representation of GCD."
    },
    {
      id: "nt-f9",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "State Euclid's Lemma (Theorem 2.5) and its mandatory precondition.",
      back: "If $a \\mid bc$ AND $\\gcd(a, b) = 1$, then $a \\mid c$. Without $\\gcd(a, b) = 1$, it FAILS (e.g., $6 \\mid 4\\cdot 3$ but $6 \\nmid 3$).",
      hint: "Cancellation law for divisibility."
    },
    {
      id: "nt-f10",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "State the Product Divisibility Corollary and a counterexample when coprimality fails.",
      back: "If $a \\mid c$, $b \\mid c$, and $\\gcd(a, b) = 1$, then $ab \\mid c$. Counterexample: $6 \\mid 24$ and $8 \\mid 24$, but $48 \\nmid 24$.",
      hint: "Why can't you just multiply $6 \\times 8$?"
    },
    {
      id: "nt-f11",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "Key Lemma behind the Euclidean Algorithm & worst-case inputs.",
      back: "If $a = qb + r$, then $\\gcd(a, b) = \\gcd(b, r)$. The last nonzero remainder is the GCD. Worst-case inputs are consecutive Fibonacci numbers (e.g., $34, 21$ take $7$ divisions).",
      hint: "Why does replacing $(a, b)$ by $(b, r)$ preserve the GCD?"
    },
    {
      id: "nt-f12",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Scaling GCD (Theorem 2.7) & GCD–LCM Identity.",
      back: "$\\gcd(ka, kb) = |k|\\gcd(a, b)$. For positive $a, b$: $\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab$.",
      hint: "Also: $\\gcd(a/d, b/d) = 1$ when $d = \\gcd(a,b)$."
    },
    {
      id: "nt-f13",
      lectureId: "lec-2",
      difficulty: "hard",
      front: "If $\\gcd(a, b) = 1$, what are the possible values of $\\gcd(a+b, a-b)$?",
      back: "Only $1$ or $2$. Proof: $g \\mid (a+b)+(a-b) = 2a$ and $g \\mid 2b \\implies g \\mid \\gcd(2a,2b) = 2$.",
      hint: "Add and subtract $(a+b)$ and $(a-b)$."
    },
    {
      id: "nt-f14",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Solvability Theorem for Linear Diophantine Equation $ax + by = c$.",
      back: "$ax + by = c$ has integer solutions iff $d = \\gcd(a, b)$ divides $c$. Always test $d \\mid c$ FIRST!",
      hint: "What if $d \\nmid c$?"
    },
    {
      id: "nt-f15",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "General Integer Solution formula for $ax + by = c$ given particular solution $(x_0, y_0)$.",
      back: "$$x = x_0 + \\frac{b}{d}t, \\quad y = y_0 - \\frac{a}{d}t, \\quad t \\in \\mathbb{Z}$$ where $d = \\gcd(a, b)$.",
      hint: "Notice the swapped coefficients and opposite signs!"
    },
    {
      id: "nt-f16",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "Is $1$ prime, composite, or neither? What is the only even prime?",
      back: "$1$ is NEITHER prime nor composite (it has only 1 positive divisor, not 2). $2$ is the only even prime.",
      hint: "A prime must have exactly two positive divisors."
    },
    {
      id: "nt-f17",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "State the Fundamental Theorem of Arithmetic & Trial Division Bound.",
      back: "Every integer $n > 1$ factors uniquely (up to order) into primes. To test if $n$ is prime, test only primes $p \\le \\sqrt{n}$.",
      hint: "Why stop at $\\sqrt{n}$?"
    },
    {
      id: "nt-f18",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Canonical factorization tests for: Perfect Square vs. Square-Free.",
      back: "Perfect square $\\iff$ EVERY prime exponent is EVEN. Square-free $\\iff$ EVERY prime exponent is $1$ (no $p^2 \\mid n$).",
      hint: "Check $360 = 2^3\\cdot 3^2\\cdot 5$: neither!"
    },
    {
      id: "nt-f19",
      lectureId: "lec-4",
      difficulty: "hard",
      front: "Mersenne Prime Exponent Theorem & Counterexample to its Converse.",
      back: "If $2^k - 1$ is prime, then $k$ is odd (or $k = 2$). Converse is FALSE: $k = 11$ is prime, yet $2^{11} - 1 = 2047 = 23 \\cdot 89$ is composite.",
      hint: "Factor $2^{2m} - 1$."
    },
    {
      id: "nt-f20",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "State Goldbach's Conjecture and its odd-integer corollary.",
      back: "Conjecture (unproved): Every even integer $> 2$ is a sum of two primes. Corollary: Every odd integer $n > 7$ is a sum of three odd primes (apply Goldbach to $n - 3 > 4$).",
      hint: "Does computer verification prove it?"
    },
    {
      id: "nt-f21",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "Euler's Totient Function $\\phi(n)$: definition, $\\phi(1)$, $\\phi(p)$, and $\\phi(p^a)$.",
      back: "$\\phi(n) =$ count of $1 \\le k \\le n$ with $\\gcd(k, n) = 1$. $\\phi(1) = 1$, $\\phi(p) = p - 1$, $\\phi(p^a) = p^a - p^{a-1}$.",
      hint: "Special case: $\\phi(2^k) = 2^{k-1}$."
    },
    {
      id: "nt-f22",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "General Product Formula for $\\phi(n)$ and its #1 exam pitfall.",
      back: "$\\phi(n) = n \\prod_{p \\mid n} (1 - 1/p)$ over DISTINCT prime divisors $p$. Pitfall: NEVER repeat $(1 - 1/p)$ for exponent multiplicities!",
      hint: "Example: $\\phi(144) = 144(1/2)(2/3) = 48$."
    },
    {
      id: "nt-f23",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Multiplicativity of $\\phi(n)$ and a counterexample without coprimality.",
      back: "If $\\gcd(m, n) = 1$, then $\\phi(mn) = \\phi(m)\\phi(n)$. Counterexample when $\\gcd \\neq 1$: $\\phi(9) = 6 \\neq 4 = \\phi(3)\\phi(3)$.",
      hint: "Always check $\\gcd(m, n) = 1$ first!"
    },
    {
      id: "nt-f24",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "When is $\\phi(n) = 1$? What is the parity of $\\phi(n)$ for $n > 2$?",
      back: "$\\phi(n) = 1 \\iff n = 1$ or $n = 2$. For all $n > 2$, $\\phi(n)$ is ALWAYS EVEN (coprimes pair up as $\\{k, n-k\\}$ with $k \\neq n-k$).",
      hint: "Why can't $k = n/2$ be coprime to $n$ when $n > 2$?"
    },
    {
      id: "nt-f25",
      lectureId: "lec-6",
      difficulty: "easy",
      front: "Definition of $a \\equiv b \\pmod m$ and Cancellation Law.",
      back: "$a \\equiv b \\pmod m \\iff m \\mid (a - b)$. Cancellation: $ac \\equiv bc \\pmod m \\implies a \\equiv b \\pmod{m / \\gcd(c, m)}$.",
      hint: "When does the modulus stay $m$?"
    },
    {
      id: "nt-f26",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Solvability and number of solutions of $ax \\equiv b \\pmod m$.",
      back: "Solvable iff $g = \\gcd(a, m) \\mid b$. When solvable, there are EXACTLY $g$ incongruent solutions modulo $m$: $x_0 + k(m/g)$ for $k = 0, \\dots, g-1$.",
      hint: "Divide $a, b, m$ all by $g$ first."
    },
    {
      id: "nt-f27",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "State the Chinese Remainder Theorem (CRT) and its construction formula.",
      back: "If $m_1, \\dots, m_k$ are PAIRWISE COPRIME, then $x \\equiv a_i \\pmod{m_i}$ has a unique solution mod $M = \\prod m_i$: $x \\equiv \\sum a_i M_i y_i \\pmod M$, where $M_i = M/m_i$ and $M_i y_i \\equiv 1 \\pmod{m_i}$.",
      hint: "What condition on $m_1, \\dots, m_k$ is mandatory?"
    },
    {
      id: "nt-f28",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Compare Fermat's Little Theorem and Euler's Theorem.",
      back: "Fermat: $p$ prime, $p \\nmid a \\implies a^{p-1} \\equiv 1 \\pmod p$. Euler (general): $\\gcd(a, m) = 1 \\implies a^{\\phi(m)} \\equiv 1 \\pmod m$.",
      hint: "Fermat is the special case $m = p$ prime ($\\phi(p) = p-1$)."
    },
    {
      id: "nt-f29",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "State the Prime Number Theorem (PNT) and key $\\pi(x)$ benchmarks.",
      back: "$\\pi(x) \\sim \\frac{x}{\\ln x}$ as $x \\to \\infty$. Benchmarks: $\\pi(10)=4$, $\\pi(30)=10$, $\\pi(50)=15$, $\\pi(100)=25$, $\\pi(1000)=168$.",
      hint: "What does $\\pi(x)$ count?"
    },
    {
      id: "nt-f30",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "Piecewise definition of the Möbius function $\\mu(n)$.",
      back: "$\\mu(1) = 1$; $\\mu(n) = 0$ if $n$ has a squared prime factor ($p^2 \\mid n$); $\\mu(n) = (-1)^k$ if $n$ is a product of $k$ distinct primes.",
      hint: "Check $\\mu(30) = -1$, $\\mu(12) = 0$, $\\mu(77) = +1$."
    },
    {
      id: "nt-f31",
      lectureId: "lec-7",
      difficulty: "medium",
      front: "Möbius Divisor Sum Identity & Mertens Function $M(x)$.",
      back: "$\\sum_{d \\mid n} \\mu(d) = 1$ if $n = 1$, and $0$ if $n > 1$. Mertens function $M(x) = \\sum_{n \\le x} \\mu(n)$; Riemann Hypothesis $\\iff M(x) = O(x^{1/2+\\varepsilon})$.",
      hint: "Running sum of $\\mu(n)$."
    },
    {
      id: "nt-f32",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "Möbius Inversion Formula & Squarefree Counting Formula $Q(x)$.",
      back: "Inversion: $f(n) = \\sum_{d\\mid n} g(d) \\iff g(n) = \\sum_{d\\mid n} \\mu(n/d)f(d)$ (gives $\\phi(n) = \\sum_{d\\mid n} \\mu(n/d)d$). Squarefree count: $Q(x) = \\sum_{d \\ge 1} \\mu(d)\\lfloor x/d^2 \\rfloor \\approx \\frac{6}{\\pi^2}x \\approx 0.608x$.",
      hint: "Note the complementary divisor $n/d$ inside $\\mu$."
    },
    {
      id: "nt-f33",
      lectureId: "lec-8",
      difficulty: "easy",
      front: "Symmetric pairwise keys vs. Public-key pairs for $n$ users.",
      back: "Symmetric: $K = \\frac{n(n-1)}{2}$ shared keys ($O(n^2)$; $100$ users $\\to 4{,}950$). Public-key: $K = n$ key pairs ($O(n)$; $100$ users $\\to 100$).",
      hint: "Why divide $n(n-1)$ by $2$?"
    },
    {
      id: "nt-f34",
      lectureId: "lec-8",
      difficulty: "medium",
      front: "The 4 Steps of RSA Key Generation.",
      back: "1. Pick secret large primes $p, q$. 2. Compute $n = pq$ and $\\phi(n) = (p-1)(q-1)$. 3. Choose $1 < e < \\phi(n)$ with $\\gcd(e, \\phi(n)) = 1$. 4. Compute $d \\equiv e^{-1} \\pmod{\\phi(n)}$. Public: $(n,e)$; Private: $d$.",
      hint: "Which modulus is used to invert $e$?"
    },
    {
      id: "nt-f35",
      lectureId: "lec-8",
      difficulty: "medium",
      front: "RSA Encryption & Decryption equations, plus the two rules on $M$ and $e$.",
      back: "Encrypt: $C = M^e \\bmod n$. Decrypt: $M = C^d \\bmod n$. Rules: $0 \\le M < n$ (else mod $n$ loses info), and $e \\neq 2$ for odd primes $p, q$ (since $\\phi(n)$ is even).",
      hint: "Public key locks; Private key unlocks."
    },
    {
      id: "nt-f36",
      lectureId: "lec-8",
      difficulty: "hard",
      front: "3-Line Proof of RSA Correctness ($C^d \\equiv M \\pmod n$).",
      back: "$ed \\equiv 1 \\pmod{\\phi(n)} \\implies ed = 1 + k\\phi(n)$. Then $M^{ed} = M \\cdot (M^{\\phi(n)})^k \\equiv M \\cdot 1^k = M \\pmod n$ by Euler's Theorem (and by CRT if $\\gcd(M,n) \\neq 1$).",
      hint: "Relies on Euler's Theorem + CRT."
    }
  ],

  mockExam: {
    title: "Number Theory — Full Mock Final Exam",
    durationMinutes: 120,
    totalMarks: 60,
    instructions:
      "Answer all three sections (60 marks total). Show full Euclidean Algorithm, CRT, and Square-and-Multiply steps. For all proof questions, state definitions, preconditions (such as coprimality), and case analyses explicitly.",
    sections: [
      {
        name: "Section A: Definitions, Divisibility & Core Computations (Easy)",
        difficulty: "easy",
        marks: 18,
        mcqIds: [
          "nt-q1",
          "nt-q2",
          "nt-q4",
          "nt-q8",
          "nt-q10",
          "nt-q16",
          "nt-q22",
          "nt-q30",
          "nt-q43",
          "nt-q48"
        ],
        writtenIds: ["nt-wr1", "nt-wr2"]
      },
      {
        name: "Section B: Euclidean Algorithm, Congruences, Totient & RSA Calculations (Medium)",
        difficulty: "medium",
        marks: 20,
        mcqIds: [
          "nt-q11",
          "nt-q14",
          "nt-q19",
          "nt-q26",
          "nt-q33",
          "nt-q38",
          "nt-q41",
          "nt-q49"
        ],
        writtenIds: ["nt-wr7", "nt-wr9"]
      },
      {
        name: "Section C: Formal Proofs, CRT, Möbius Inversion & RSA Theorem (Hard)",
        difficulty: "hard",
        marks: 22,
        mcqIds: ["nt-q35", "nt-q40", "nt-q46", "nt-q52"],
        writtenIds: ["nt-wr13", "nt-wr15", "nt-wr18"]
      }
    ]
  }
};
