window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["cryptography"] = {
  id: "cryptography",
  code: "CG",
  name: "Cryptography",
  examDate: "2027-01-14",
  accent: "#334155",
  examFormat: "MCQ + Written + Hand Encryption/Decryption & Math",
  hasProofs: false,
  overview:
    "SC 202 Cryptography (Horus University, Faculty of Artificial Intelligence, Intelligent Cyber Security Program) builds end-to-end fluency from classical manual ciphers (Caesar, Vigenère, Playfair, Hill) to modern symmetric block and stream ciphers (DES, Blowfish, RC4, A5), asymmetric public-key schemes and digital signatures (RSA, ECC, ElGamal, Diffie-Hellman), formal cryptographic attack models (COA, KPA, CPA, CCA1/CCA2), and privacy-preserving Zero-Knowledge Proofs (ZKPs, Schnorr discrete-log protocol, NIZK, PAKE, ZK-rollups), reinforced by Python labs using ord/chr, pycipher, sympy, numpy, and cryptography.",
  sources: [
    "CG - Lecture 1.pdf",
    "CG - Lecture 2.pdf",
    "CG - Lecture 3.pdf",
    "CG - Lecture 4.pdf",
    "CG - Lecture 5.pdf",
    "CG - Lecture 6.pdf",
    "CG - Lecture 7.pdf",
    "CG - Lab 1.ipynb",
    "CG - Lab 2.ipynb",
    "CG - Lab 3.ipynb",
    "CG - Lab 4.ipynb",
    "CG - Section 5.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Introduction, Basic Terminology & Classical Cryptography Taxonomy",
      source: "CG - Lecture 1.pdf",
      weight: "Core",
      summary:
        "Course aims and security services (confidentiality, integrity, authentication, non-repudiation); core terms (plaintext, ciphertext, cipher, key, encipher, decipher, cryptography, cryptanalysis, cryptology); characteristics and workflow of classical symmetric cryptography; transposition vs. substitution (simple vs. polyalphabetic)."
    },
    {
      id: "lec-2",
      number: 2,
      title: "Classical Substitution Ciphers: Caesar & Vigenère",
      source: "CG - Lecture 2.pdf",
      weight: "High",
      summary:
        "Alphabetical index mapping (A=0..Z=25); Caesar cipher encryption C=(P+K) mod 26 and decryption P=(C-K+26) mod 26 with full HELLO/KHOOR trace; Vigenère polyalphabetic keyword cipher with TUTORIAL/KEY trace, modulo-26 reduction for sums > 25, and +26 adjustment for negative decryption differences."
    },
    {
      id: "lec-3",
      number: 3,
      title: "Digraph & Matrix Classical Ciphers: Playfair & Hill",
      source: "CG - Lecture 3.pdf",
      weight: "High",
      summary:
        "Playfair 5x5 key square (combining I/J), digraph splitting with X/Z filler rules, and row/column/rectangle encryption and decryption rules (HELLO with MONARCHY); Hill cipher linear-algebra encryption C=(K*P) mod 26, determinant and modular inverse K^(-1) mod 26 derivation, and decryption trace (CASE/GEOE)."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Modern Cryptography: Symmetric, Asymmetric, Block/Stream, Blowfish & Signatures",
      source: "CG - Lecture 4.pdf",
      weight: "High",
      summary:
        "Why modern encryption (privacy, data integrity, authentication, digital signatures); multimedia data formats; symmetric block ciphers (DES, Blowfish, AES) and modes (ECB, CBC, PCBC); Feistel and Blowfish 16-round / 4-S-box structure; stream ciphers (RC4, A5) vs. block ciphers; asymmetric ciphers (RSA, ECC, ElGamal, Diffie-Hellman), hybrid public-key flow (Bill & Paul), message authentication, digital signatures, and symmetric vs. asymmetric summary."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Data Encryption Standard (DES) Architecture",
      source: "CG - Lecture 5.pdf",
      weight: "High",
      summary:
        "Complete DES specification: 64-bit block, 56-bit effective key (64 bits with 8 parity bits), 16 rounds, 48-bit subkeys; data path (IP, L_i/R_i Feistel rounds, cipher function f with 32->48 Expansion E, XOR key mixing, eight 4x16 S-boxes 48->32, 32-bit P-box, pre-output swap R_16L_16, and IP^-1); key schedule (PC-1 64->56, 28-bit left circular shifts of 1 or 2 bits, PC-2 compression 56->48); DES characteristics summary and MATLAB GUI demo."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Cryptographic Attack Classification & Modern Defenses",
      source: "CG - Lecture 6.pdf",
      weight: "High",
      summary:
        "Formal attack models and attacker capability boundaries: Ciphertext-Only (COA), Known-Plaintext (KPA), Chosen-Plaintext (CPA / encryption oracle), and Chosen-Ciphertext (CCA / decryption oracle, including non-adaptive CCA1 and adaptive CCA2); padding-oracle side channels; relative power progression and practical defenses (randomized/nonce-based encryption, AEAD, constant-time code, suppressing verbose decryption errors)."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Zero-Knowledge Proofs (ZKPs) & Privacy-Preserving Applications",
      source: "CG - Lecture 7.pdf",
      weight: "High",
      summary:
        "Prover (private witness w) and Verifier (public statement x); three essential properties (Completeness, Soundness, Zero Knowledge via simulation); interactive discrete-log protocol (commitment t=g^r, challenge c, response s=r+cx mod q, verify g^s = t*y^c); Interactive vs. Non-Interactive (NIZK / Fiat-Shamir); password authentication (PAKE), selective-disclosure credentials, healthcare/finance/blockchain ZK-rollups, and metadata/implementation pitfalls."
    },
    {
      id: "lec-labs",
      number: 8,
      title: "Labs 1–4 & Section 5: Python Implementations, Libraries & Quiz Bank",
      source: "CG - Lab 1–4.ipynb & CG - Section 5.pdf",
      weight: "Core",
      summary:
        "Hands-on Python implementations of Caesar (plus 26-key brute force), Vigenère, Playfair, and 2x2/3x3 Hill ciphers (ord/chr, gcd validity check, diffusion test HE vs HF); Python crypto libraries (hashlib, hmac, secrets, ssl, cryptography/Fernet, pycryptodome, pynacl, bcrypt, argon2-cffi, pycipher vs. sympy for Hill) and venv workflows; plus the official 20-question Section 5 MCQ bank on Modern Encryption & DES."
    }
  ],
  roadmap: [
    // ==================== EASY (6 ITEMS) ====================
    {
      id: "cg-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Core Cryptographic Terminology & Classical Workflow",
      frequency: "Lec 1, Lec 2 & Lab 1–2",
      keyPoints: [
        "Plaintext ($P$): original readable message. Ciphertext ($C$): scrambled coded message. Cipher: algorithm transforming plaintext to ciphertext.",
        "Key ($K$): secret parameter known only to sender and receiver in symmetric classical cryptography; security depends on key secrecy.",
        "Encipher (Encrypt): converting plaintext to ciphertext ($C = E(K, P)$). Decipher (Decrypt): recovering plaintext from ciphertext ($P = D(K, C)$).",
        "Cryptography is the study of encryption principles/methods; Cryptanalysis (code breaking) is deciphering ciphertext without knowing the key; Cryptology encompasses both cryptography and cryptanalysis.",
        "Four characteristics of classical cryptography: (1) uses simple mathematical operations, (2) operates on letters and symbols, (3) uses the same secret key for encryption and decryption, (4) designed for manual or mechanical implementation."
      ],
      examTrap:
        "Lecture 1 Slide 17 has a slight wording slip on 'Decipher' — always state the true definition: recovering plaintext from ciphertext (NOT ciphertext from plaintext), and never confuse Cryptology (both) with Cryptography (making ciphers) or Cryptanalysis (breaking ciphers).",
      memoryHook:
        "Crypto-LOGY = Logic of BOTH (making + breaking); Crypto-GRAPHY = writing secret text; Crypt-ANALYSIS = analyzing to break it."
    },
    {
      id: "cg-r2",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "comparison",
      title: "Classical Cipher Taxonomy: Transposition vs. Substitution (Simple vs. Polyalphabetic)",
      frequency: "Lec 1 & Lec 2",
      keyPoints: [
        "Transposition ciphers rearrange the positions of plaintext letters without changing the letters themselves (e.g., ABCDEF -> CEFABD).",
        "Substitution ciphers replace plaintext units (single letters, pairs/digraphs, triples, or blocks) with other letters/symbols according to a regular rule (e.g., A -> D, B -> F).",
        "Simple (monoalphabetic) substitution operates on single letters with a fixed mapping (e.g., Caesar cipher); the same plaintext letter always yields the same ciphertext letter.",
        "Polyalphabetic / polygraphic substitution operates on multiple shifting alphabets or groups of letters (Vigenère, Playfair, Hill), hiding single-letter frequencies."
      ],
      comparisonTable: {
        headers: ["Dimension", "Transposition Cipher", "Simple Substitution", "Polyalphabetic / Group Substitution"],
        rows: [
          ["Core Operation", "Rearranges letter positions", "Replaces single letters with fixed rule", "Shifts change by key or operates on letter groups"],
          ["Letter Identity", "Unchanged (same multiset of letters)", "Changed (1-to-1 fixed mapping)", "Changed (same plaintext letter can map to different letters)"],
          ["Course Examples", "Position shuffling (ABCDEF -> CEFABD)", "Caesar Cipher", "Vigenère, Playfair (digraphs), Hill (vectors)"],
          ["Frequency Leakage", "Preserves exact single-letter frequencies", "Preserves 1-to-1 letter frequency profile", "Flattens single-letter frequencies (still classically breakable)"]
        ]
      },
      examTrap:
        "Students often swap substitution and transposition: if the ciphertext has the exact same letters just shuffled (anagram), it is Transposition; if letters turn into different letters, it is Substitution.",
      memoryHook:
        "transPOSition moves POSitions; SUBstitution swaps in SUBstitutes."
    },
    {
      id: "cg-r3",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "numerical",
      title: "Caesar Cipher: Modular Arithmetic Formulas & Brute-Force Weakness",
      frequency: "Lec 2 & Lab 1 (Guaranteed Exam Warmup)",
      keyPoints: [
        "Map the English alphabet to 0-based indices: $A=0, B=1, \\dots, Z=25$ (in Python: `ord(ch) - ord('A')` where `ord('A') = 65`).",
        "Encryption formula: $C = (P + K) \\bmod 26$. Wrap around after $Z (25)$ back to $A (0)$.",
        "Decryption formula: $P = (C - K + 26) \\bmod 26$ (adding 26 ensures a non-negative intermediate value when computing by hand).",
        "Example (Lec 2): Plaintext `HELLO` ($7,4,11,11,14$) with $K=3$ encrypts to `KHOOR` ($10,7,14,14,17$) and decrypts back to `HELLO`.",
        "Brute-force vulnerability (Lab 1): Only 26 possible shift keys ($K \\in \\{0, 1, \\dots, 25\\}$; 25 non-trivial shifts), so exhaustive search breaks it instantly."
      ],
      examTrap:
        "Using 1-based indexing ($A=1\\dots Z=26$) instead of 0-based indexing ($A=0\\dots Z=25$) causes off-by-one errors on wrap-around letters like $Z$. Always write $A=0, E=4, H=7, L=11, O=14, T=19, Z=25$ on scratch paper first.",
      memoryHook:
        "Anchor landmarks every 5 letters: **A=0, F=5, K=10, P=15, U=20, Z=25** (A-F-K-P-U-Z = 0-5-10-15-20-25)."
    },
    {
      id: "cg-r4",
      difficulty: "easy",
      lectureId: "lec-4",
      type: "comparison",
      title: "Modern Encryption Goals, Data Formats & Symmetric vs. Asymmetric Cryptography",
      frequency: "Lec 4 & Section 5 (High Yield)",
      keyPoints: [
        "Four goals of modern encryption (Lec 4): Privacy (Confidentiality), Data Integrity, Authentication, and Digital Signatures.",
        "Modern cryptography operates on binary representations of diverse data formats: Text (`.doc`, `.pdf`, `.rtf`, programming languages), Image (`.png`, `.jpg`, `.gif`, `.tif`), Voice (`.mp3`, `.wav`, `.ra`, `.wma`), and Video (`.mp4`, `.avi`, `.flv`, `.wmv`).",
        "Symmetric encryption uses ONE shared secret key for both encryption and decryption; divided into Block Ciphers (DES, Blowfish, AES) and Stream Ciphers (RC4, A5).",
        "Asymmetric (Public-Key) encryption uses TWO mathematically linked keys (public key + private key); course examples: RSA, Elliptic Curve (ECC), ElGamal, and Diffie-Hellman."
      ],
      comparisonTable: {
        headers: ["Item (Lec 4 Slide 26)", "Symmetric Cipher", "Asymmetric Cipher"],
        rows: [
          ["Keys", "One key shared between two or more entities", "One entity has a public key and a private key (two different keys)"],
          ["Speed", "Algorithm is less complex and faster", "Algorithm is more complex and slower"],
          ["Key Length", "Fixed-key length", "Variable-key length"],
          ["Primary Use", "Bulk encryption (files and communication paths)", "Key encryption and distributing keys"],
          ["Security Services Provided", "Confidentiality and integrity", "Confidentiality, integrity, authentication, and non-repudiation"]
        ]
      },
      examTrap:
        "Do NOT list Blowfish or AES as asymmetric ciphers (Section 5 Q17 trap!), and remember all four asymmetric examples on Lec 4 Slide 23: RSA, Elliptic Curve, ElGamal, Diffie-Hellman.",
      memoryHook:
        "Symmetric = **S**ame key, **S**peedy, **S**tream/Block bulk data; Asymmetric = **A** pair (public+private), **A**uthentication & non-repudiation."
    },
    {
      id: "cg-r5",
      difficulty: "easy",
      lectureId: "lec-4",
      type: "comparison",
      title: "Block Ciphers vs. Stream Ciphers & Block Modes of Operation (ECB, CBC, PCBC)",
      frequency: "Lec 4 & Section 5 (Q1–Q4, Q12–Q15)",
      keyPoints: [
        "Block ciphers encrypt fixed-size blocks (e.g., 64-bit blocks in DES and Blowfish, 128-bit in AES) via multi-round structures.",
        "Three block cipher modes of operation covered in Lec 4: Electronic Codebook (ECB), Cipher Block Chaining (CBC), and Propagating Cipher-Block Chaining (PCBC).",
        "Stream ciphers (RC4, A5) generate a pseudorandom keystream from a Keystream Generator and XOR it bit-by-bit with the plaintext ($C_i = P_i \\oplus KS_i$).",
        "Software vs. Hardware (Lec 4 Slide 20): Block ciphers are easier to implement in software (less suitable for bit-level hardware), while stream ciphers encrypting 1 bit at a time are more suitable for hardware implementation."
      ],
      comparisonTable: {
        headers: ["Comparison Criterion (Lec 4 Slide 20)", "Block Cipher", "Stream Cipher"],
        rows: [
          ["Examples", "DES, Blowfish, AES", "RC4, A5"],
          ["Mechanism", "Fixed-size block rounds (e.g., Feistel)", "Keystream Generator XORed with Plaintext"],
          ["Software Implementation", "Easier to implement in software", "1-bit-at-a-time stream ciphers are not really suitable for software"],
          ["Hardware Implementation", "Not suitable for hardware implementation (per slide)", "More suitable for hardware implementation"],
          ["Key Usage (Exact Slide Wording!)", "Used key one time (tested in Sec 5 Q15!)", "Used key more time (per slide wording)"]
        ]
      },
      examTrap:
        "CRITICAL PROFESSOR-SPECIFIC TRAP (Lec 4 Slide 20 & Section 5 Q15): The lecture slide literally states 'Block Cipher: Used key one time' and 'Stream Cipher: Used key more time', and Section 5 Q15's official answer key marks **B (Block cipher)** for 'Which cipher is described as using the key one time?' Memorize the exact slide table for MCQs!",
      memoryHook:
        "Modes pyramid in Lec 4: **ECB** (Electronic Codebook) -> **CBC** (Cipher Block Chaining) -> **PCBC** (Propagating Cipher-Block Chaining)."
    },
    {
      id: "cg-r6",
      difficulty: "easy",
      lectureId: "lec-labs",
      type: "coding",
      title: "Python Cryptography Libraries, Character Math & Virtual Environments",
      frequency: "Labs 1–4",
      keyPoints: [
        "Core Python character conversion: `ord('A') = 65`, `chr(65) = 'A'`; 0–25 mapping uses `ord(c) - ord('A')` and `chr(pos + ord('A'))`. Preserve non-letters using `char.isalpha()`, `char.isupper()`, `char.islower()`.",
        "Golden rule (Lab 4): Never roll your own cryptography for production systems; use trusted, audited libraries.",
        "Built-in Python stdlib crypto modules (no `pip install` needed): `hashlib` (SHA-256, SHA-3, MD5), `hmac` (MACs), `secrets` (cryptographically secure random tokens), `ssl` (TLS/SSL).",
        "Modern third-party libraries (note install name vs. import name!): `cryptography` (Fernet, AES, RSA, ECC), `pycryptodome` (import `Crypto`!), `pynacl` (import `nacl`), `pyopenssl` (import `OpenSSL`), `bcrypt`, `argon2-cffi` (import `argon2`), `pyjwt` (import `jwt`).",
        "Classical learning libraries: `pycipher` supports Caesar, Vigenère, Playfair, but does **NOT** include Hill (`from pycipher import Hill` raises `ImportError`); use `sympy` (`from sympy.crypto.crypto import encipher_hill, decipher_hill`) or `numpy` instead.",
        "Virtual environments (`python -m venv myenv`, activate in terminal via `myenv\\Scripts\\activate` on Windows, `pip freeze > requirements.txt`, `ipykernel` for Jupyter) isolate per-project dependencies."
      ],
      examTrap:
        "Two classic Lab 4 traps: (1) `pip install pycryptodome` is imported as `Crypto`, NOT `pycryptodome`; (2) `from pycipher import Hill` fails with `ImportError` — use `sympy` or `numpy`. Also, never run `activate` inside a Jupyter cell; activate in the terminal first.",
      memoryHook:
        "Built-in 4: **H-H-S-S** (`hashlib`, `hmac`, `secrets`, `ssl`). Hill lives in **SymPy**, NOT PyCipher!"
    },

    // ==================== MEDIUM (6 ITEMS) ====================
    {
      id: "cg-r7",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "numerical",
      title: "Vigenère Cipher: Polyalphabetic Keyword Shifting & Negative-Mod Decryption",
      frequency: "Lec 2 & Lab 1 (Very High Yield)",
      keyPoints: [
        "Vigenère is a polyalphabetic substitution cipher using a repeating keyword so each plaintext letter $P_i$ is shifted by the corresponding keyword letter $K_i$.",
        "Encryption: $C_i = (P_i + K_i) \\bmod 26$. If $P_i + K_i > 25$, subtract 26 (or compute remainder upon division by 26).",
        "Decryption: $P_i = (C_i - K_i + 26) \\bmod 26$. Whenever $C_i - K_i < 0$, add 26 to bring the result into $[0, 25]$.",
        "Spaces and punctuation are skipped when advancing `key_index` (Lab 1): only alphabetic characters consume keyword letters.",
        "Key advantage over Caesar: the same plaintext letter (e.g., `T` in `TUTORIAL`) can encrypt to different ciphertext letters (`D` and `R`), resisting simple single-letter frequency analysis, though still insecure by modern standards."
      ],
      comparisonTable: {
        headers: ["Feature (Lab 1)", "Caesar Cipher", "Vigenère Cipher"],
        rows: [
          ["Type", "Monoalphabetic substitution", "Polyalphabetic substitution"],
          ["Key", "Single integer shift ($0..25$)", "Repeating keyword (string of letters)"],
          ["Shift Behavior", "Constant for all letters", "Changes with keyword position"],
          ["Key Space", "26 possible shifts", "$26^m$ for keyword length $m$"],
          ["Same Plaintext Letter", "Always maps to same ciphertext letter", "Can map to different ciphertext letters"],
          ["Brute-Force Resistance", "Very weak (trivial 26 tries)", "Stronger than Caesar, still classically breakable"]
        ]
      },
      examTrap:
        "Forgetting to repeat the keyword strictly across alphabetic characters only, or forgetting to add 26 when $C_i - K_i$ is negative during hand decryption (e.g., $3 - 10 = -7 \\Rightarrow -7 + 26 = 19 \\rightarrow T$).",
      memoryHook:
        "Encrypt = **ADD** (if $>25$, $-26$); Decrypt = **SUBTRACT** (if $<0$, $+26$)."
    },
    {
      id: "cg-r8",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "algorithm",
      title: "Playfair Cipher: 5×5 Key Matrix, Digraph Splitting & Three Transformation Rules",
      frequency: "Lec 3 & Lab 2/3 (Very High Yield)",
      keyPoints: [
        "Playfair is a digraph substitution cipher (encrypts 2 letters at a time) built on a $5 \\times 5$ matrix of 25 letters where `I` and `J` share one cell (every `J` is treated as `I`).",
        "Matrix construction: write the keyword without duplicate letters, then fill the remaining unused letters of A–Z (omitting `J`) row by row.",
        "Digraph preprocessing: (1) remove spaces/punctuation, uppercase, replace `J` with `I`; (2) split into pairs; (3) if a pair would have two identical letters (e.g., `LL` in `HELLO`), insert filler `X` (or `Z`; `Q` if pair is `XX`) between them so `HELLO` becomes `HE LX LO`; (4) if one letter remains at the end, pad with `X` (e.g., `CAT` -> `CA TX`).",
        "Strengths & weaknesses (Lab 2/3): Same letter encrypts differently depending on its partner, but a Playfair ciphertext pair can **never** contain two identical letters (like `EE`), and frequent English digraphs (`TH`, `HE`, `IN`) leak patterns in long texts."
      ],
      comparisonTable: {
        headers: ["Pair Geometry in 5×5 Square", "Encryption Rule", "Decryption Rule"],
        rows: [
          ["Same Row ($r_1 = r_2$)", "Shift RIGHT by 1: $(c+1) \\bmod 5$ (wrap end -> start)", "Shift LEFT by 1: $(c-1) \\bmod 5$ (wrap start -> end)"],
          ["Same Column ($c_1 = c_2$)", "Shift DOWN by 1: $(r+1) \\bmod 5$ (wrap bottom -> top)", "Shift UP by 1: $(r-1) \\bmod 5$ (wrap top -> bottom)"],
          ["Different Row & Column (Rectangle)", "Swap columns, keep own row: $(r_1, c_2)$ and $(r_2, c_1)$", "IDENTICAL — swap columns, keep own row: $(r_1, c_2)$ and $(r_2, c_1)$"]
        ]
      },
      examTrap:
        "Two huge Playfair mistakes: (1) Inserting `X` between double letters that are ALREADY in separate pairs (e.g., `MEET` splits cleanly into `ME ET` — NO `X` inserted because the two `E`s are not in the same digraph!); (2) Swapping the order of the two output letters in the rectangle rule — always output letter 1's row first: $(r_1, c_2)$ then $(r_2, c_1)$!",
      memoryHook:
        "**R**ow -> **R**ight, **C**olumn -> **D**own (encrypt); Rectangle stays **S**ame-row, **S**wap-col for BOTH encrypt and decrypt!"
    },
    {
      id: "cg-r9",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "algorithm",
      title: "Hybrid Public-Key Encryption (Bill & Paul), Message Authentication & Digital Signatures",
      frequency: "Lec 4 & Section 5 (Q16–Q20)",
      keyPoints: [
        "Hybrid Public-Key Flow (Lec 4 Slide 22 — Bill sending Paul a message): Because symmetric encryption is fast for bulk data while asymmetric handles key distribution, (1) Bill encrypts the **message** with a fresh **symmetric key**, (2) Bill encrypts that **symmetric key** with **Paul's public key**, (3) Paul decrypts the symmetric key with **Paul's private key**, and (4) Paul decrypts the message using the recovered symmetric key.",
        "Message Authentication (Lec 4 Slide 24) uses two primary approaches: **Message Encryption** and **Hash Functions**.",
        "Digital Signature Creation (Lec 4 Slide 25): (1) Compute the **Hash Value** of the file; (2) Encrypt that hash value using the sender's **Private Key** to produce the **Digital Signature**; (3) Attach the Digital Signature to the file ('File with Digital Signature').",
        "Digital Signature Verification: Receiver decrypts the signature using the sender's **Public Key** to recover the hash, hashes the received file independently, and checks equality — providing authentication, integrity, and non-repudiation."
      ],
      examTrap:
        "Never mix up WHICH key encrypts what! For **confidentiality** (Bill -> Paul), encrypt with the **RECEIVER's public key** (Paul's public key) so only Paul can decrypt with his private key. For a **digital signature**, encrypt the hash with the **SENDER's private key** so anyone can verify with the sender's public key!",
      memoryHook:
        "**Confidentiality** = lock with **THEIR public** key; **Signature** = sign with **YOUR private** key."
    },
    {
      id: "cg-r10",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "algorithm",
      title: "Feistel Block Cipher Structure & Blowfish Architecture",
      frequency: "Lec 4 & Section 5 (Q10–Q11)",
      keyPoints: [
        "Generic Feistel Block Cipher (Lec 4 Slide 13): splits an even $n$-bit plaintext block into two $(n/2)$-bit halves $L_0, R_0$. Each round $i = 1 \\dots m$ computes $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus F(R_{i-1}, K_i)$ using round subkey $K_i$, followed by a final swap after round $m$.",
        "Blowfish Overview (Lec 4 Slide 18): 64-bit block Feistel cipher with **16 rounds**, 18 32-bit subkeys ($P_1 \\dots P_{18}$), and **4 S-boxes** in its $F$ function.",
        "Blowfish Round Flow: plaintext split into 32-bit $LE_0, RE_0$. In each round $i \\in \\{1..16\\}$, XOR $LE_{i-1}$ with $P_i$, pass the result through $F$, XOR $F$'s 32-bit output with $RE_{i-1}$, and swap halves. After round 16, undo the swap and perform output whitening: $LE_{17} = LE_{16} \\oplus P_{18}$ and $RE_{17} = RE_{16} \\oplus P_{17}$.",
        "Blowfish $F$-Function: splits its 32-bit input into four 8-bit bytes $(a, b, c, d)$, feeds each into one of **4 S-boxes** (each mapping 8 bits -> 32 bits), and combines them via: $F(x) = ((S_1[a] + S_2[b] \\bmod 2^{32}) \\oplus S_3[c]) + S_4[d] \\bmod 2^{32}$."
      ],
      examTrap:
        "Don't confuse DES S-boxes (8 S-boxes, 6-to-4 bits each) with Blowfish S-boxes (**4 S-boxes**, 8-to-32 bits each) — Section 5 Q10 specifically tests that Blowfish uses **4** S-boxes and Q11 tests that Blowfish has **16** rounds!",
      memoryHook:
        "Blowfish = **64** bits, **16** rounds, **18** $P$-keys, **4** S-boxes combining **Add -> XOR -> Add** ($+ \\bmod 2^{32}, \\oplus, + \\bmod 2^{32}$)."
    },
    {
      id: "cg-r11",
      difficulty: "medium",
      lectureId: "lec-6",
      type: "comparison",
      title: "The Four Cryptographic Attack Models (COA, KPA, CPA, CCA1/CCA2) & Defenses",
      frequency: "Lec 6 (Guaranteed Classification + Compare Question)",
      keyPoints: [
        "A cryptographic attack model defines what an attacker can observe, obtain, choose, or query — security claims are only meaningful relative to a stated attacker model.",
        "Progression of attacker power: **COA** (weakest: ciphertext samples only) < **KPA** (known plaintext–ciphertext pairs, e.g., fixed headers like `GET /`) < **CPA** (encryption oracle: attacker chooses plaintexts) < **CCA** (decryption oracle: attacker chooses ciphertexts and observes decryptions/errors).",
        "CCA Variants: **CCA1** (non-adaptive) allows decryption queries only *before* seeing the challenge ciphertext; **CCA2** (adaptive) also allows permitted decryption queries *after* seeing the challenge ciphertext (excluding the challenge ciphertext itself) — CCA2 is stronger and the modern standard.",
        "Modern defenses (Lec 6 Slide 19): (1) use peer-reviewed standard schemes (no custom crypto), (2) use randomized/nonce-based encryption to stop deterministic pattern leakage (CPA defense), (3) prefer Authenticated Encryption with Associated Data (**AEAD**), (4) validate inputs and suppress detailed decryption errors (stops padding oracles), (5) use constant-time code and updated libraries."
      ],
      comparisonTable: {
        headers: ["Attack Model", "Attacker Access", "What Is Controlled?", "Typical Capability / Example"],
        rows: [
          ["Ciphertext-Only (COA)", "Ciphertext samples only", "No plaintext choice", "Letter-frequency / repetition analysis on intercepted traffic"],
          ["Known-Plaintext (KPA)", "Plaintext–ciphertext pairs", "Plaintext is known (passive)", "Exploit predictable headers (e.g., `GET /`) or Hill linear equations"],
          ["Chosen-Plaintext (CPA)", "Encryption oracle", "Attacker chooses plaintexts", "Submit repeated/near-identical blocks to detect deterministic encryption"],
          ["Chosen-Ciphertext (CCA)", "Decryption oracle (CCA1/CCA2)", "Attacker chooses ciphertexts", "Modify ciphertexts & inspect error messages (padding-oracle attack)"]
        ]
      },
      examTrap:
        "In CCA2, the attacker CAN query the decryption oracle after receiving the challenge ciphertext, EXCEPT they are strictly forbidden from submitting the challenge ciphertext itself!",
      memoryHook:
        "**C**OA -> **K**PA -> **C**PA -> **C**CA: **C**iphertext only -> **K**nown pairs -> **C**hoose plaintext (enc oracle) -> **C**hoose ciphertext (dec oracle)."
    },
    {
      id: "cg-r12",
      difficulty: "medium",
      lectureId: "lec-7",
      type: "theory",
      title: "Zero-Knowledge Proofs (ZKPs): Participants, Three Essential Properties & Interactive vs. NIZK",
      frequency: "Lec 7 (Core Conceptual + Compare Question)",
      keyPoints: [
        "A Zero-Knowledge Proof lets a **Prover** (holding private witness $w$) convince a **Verifier** (holding public statement $x$) that $x$ is true without revealing $w$ or anything beyond validity.",
        "Three essential properties: (1) **Completeness** — an honest prover with a valid witness convinces the verifier with overwhelming probability; (2) **Soundness** — a cheating prover without a valid witness succeeds only with negligible probability; (3) **Zero Knowledge** — the verifier learns nothing beyond the statement's truth (formally, the verifier's view can be simulated without $w$).",
        "Important limitation: Zero knowledge protects the secret witness, NOT automatically public metadata such as network addresses, timing, or unshielded transaction amounts.",
        "Interactive ZKPs use live multi-round commitment/challenge/response exchanges; Non-Interactive ZKPs (NIZK) produce a single transferable proof object (often via Fiat–Shamir hash challenges) verifiable offline by anyone."
      ],
      comparisonTable: {
        headers: ["Dimension (Lec 7 Slides 13–14)", "Interactive ZKP", "Non-Interactive ZKP (NIZK)"],
        rows: [
          ["Message Flow", "Multiple messages (commit, challenge, response)", "Single proof object"],
          ["Challenge Source", "Fresh random challenge from live verifier", "No live verifier challenge (e.g., Fiat–Shamir hash)"],
          ["Online Requirement", "Both parties must be online simultaneously", "Can be stored, distributed, and verified later by anyone"],
          ["Trade-Offs / Best Fit", "Simpler to explain; natural for live challenge-response auth", "Great for public/blockchain verification; must assess setup assumptions, proof size, and verification cost"]
        ]
      },
      examTrap:
        "Students often confuse **Completeness** (honest prover MUST be accepted) with **Soundness** (cheating prover MUST be rejected), or claim ZKPs hide IP addresses/timing metadata (Lec 7 explicitly warns they do NOT!).",
      memoryHook:
        "**C-S-Z**: **C**ompleteness = honest **C**an pass; **S**oundness = **S**cammer fails; **Z**ero-knowledge = **Z**ero secret leaked (simulatable)."
    },

    // ==================== HARD (6 ITEMS) ====================
    {
      id: "cg-r13",
      difficulty: "hard",
      lectureId: "lec-3",
      type: "numerical",
      title: "Hill Cipher: Matrix Encryption, Determinant Validity & Modular Inverse $K^{-1} \\bmod 26$",
      frequency: "Lec 3 & Lab 3 (Guaranteed Hard Math Problem)",
      keyPoints: [
        "Hill cipher encrypts $m$-letter blocks as column vectors modulo 26: $\\mathbf{C} = (K \\cdot \\mathbf{P}) \\bmod 26$. If plaintext length is not a multiple of $m$, pad with `X` (23).",
        "Key Validity Condition: A key matrix $K$ is invertible mod 26 if and only if $\\gcd(\\det(K) \\bmod 26, 26) = 1$, i.e., $\\det(K) \\bmod 26$ is **odd** and **not divisible by 13** (valid determinants: $1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25$).",
        "2×2 Inverse Formula for $K = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$: compute $\\det = (ad - bc) \\bmod 26$, find $\\det^{-1} \\bmod 26$ satisfying $(\\det \\cdot \\det^{-1}) \\equiv 1 \\pmod{26}$, then compute $K^{-1} = \\det^{-1} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\bmod 26$ (add 26 to negative entries!).",
        "Decryption: $\\mathbf{P} = (K^{-1} \\cdot \\mathbf{C}) \\bmod 26$ — identical multiplication procedure using $K^{-1}$.",
        "Diffusion & Vulnerability (Lab 3): Changing one plaintext letter changes all ciphertext letters in that block (e.g., `HE` -> `HI` vs. `HF` -> `KN`), providing strong diffusion; however, Hill is purely linear and easily broken by a Known-Plaintext Attack (KPA)."
      ],
      comparisonTable: {
        headers: ["Property (Lab 3 Summary)", "Playfair Cipher", "Hill Cipher"],
        rows: [
          ["Block Unit", "Pairs of letters (digraphs)", "Vectors of $m$ letters ($2\\times 2$ pairs or $3\\times 3$ triples)"],
          ["Key Format", "Keyword -> $5\\times 5$ grid (I/J merged)", "Invertible $m\\times m$ integer matrix mod 26"],
          ["Key Restriction", "Any keyword is valid", "Must satisfy $\\gcd(\\det K, 26) = 1$"],
          ["Decryption Method", "Reverse row/col shifts (rectangle unchanged)", "Multiply by modular inverse matrix $K^{-1} \\bmod 26$"],
          ["Primary Weakness", "No double-letter ciphertext pairs; digraph patterns", "Linearity -> broken quickly via Known-Plaintext Attack (KPA)"]
        ]
      },
      examTrap:
        "Computing $1/\\det$ as a floating-point decimal instead of the **modular multiplicative inverse** $\\det^{-1} \\bmod 26$! Example: for $\\det = 9$, $9^{-1} \\bmod 26 = 3$ because $9 \\times 3 = 27 \\equiv 1 \\pmod{26}$. Also remember to negate the off-diagonal entries ($-b, -c$) and add 26 until non-negative!",
      memoryHook:
        "2×2 Inverse: **Swap** main diagonal ($a \\leftrightarrow d$), **Negate** off-diagonal ($-b, -c$), multiply by $\\det^{-1} \\bmod 26$, then **mod 26** (add 26 to negatives)."
    },
    {
      id: "cg-r14",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "algorithm",
      title: "DES Data Path: IP, 16 Feistel Rounds, Pre-Output Swap & $IP^{-1}$",
      frequency: "Lec 4, Lec 5 & Section 5 (Q5–Q9)",
      keyPoints: [
        "DES divides into two main parts: **DES data structure** and **DES key structure**.",
        "Step 1 — Initial Permutation ($IP$): reorders the 64-bit plaintext block according to the $8 \\times 8$ $IP$ table (bit 1 of output comes from input bit 58, bit 2 from bit 50, ..., bit 64 from bit 7). Split output into 32-bit $L_0$ and $R_0$.",
        "Step 2 — 16 Feistel Rounds ($i = 1 \\dots 16$): $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus f(R_{i-1}, K_i)$, where each $K_i$ is a 48-bit round subkey.",
        "Step 3 — Final Swap / Pre-Output: After Round 16, concatenate $R_{16}L_{16}$ (32-bit swap of $L_{16}$ and $R_{16}$; equivalently, no swap after the final round so decryption uses the exact same structure with reversed subkeys $K_{16}\\dots K_1$).",
        "Step 4 — Inverse Initial Permutation ($IP^{-1}$): applies the exact inverse of $IP$ (output bit 1 from bit 40, ..., bit 64 from bit 25) to yield the 64-bit ciphertext."
      ],
      comparisonTable: {
        headers: ["DES Characteristic (Lec 5 Slide 17)", "Exact Value", "Exam Note"],
        rows: [
          ["Plaintext / Ciphertext Block Size", "64 bits", "Split into $L_0$ (32) and $R_0$ (32)"],
          ["Effective Key Size", "56 bits", "Input key is 64 bits; 8 parity bits dropped by PC-1"],
          ["Number of Rounds", "16 rounds", "Feistel network structure"],
          ["Number of Subkeys", "16 subkeys ($K_1 \\dots K_{16}$)", "One per round"],
          ["Subkey Size", "48 bits", "Compressed from 56 bits by PC-2"],
          ["Number & Size of S-Boxes", "8 S-boxes, each $4 \\times 16$", "Each maps 6 bits -> 4 bits (total 48 -> 32 bits)"]
        ]
      },
      examTrap:
        "Students frequently mix up the DES bit widths: Block = **64**, Half = **32**, Effective Key = **56** (split into two **28**-bit halves), Subkey & Expansion output = **48**. Note that Lec 5 Slide 17's image had '-bit' appended visually to counts like '16' and '8' — conceptually they are 16 rounds, 16 subkeys, and 8 S-boxes of size $4\\times 16$.",
      memoryHook:
        "DES bit ladder: **64** (block/raw key) -> **56** (effective key) -> **48** (expanded $R$ & subkey $K_i$) -> **32** (half-block & S-box output) -> **28** (key halves $C_i, D_i$)."
    },
    {
      id: "cg-r15",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "algorithm",
      title: "DES Cipher Function $f(R_{i-1}, K_i)$: Expansion ($E$), XOR, 8 S-Boxes & P-Box",
      frequency: "Lec 5 & Section 5 (Q8–Q9)",
      keyPoints: [
        "Stage 1 — Expansion ($E$): expands the 32-bit right half $R_{i-1}$ to 48 bits by repeating boundary bits of each 4-bit group (row 1: `32, 1, 2, 3, 4, 5`; row 2: `4, 5, 6, 7, 8, 9`; ...; row 8: `28, 29, 30, 31, 32, 1`).",
        "Stage 2 — Key Mixing: bitwise XOR of the 48-bit expanded right half with the 48-bit round subkey: $B = E(R_{i-1}) \\oplus K_i$.",
        "Stage 3 — Substitution Boxes ($S_1 \\dots S_8$): split the 48-bit XOR result into eight 6-bit blocks $B_1 \\dots B_8$. For each 6-bit block $b_1 b_2 b_3 b_4 b_5 b_6$ entering $S_j$: outer bits $(b_1 b_6)_2$ select row $0..3$, inner four bits $(b_2 b_3 b_4 b_5)_2$ select column $0..15$, and the table entry ($0..15$) is output as 4 bits. Total output: $8 \\times 4 = 32$ bits.",
        "Stage 4 — P-Box Permutation ($P$): permutes the 32-bit combined S-box output using the 32-entry P-box table (`16, 7, 20, 21, ... , 4, 25`), spreading each S-box's output across multiple S-boxes in the next round (diffusion), before XORing with $L_{i-1}$."
      ],
      examTrap:
        "In S-box lookup, the **outer two bits** ($b_1 b_6$, first and last bit) form the **ROW** (0–3), and the **middle four bits** ($b_2 b_3 b_4 b_5$) form the **COLUMN** (0–15) — NEVER take the first two bits as the row! Also, S-boxes convert **48 bits -> 32 bits**, whereas Expansion converts **32 bits -> 48 bits**.",
      memoryHook:
        "**E-X-S-P** inside $f$: **E**xpand ($32\\to 48$) -> **X**OR ($K_i$) -> **S**-box ($48\\to 32$, outer=row, inner=col) -> **P**-box ($32\\to 32$)."
    },
    {
      id: "cg-r16",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "algorithm",
      title: "DES Key Schedule: PC-1 (64→56), Circular Left Shifts & PC-2 Compression (56→48)",
      frequency: "Lec 5 & Section 5 (Q7–Q8)",
      keyPoints: [
        "Step 1 — Permuted Choice 1 (PC-1): strips the 8 parity/error-detection bits (bits 8, 16, 24, 32, 40, 48, 56, 64) from the 64-bit input key and permutes the remaining **56 bits** into two 28-bit halves $C_0$ and $D_0$.",
        "Step 2 — Left Circular Shifts (Binary Rotation): in each round $i = 1 \\dots 16$, both $C_{i-1}$ and $D_{i-1}$ are circularly shifted left by either **1 bit** or **2 bits**.",
        "Exact Shift Schedule (Lec 5 Slide 15): shift by **1 bit** in rounds **1, 2, 9, 16**; shift by **2 bits** in all other 12 rounds (**3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15**).",
        "Total rotation across all 16 rounds: $(4 \\times 1) + (12 \\times 2) = 28$ bits — exactly one full cycle of each 28-bit half, so $C_{16} = C_0$ and $D_{16} = D_0$!",
        "Step 3 — Permuted Choice 2 (PC-2, Compression Permutation): selects and permutes **48 bits** out of the 56-bit concatenation $C_i D_i$ to produce round subkey $K_i$."
      ],
      examTrap:
        "Forgetting which four rounds shift by 1 bit! Remember **1, 2, 9, 16** — every other round shifts by 2. Also, PC-1 is 64->56 (drops parity bits), while PC-2 is 56->48 (compression permutation).",
      memoryHook:
        "1-bit shift rounds = **1, 2, 9, 16** ('First two, middle nine, last sixteen'); total shifts = $4(1)+12(2) = 28$ = exact half size!"
    },
    {
      id: "cg-r17",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "algorithm",
      title: "Discrete-Log Interactive ZKP (Schnorr Protocol) & Privacy-Preserving Applications",
      frequency: "Lec 7 (High-Yield Protocol Trace)",
      keyPoints: [
        "Setup: public cyclic group with generator $g$ of order $q$, public key $y = g^x$, and Prover's private witness $x$.",
        "4-Step Interactive Protocol (Lec 7 Slides 11–12): (1) **Commitment**: Prover picks random $r$ and sends $t = g^r$; (2) **Challenge**: Verifier sends random $c$; (3) **Response**: Prover sends $s = (r + cx) \\bmod q$; (4) **Verify**: Verifier checks whether $g^s = t \\cdot y^c$.",
        "Why Completeness holds: $g^s = g^{r + cx} = g^r \\cdot (g^x)^c = t \\cdot y^c$. Why repeating/large challenge space helps Soundness: a cheater without $x$ cannot answer two different challenges $c_1 \\neq c_2$ for the same commitment $t$ (doing so would allow extracting $x = (s_1 - s_2)(c_1 - c_2)^{-1} \\bmod q$).",
        "Practical applications (Lec 7 Slides 15–20): Password authentication & **PAKE** (resists offline password guessing), selective-disclosure credentials (prove age/eligibility from an issuer-signed credential without revealing full identity), finance/healthcare compliance proofs, and blockchain **ZK-rollups** (bundle many transactions into one succinct validity proof verified on the base layer).",
        "Design pitfalls: trusted-setup risks, buggy circuits, reusing randomness $r$ (leaks $x$!), and metadata leakage (must pair with TLS, key storage, revocation, audit logs, and rate limits)."
      ],
      examTrap:
        "Never reuse the random commitment nonce $r$ across two different challenges $c_1, c_2$: if a prover answers $(s_1, c_1)$ and $(s_2, c_2)$ with the same $t = g^r$, anyone can immediately recover the secret witness $x = (s_1 - s_2)/(c_1 - c_2) \\bmod q$!",
      memoryHook:
        "**C-C-R-V**: **C**ommit $t=g^r$ -> **C**hallenge $c$ -> **R**espond $s=r+cx$ -> **V**erify $g^s = t \\cdot y^c$."
    },
    {
      id: "cg-r18",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "theory",
      title: "Cryptanalysis Synthesis: Connecting Classical Weaknesses, Padding Oracles & Modern Defenses",
      frequency: "Lec 2, 3, 6 & Labs 1–3",
      keyPoints: [
        "Caesar falls to **COA** (frequency analysis or 26-key brute force); Vigenère resists single-letter frequency analysis but falls to polyalphabetic statistical attacks once key length is found.",
        "Playfair hides single-letter frequencies via digraphs, yet leaves a structural fingerprint: no ciphertext digraph ever contains two identical letters (e.g., `EE` is impossible), and common English digraphs (`TH`, `HE`, `IN`) repeat over long messages.",
        "Hill cipher achieves block-level **diffusion** (changing 1 plaintext letter alters every letter in the block), yet is completely broken by a **Known-Plaintext Attack (KPA)** because $\\mathbf{C} = K\\mathbf{P} \\bmod 26$ is linear: knowing $m$ independent plaintext–ciphertext block pairs lets an attacker solve for $K = C P^{-1} \\bmod 26$.",
        "Deterministic encryption (such as raw ECB mode) leaks equality of identical plaintext blocks under **CPA**; randomized or nonce-based encryption defeats CPA.",
        "Verbose decryption errors (distinguishing padding failure from authentication failure) create a **CCA / Padding-Oracle side channel**, defeated by **AEAD** (encrypt-then-MAC / authenticated encryption) and uniform constant-time error handling."
      ],
      examTrap:
        "Do NOT assume confidentiality alone (even CPA-secure encryption) stops chosen-ciphertext attacks! Without integrity/authentication (AEAD), modified ciphertexts sent to a decryption oracle can still leak plaintext via padding-oracle responses.",
      memoryHook:
        "Caesar = brute-force/COA; Hill = linear/KPA; ECB/deterministic = CPA; Padding oracle = CCA -> Defend with **Randomized AEAD**."
    }
  ],

  walkthroughs: [
    {
      id: "cg-w1",
      kind: "numerical",
      difficulty: "easy",
      lectureId: "lec-2",
      source: "CG - Lecture 2.pdf & CG - Lab 1.ipynb",
      title: "Caesar Cipher Encryption & Decryption (HELLO with K=3 & CRYPTOGRAPHY with K=5)",
      statement:
        "(a) Encrypt `HELLO` with $K=3$ and decrypt the resulting ciphertext back to plaintext (Lec 2). (b) Encrypt `CRYPTOGRAPHY` using $K=5$ and verify wrap-around (Lab 1 Exercise 1).",
      prerequisites: [
        "0-based alphabet table: $A=0, B=1, C=2, \\dots, Z=25$",
        "Encryption: $C = (P + K) \\bmod 26$",
        "Decryption: $P = (C - K + 26) \\bmod 26$"
      ],
      steps: [
        {
          label: "Step 1: Part (a) — Encrypt `HELLO` with $K = 3$",
          content:
            "Convert each letter to its 0-based index: `H`=7, `E`=4, `L`=11, `L`=11, `O`=14. Add $K=3$ modulo 26:\n• $H(7): (7+3) \\bmod 26 = 10 \\rightarrow K$\n• $E(4): (4+3) \\bmod 26 = 7 \\rightarrow H$\n• $L(11): (11+3) \\bmod 26 = 14 \\rightarrow O$\n• $L(11): (11+3) \\bmod 26 = 14 \\rightarrow O$\n• $O(14): (14+3) \\bmod 26 = 17 \\rightarrow R$\nCiphertext = `KHOOR`."
        },
        {
          label: "Step 2: Part (a) — Decrypt `KHOOR` with $K = 3$",
          content:
            "Indices of `KHOOR`: `K`=10, `H`=7, `O`=14, `O`=14, `R`=17. Apply $P = (C - 3 + 26) \\bmod 26$:\n• $(10-3) = 7 \\rightarrow H$, $(7-3) = 4 \\rightarrow E$, $(14-3) = 11 \\rightarrow L$, $(14-3) = 11 \\rightarrow L$, $(17-3) = 14 \\rightarrow O$.\nRecovered Plaintext = `HELLO`."
        },
        {
          label: "Step 3: Part (b) — Encrypt `CRYPTOGRAPHY` with $K = 5$ (Wrap-Around Check)",
          content:
            "Convert each letter and compute $(P + 5) \\bmod 26$:\n• $C(2) \\to 7 (H)$, $R(17) \\to 22 (W)$, $Y(24) \\to (24+5) \\bmod 26 = 29 \\bmod 26 = 3 (D)$\n• $P(15) \\to 20 (U)$, $T(19) \\to 24 (Y)$, $O(14) \\to 19 (T)$\n• $G(6) \\to 11 (L)$, $R(17) \\to 22 (W)$, $A(0) \\to 5 (F)$\n• $P(15) \\to 20 (U)$, $H(7) \\to 12 (M)$, $Y(24) \\to 29 \\bmod 26 = 3 (D)$."
        },
        {
          label: "Step 4: Verify Decryption of `D` (from `Y`) with $K=5$",
          content:
            "For ciphertext `D` (3): $P = (3 - 5 + 26) \\bmod 26 = (-2 + 26) \\bmod 26 = 24 \\rightarrow Y$. Every other letter shifts down by 5 cleanly back to `CRYPTOGRAPHY`."
        }
      ],
      finalAnswer:
        "(a) `HELLO` $\\xrightarrow{K=3}$ `KHOOR` $\\xrightarrow{\\text{dec}}$ `HELLO`. (b) `CRYPTOGRAPHY` $\\xrightarrow{K=5}$ `HWDUYTLWFUMD`.",
      commonMistakes: [
        "Using $A=1..Z=26$ instead of $A=0..Z=25$, which breaks wrap-around at $Y(24)+5=29$.",
        "Writing `Y(24) + 5 = 29` and forgetting to subtract 26 to get `3 (D)`."
      ],
      markingTip:
        "Write a 3-row table (Letter / Index / Shifted Index -> Output Letter) so even if one arithmetic slip occurs you retain full method marks."
    },
    {
      id: "cg-w2",
      kind: "numerical",
      difficulty: "easy",
      lectureId: "lec-2",
      source: "CG - Lecture 2.pdf",
      title: "Vigenère Cipher Encryption & Decryption (TUTORIAL with Keyword KEY)",
      statement:
        "Encrypt the plaintext `TUTORIAL` using the Vigenère cipher with keyword `KEY`, then decrypt the resulting ciphertext step by step showing negative-number handling.",
      prerequisites: [
        "Repeat keyword to match plaintext length: `KEYKEYKE`",
        "Encryption: $C_i = (P_i + K_i) \\bmod 26$",
        "Decryption: $P_i = (C_i - K_i + 26) \\bmod 26$"
      ],
      steps: [
        {
          label: "Step 1: Align Plaintext and Repeated Key with Indices",
          content:
            "Plaintext `T U T O R I A L` -> indices `19, 20, 19, 14, 17, 8, 0, 11`.\nKey `K E Y K E Y K E` -> indices `10, 4, 24, 10, 4, 24, 10, 4`."
        },
        {
          label: "Step 2: Add Pairs and Reduce Modulo 26 (Encryption)",
          content:
            "Compute $P_i + K_i$, then subtract 26 whenever the sum exceeds 25:\n• `T+K`: $19+10 = 29 \\equiv 3 \\pmod{26} \\rightarrow D$\n• `U+E`: $20+4 = 24 \\rightarrow Y$\n• `T+Y`: $19+24 = 43 \\equiv 17 \\pmod{26} \\rightarrow R$\n• `O+K`: $14+10 = 24 \\rightarrow Y$\n• `R+E`: $17+4 = 21 \\rightarrow V$\n• `I+Y`: $8+24 = 32 \\equiv 6 \\pmod{26} \\rightarrow G$\n• `A+K`: $0+10 = 10 \\rightarrow K$\n• `L+E`: $11+4 = 15 \\rightarrow P$\nCiphertext = `DYRYVGKP`."
        },
        {
          label: "Step 3: Subtract Key from Ciphertext (Decryption)",
          content:
            "Ciphertext `D Y R Y V G K P` -> `3, 24, 17, 24, 21, 6, 10, 15`. Subtract `K E Y K E Y K E` (`10, 4, 24, 10, 4, 24, 10, 4`):\n• $3 - 10 = -7$\n• $24 - 4 = 20$\n• $17 - 24 = -7$\n• $24 - 10 = 14$\n• $21 - 4 = 17$\n• $6 - 24 = -18$\n• $10 - 10 = 0$\n• $15 - 4 = 11$."
        },
        {
          label: "Step 4: Add 26 to All Negative Differences & Map Back to Letters",
          content:
            "Three differences are negative (`-7`, `-7`, `-18`); add 26 to each:\n• $-7 + 26 = 19 (T)$\n• $20 (U)$\n• $-7 + 26 = 19 (T)$\n• $14 (O)$\n• $17 (R)$\n• $-18 + 26 = 8 (I)$\n• $0 (A)$\n• $11 (L)$\nRecovered Plaintext = `TUTORIAL`."
        }
      ],
      finalAnswer:
        "Encryption: `TUTORIAL` + `KEY` $\\rightarrow$ `DYRYVGKP`. Decryption: `DYRYVGKP` $-$ `KEY` $\\rightarrow$ `TUTORIAL`.",
      commonMistakes: [
        "Leaving negative differences like `-7` or `-18` unadjusted instead of adding 26.",
        "Misreading `43 mod 26`: $43 - 26 = 17$ (`R`), not 18."
      ],
      markingTip:
        "Notice how both `T` letters in `TUTORIAL` encrypted differently (`D` and `R`) — mentioning this shows polyalphabetic understanding if asked to comment."
    },
    {
      id: "cg-w3",
      kind: "numerical",
      difficulty: "easy",
      lectureId: "lec-labs",
      source: "CG - Lab 1.ipynb",
      title: "Vigenère Lab Exercises: ATTACKATDAWN (LEMON) & INFORMATIONSECURITY (KEY)",
      statement:
        "(a) Verify Lab 1's classic example `ATTACKATDAWN` with key `LEMON`. (b) Solve Lab 1 Exercise 2: encrypt `INFORMATIONSECURITY` with key `KEY`, and show how spaces are handled in `MEET ME AT NOON` with key `KEY`.",
      prerequisites: [
        "$C_i = (P_i + K_i) \\bmod 26$, $A=0\\dots Z=25$",
        "In Lab 1's Python `vigenere_encrypt`, `key_index` increments ONLY when `char.isalpha()` is True"
      ],
      steps: [
        {
          label: "Step 1: Part (a) — `ATTACKATDAWN` with `LEMONLEMONLE`",
          content:
            "Key indices: `L=11, E=4, M=12, O=14, N=13`.\n• `A(0)+L(11)=11(L)`, `T(19)+E(4)=23(X)`, `T(19)+M(12)=31->5(F)`, `A(0)+O(14)=14(O)`, `C(2)+N(13)=15(P)`\n• `K(10)+L(11)=21(V)`, `A(0)+E(4)=4(E)`, `T(19)+M(12)=31->5(F)`, `D(3)+O(14)=17(R)`, `A(0)+N(13)=13(N)`\n• `W(22)+L(11)=33->7(H)`, `N(13)+E(4)=17(R)`.\nResult: `LXFOPVEFRNHR`."
        },
        {
          label: "Step 2: Part (b) — `INFORMATIONSECURITY` with `KEY` (19 letters)",
          content:
            "Repeat `KEY` (`10, 4, 24`) across all 19 letters (`KEYKEYKEYKEYKEYKEYK`):\n• `I(8)+K(10)=18(S)`, `N(13)+E(4)=17(R)`, `F(5)+Y(24)=29->3(D)`\n• `O(14)+K(10)=24(Y)`, `R(17)+E(4)=21(V)`, `M(12)+Y(24)=36->10(K)`\n• `A(0)+K(10)=10(K)`, `T(19)+E(4)=23(X)`, `I(8)+Y(24)=32->6(G)`\n• `O(14)+K(10)=24(Y)`, `N(13)+E(4)=17(R)`, `S(18)+Y(24)=42->16(Q)`\n• `E(4)+K(10)=14(O)`, `C(2)+E(4)=6(G)`, `U(20)+Y(24)=44->18(S)`\n• `R(17)+K(10)=27->1(B)`, `I(8)+E(4)=12(M)`, `T(19)+Y(24)=43->17(R)`\n• `Y(24)+K(10)=34->8(I)`.\nResult: `SRDYVKKXGYRQOGSBMRI`."
        },
        {
          label: "Step 3: Space-Preservation Rule in `MEET ME AT NOON` with `KEY`",
          content:
            "Spaces do NOT advance `key_index`! Align `KEY` strictly under letters:\n• `MEET` + `KEYK` -> `WICD`\n• (space preserved) `ME` + `EY` -> `QC`\n• (space preserved) `AT` + `KE` -> `KX`\n• (space preserved) `NOON` + `YKEY` -> `LYSL`.\nCiphertext: `WICD QC KX LYSL`."
        }
      ],
      finalAnswer:
        "(a) `LXFOPVEFRNHR`. (b) `SRDYVKKXGYRQOGSBMRI`. With preserved spaces: `MEET ME AT NOON` $\\xrightarrow{\\text{KEY}}$ `WICD QC KX LYSL`.",
      commonMistakes: [
        "Advancing the keyword index on spaces, which shifts all subsequent words out of alignment with Lab 1's code.",
        "Dropping the 19th letter's key (`K`) when grouping `INFORMATIONSECURITY` into chunks of 3."
      ],
      markingTip:
        "Group Vigenère plaintexts into vertical columns of length $|K|$ (3 for `KEY`, 5 for `LEMON`) — every column uses the exact same shift, cutting arithmetic errors dramatically."
    },
    {
      id: "cg-w4",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-3",
      source: "CG - Lecture 3.pdf & CG - Lab 2.ipynb",
      title: "Playfair Cipher Full Encryption & Decryption (HELLO with Keyword MONARCHY)",
      statement:
        "Construct the $5 \\times 5$ Playfair key square for keyword `MONARCHY`, encrypt the plaintext `HELLO`, and decrypt the resulting ciphertext back to `HELLO`.",
      prerequisites: [
        "Merge `I` and `J` into a single cell (25-letter square)",
        "Insert `X` between repeated letters in a digraph and at the end if odd length",
        "Encrypt: Row->Right, Col->Down, Rectangle->Swap Cols; Decrypt: Row->Left, Col->Up, Rectangle->Swap Cols"
      ],
      steps: [
        {
          label: "Step 1: Build the $5 \\times 5$ Key Matrix for `MONARCHY`",
          content:
            "Write `MONARCHY` (no duplicates), then append remaining letters of A–Z (with `I/J` combined):\nRow 0: `M  O  N  A  R`\nRow 1: `C  H  Y  B  D`\nRow 2: `E  F  G  I/J  K`\nRow 3: `L  P  Q  S  T`\nRow 4: `U  V  W  X  Z`"
        },
        {
          label: "Step 2: Split Plaintext `HELLO` into Digraphs",
          content:
            "First pair: `HE`. Next two letters are `L` and `L` (identical!), so insert filler `X` between them -> `LX`, leaving `LO`.\nDigraphs: `HE`, `LX`, `LO` (6 letters -> no trailing filler needed)."
        },
        {
          label: "Step 3: Apply the Three Playfair Encryption Rules",
          content:
            "• `HE`: `H` at $(1,1)$, `E` at $(2,0)$ -> Rectangle -> swap columns: $(1,0)=C$, $(2,1)=F$ -> **`CF`**.\n• `LX`: `L` at $(3,0)$, `X` at $(4,3)$ -> Rectangle -> swap columns: $(3,3)=S$, $(4,0)=U$ -> **`SU`**.\n• `LO`: `L` at $(3,0)$, `O` at $(0,1)$ -> Rectangle -> swap columns: $(3,1)=P$, $(0,0)=M$ -> **`PM`**.\nCiphertext = `CFSUPM`."
        },
        {
          label: "Step 4: Decrypt `CFSUPM` and Remove Filler",
          content:
            "Split into `CF`, `SU`, `PM`:\n• `CF`: $(1,0)$ and $(2,1)$ -> Rectangle -> $(1,1)=H$, $(2,0)=E$ -> `HE`.\n• `SU`: $(3,3)$ and $(4,0)$ -> Rectangle -> $(3,0)=L$, $(4,3)=X$ -> `LX`.\n• `PM`: $(3,1)$ and $(0,0)$ -> Rectangle -> $(3,0)=L$, $(0,1)=O$ -> `LO`.\nRaw output: `HELXLO`. Remove the filler `X` between the two `L`s -> **`HELLO`**."
        }
      ],
      finalAnswer:
        "Ciphertext: `CFSUPM`. Decryption recovers `HELXLO`, yielding plaintext `HELLO` after removing filler `X`.",
      commonMistakes: [
        "Forgetting to merge `I` and `J` (leaving a 26th letter hanging outside the 5×5 grid).",
        "Reversing the rectangle output order (`FC` instead of `CF`) — always match the FIRST plaintext letter's row first."
      ],
      markingTip:
        "Write coordinates $(r, c)$ next to every pair before transforming; it makes rectangle column-swapping $(r_1, c_2), (r_2, c_1)$ mechanical and error-free."
    },
    {
      id: "cg-w5",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-labs",
      source: "CG - Lab 2.ipynb & CG - Lab 3.ipynb",
      title: "Playfair Lab Challenge: Decrypt GATLMZCLRQXA (MONARCHY) & Digraphs for BALLOON AT NOON",
      statement:
        "(a) Decrypt `GATLMZCLRQXA` using keyword `MONARCHY` (demonstrating ALL THREE Playfair rules: row, column, and rectangle). (b) Build the key square for `SECURITY` and split `BALLOON AT NOON` into Playfair digraphs (Lab 2/3 Section 1.9).",
      prerequisites: [
        "`MONARCHY` matrix from Walkthrough 4",
        "Decryption rules: Same Row -> Left `((c-1)%5)`, Same Col -> Up `((r-1)%5)`, Rectangle -> Swap Columns"
      ],
      steps: [
        {
          label: "Step 1: Split `GATLMZCLRQXA` into 6 Digraphs",
          content:
            "`GA`, `TL`, `MZ`, `CL`, `RQ`, `XA`. Recall `MONARCHY` grid rows 0–4: `MONAR`, `CHYBD`, `EFGIK`, `LPQST`, `UVWXZ`."
        },
        {
          label: "Step 2: Decrypt Each Pair Using All Three Rules",
          content:
            "• `GA`: `G`(2,2) & `A`(0,3) -> **Rectangle** -> $(2,3)=I$, $(0,2)=N$ -> **`IN`**.\n• `TL`: `T`(3,4) & `L`(3,0) -> **Same Row (shift LEFT, wrap)** -> $(3,3)=S$, $(3,4)=T$ -> **`ST`**.\n• `MZ`: `M`(0,0) & `Z`(4,4) -> **Rectangle** -> $(0,4)=R$, $(4,0)=U$ -> **`RU`**.\n• `CL`: `C`(1,0) & `L`(3,0) -> **Same Column (shift UP)** -> $(0,0)=M$, $(2,0)=E$ -> **`ME`**.\n• `RQ`: `R`(0,4) & `Q`(3,2) -> **Rectangle** -> $(0,2)=N$, $(3,4)=T$ -> **`NT`**.\n• `XA`: `X`(4,3) & `A`(0,3) -> **Same Column (shift UP, wrap)** -> $(3,3)=S$, $(4,3)=X$ -> **`SX`**."
        },
        {
          label: "Step 3: Assemble Plaintext & Strip Trailing Filler",
          content:
            "Concatenate: `IN` + `ST` + `RU` + `ME` + `NT` + `SX` = `INSTRUMENTSX`. Drop the trailing padding `X` -> **`INSTRUMENTS`**."
        },
        {
          label: "Step 4: Part (b) — `SECURITY` Square & `BALLOON AT NOON` Digraphs",
          content:
            "`SECURITY` has no duplicate letters; fill remaining A–Z (skip `J`):\nRow 0: `S E C U R`\nRow 1: `I/J T Y A B`\nRow 2: `D F G H K`\nRow 3: `L M N O P`\nRow 4: `Q V W X Z`\nClean `BALLOON AT NOON` -> `BALLOONATNOON` (13 letters). Pair left-to-right: `BA`, `LL` -> insert `X` -> `LX`, `LO`, `ON`, `AT`, `NO`, `ON`! Notice `OO` in `BALLOON` splits across `LO` and `ON` and `OO` in `NOON` splits across `NO` and `ON`, so NO extra `X` is inserted for either `OO`!"
        }
      ],
      finalAnswer:
        "(a) `GATLMZCLRQXA` decrypts to `INSTRUMENTSX` $\\rightarrow$ **`INSTRUMENTS`**. (b) Digraphs of `BALLOON AT NOON`: `BA LX LO ON AT NO ON`.",
      commonMistakes: [
        "Shifting right/down instead of left/up during Playfair decryption (especially on wrap-around pairs like `TL` and `XA`).",
        "Inserting an unnecessary `X` into `OO` inside `BALLOON` or `NOON` — only double letters inside the SAME pair trigger an `X`!"
      ],
      markingTip:
        "Wrap-around check: in row/col decryption, column 0 wraps LEFT to column 4 (`L` -> `T`), and row 0 wraps UP to row 4 (`A` -> `X`)."
    },
    {
      id: "cg-w6",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-3",
      source: "CG - Lecture 3.pdf & CG - Lab 3.ipynb",
      title: "Hill Cipher 2×2 Encryption (CASE & HELP with Key Matrix [[3,3],[2,5]])",
      statement:
        "Using the $2 \\times 2$ Hill key matrix $K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$, encrypt (a) `CASE` (Lec 3) and (b) `HELP` (Lab 3) modulo 26.",
      prerequisites: [
        "$A=0, B=1, \\dots, Z=25$",
        "$\\begin{pmatrix} c_1 \\\\ c_2 \\end{pmatrix} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} p_1 \\\\ p_2 \\end{pmatrix} \\bmod 26$"
      ],
      steps: [
        {
          label: "Step 1: Part (a) — Encrypt `CASE` Block 1 (`CA`)",
          content:
            "Split `CASE` into column vectors `CA` $= \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$ and `SE` $= \\begin{pmatrix} 18 \\\\ 4 \\end{pmatrix}$.\nMultiply $K \\cdot \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$:\n• $c_1 = (3 \\times 2 + 3 \\times 0) \\bmod 26 = 6 \\rightarrow G$\n• $c_2 = (2 \\times 2 + 5 \\times 0) \\bmod 26 = 4 \\rightarrow E$\nBlock 1 ciphertext = `GE`."
        },
        {
          label: "Step 2: Part (a) — Encrypt `CASE` Block 2 (`SE`)",
          content:
            "Multiply $K \\cdot \\begin{pmatrix} 18 \\\\ 4 \\end{pmatrix}$:\n• $c_1 = (3 \\times 18 + 3 \\times 4) \\bmod 26 = (54 + 12) \\bmod 26 = 66 \\bmod 26 = 14 \\rightarrow O$ (since $66 = 2 \\times 26 + 14$)\n• $c_2 = (2 \\times 18 + 5 \\times 4) \\bmod 26 = (36 + 20) \\bmod 26 = 56 \\bmod 26 = 4 \\rightarrow E$ (since $56 = 2 \\times 26 + 4$)\nCombine blocks: `CASE` $\\rightarrow$ **`GEOE`**."
        },
        {
          label: "Step 3: Part (b) — Encrypt `HELP` (`HE` and `LP`)",
          content:
            "• Block `HE` $= (7, 4)$:\n  $c_1 = (3 \\times 7 + 3 \\times 4) \\bmod 26 = 33 \\bmod 26 = 7 \\rightarrow H$\n  $c_2 = (2 \\times 7 + 5 \\times 4) \\bmod 26 = 34 \\bmod 26 = 8 \\rightarrow I$ -> **`HI`**.\n• Block `LP` $= (11, 15)$:\n  $c_1 = (3 \\times 11 + 3 \\times 15) \\bmod 26 = 78 \\bmod 26 = 0 \\rightarrow A$ (since $78 = 3 \\times 26$)\n  $c_2 = (2 \\times 11 + 5 \\times 15) \\bmod 26 = 97 \\bmod 26 = 19 \\rightarrow T$ (since $97 = 3 \\times 26 + 19$) -> **`AT`**.\nCombine blocks: `HELP` $\\rightarrow$ **`HIAT`**."
        }
      ],
      finalAnswer:
        "(a) `CASE` $\\rightarrow$ **`GEOE`**. (b) `HELP` $\\rightarrow$ **`HIAT`**.",
      commonMistakes: [
        "Multiplying row vector on the left instead of column vector on the right (Lecture 3 & Lab 3 both use $C = K \\cdot P$ with column vectors!).",
        "Arithmetic errors when reducing multiples of 26 (memorize multiples: $26, 52, 78, 104, 130, 156, 182, 208, 234, 260$)."
      ],
      markingTip:
        "Jot down the first 10 multiples of 26 (`26, 52, 78, 104, 130, 156, 182, 208, 234, 260`) at the top of your exam page — it cuts Hill mod-26 errors to zero!"
    },
    {
      id: "cg-w7",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-3",
      source: "CG - Lecture 3.pdf & CG - Lab 3.ipynb",
      title: "Hill Cipher Key Validity, Modular Inverse $K^{-1} \\bmod 26$ & Full Decryption of GEOE",
      statement:
        "(a) Test whether $K_1 = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$, $K_2 = \\begin{pmatrix} 4 & 6 \\\\ 2 & 5 \\end{pmatrix}$, and $K_3 = \\begin{pmatrix} 5 & 8 \\\\ 17 & 3 \\end{pmatrix}$ are valid Hill keys mod 26. (b) Find $K_1^{-1} \\bmod 26$ and decrypt `GEOE` back to `CASE`.",
      prerequisites: [
        "Key validity: $\\gcd(\\det K \\bmod 26, 26) = 1$ (odd and not divisible by 13)",
        "$K^{-1} = \\det^{-1} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\bmod 26$"
      ],
      steps: [
        {
          label: "Step 1: Check Key Validity via $\\det(K) \\bmod 26$",
          content:
            "• $K_1 = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$: $\\det = (3)(5) - (3)(2) = 15 - 6 = 9$. $\\gcd(9, 26) = 1 \\Rightarrow$ **VALID**.\n• $K_2 = \\begin{pmatrix} 4 & 6 \\\\ 2 & 5 \\end{pmatrix}$: $\\det = (4)(5) - (6)(2) = 20 - 12 = 8$. Even ($\\gcd(8, 26) = 2 \\neq 1$) $\\Rightarrow$ **INVALID** (no inverse exists).\n• $K_3 = \\begin{pmatrix} 5 & 8 \\\\ 17 & 3 \\end{pmatrix}$: $\\det = (5)(3) - (8)(17) = 15 - 136 = -121$. Add $5 \\times 26 = 130$: $-121 + 130 = 9$. $\\gcd(9, 26) = 1 \\Rightarrow$ **VALID**!"
        },
        {
          label: "Step 2: Find Modular Multiplicative Inverse of $\\det(K_1) = 9$ mod 26",
          content:
            "We need $x \\in \\{1..25\\}$ such that $9x \\equiv 1 \\pmod{26}$.\nTest small values: $9 \\times 1 = 9$, $9 \\times 2 = 18$, $9 \\times 3 = 27 = 26 + 1 \\equiv 1 \\pmod{26}$.\nTherefore $9^{-1} \\bmod 26 = 3$."
        },
        {
          label: "Step 3: Compute Adjugate Matrix and Reduce Modulo 26",
          content:
            "Swap diagonal $(3, 5) \\to (5, 3)$ and negate off-diagonal $(3, 2) \\to (-3, -2)$:\n$$K_1^{-1} = 3 \\begin{pmatrix} 5 & -3 \\\\ -2 & 3 \\end{pmatrix} \\bmod 26 = \\begin{pmatrix} 15 & -9 \\\\ -6 & 9 \\end{pmatrix} \\bmod 26$$\nAdd 26 to negative entries: $-9 + 26 = 17$, $-6 + 26 = 20$.\n$$K_1^{-1} = \\begin{pmatrix} 15 & 17 \\\\ 20 & 9 \\end{pmatrix}$$\nQuick sanity check: $K_1 K_1^{-1} \\bmod 26 = \\begin{pmatrix} 105 & 78 \\\\ 130 & 79 \\end{pmatrix} \\bmod 26 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$!"
        },
        {
          label: "Step 4: Decrypt `GEOE` Using $K_1^{-1}$",
          content:
            "• Vector 1 `GE` $= (6, 4)$:\n  $p_1 = (15 \\times 6 + 17 \\times 4) \\bmod 26 = (90 + 68) \\bmod 26 = 158 \\bmod 26 = 2 \\rightarrow C$ ($158 = 6 \\times 26 + 2$)\n  $p_2 = (20 \\times 6 + 9 \\times 4) \\bmod 26 = (120 + 36) \\bmod 26 = 156 \\bmod 26 = 0 \\rightarrow A$ ($156 = 6 \\times 26 + 0$).\n  *(Note: Lec 3 Slide 73 had a small print typo showing 136/6 before Slide 74 correctly wrote 0 -> `A` — the exact sum is $120+36=156 \\equiv 0$!)*\n• Vector 2 `OE` $= (14, 4)$:\n  $p_1 = (15 \\times 14 + 17 \\times 4) \\bmod 26 = (210 + 68) \\bmod 26 = 278 \\bmod 26 = 18 \\rightarrow S$ ($278 = 10 \\times 26 + 18$)\n  $p_2 = (20 \\times 14 + 9 \\times 4) \\bmod 26 = (280 + 36) \\bmod 26 = 316 \\bmod 26 = 4 \\rightarrow E$ ($316 = 12 \\times 26 + 4$).\nRecovered Plaintext = **`CASE`**."
        }
      ],
      finalAnswer:
        "$K_1$ and $K_3$ are valid ($\\det \\equiv 9$); $K_2$ is invalid ($\\det = 8$). $K_1^{-1} = \\begin{pmatrix} 15 & 17 \\\\ 20 & 9 \\end{pmatrix}$, which decrypts `GEOE` $\\rightarrow$ **`CASE`**.",
      commonMistakes: [
        "Forgetting to add 26 to negative entries in the adjugate ($-9 \\to 17$, $-6 \\to 20$).",
        "Checking only $\\det \\neq 0$ instead of $\\gcd(\\det, 26) = 1$ (even determinants and 13 fail mod 26 even though they are non-zero!)."
      ],
      markingTip:
        "Always multiply the top-left entry of $K \\cdot K^{-1} \\bmod 26$ as a 5-second sanity check: $(3\\cdot 15 + 3\\cdot 20) = 105 = 4(26)+1 \\equiv 1 \\pmod{26}$ confirms your inverse is rock solid."
    },
    {
      id: "cg-w8",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-labs",
      source: "CG - Lab 3.ipynb",
      title: "Hill Cipher Odd-Length Padding (HELLO), Diffusion Check (HE vs HF) & 3×3 Trace (ACT)",
      statement:
        "(a) Encrypt `HELLO` (5 letters) using $K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$ (Lab 3 Exercise 2.8). (b) Demonstrate diffusion by comparing `HE` vs. `HF` under the same key. (c) Encrypt `ACT` using the $3 \\times 3$ key $K_3 = \\begin{pmatrix} 6 & 24 & 1 \\\\ 13 & 16 & 10 \\\\ 20 & 17 & 15 \\end{pmatrix}$ (Lab 3 Section 2.9).",
      prerequisites: [
        "Pad odd-length plaintext with `X` (23) for $2\\times 2$ Hill",
        "Matrix-vector multiplication modulo 26"
      ],
      steps: [
        {
          label: "Step 1: Part (a) — Pad `HELLO` to `HELLOX` and Encrypt",
          content:
            "`HELLO` has 5 letters (odd) -> append `X` (23) -> 3 pairs: `HE` $(7,4)$, `LL` $(11,11)$, `OX` $(14,23)$.\n• `HE`: $(3\\cdot 7 + 3\\cdot 4, \\; 2\\cdot 7 + 5\\cdot 4) = (33, 34) \\bmod 26 = (7, 8) \\rightarrow$ `HI`.\n• `LL`: $(3\\cdot 11 + 3\\cdot 11, \\; 2\\cdot 11 + 5\\cdot 11) = (66, 77) \\bmod 26 = (14, 25) \\rightarrow$ `OZ` (since $66=52+14$, $77=52+25$).\n• `OX`: $(3\\cdot 14 + 3\\cdot 23, \\; 2\\cdot 14 + 5\\cdot 23) = (42+69, \\; 28+115) = (111, 143) \\bmod 26 = (7, 13) \\rightarrow$ `HN` (since $111=104+7$, $143=130+13$).\nCiphertext = **`HIOZHN`**."
        },
        {
          label: "Step 2: Part (b) — Demonstrate Diffusion (`HE` vs. `HF`)",
          content:
            "We already have `HE` $(7,4) \\rightarrow$ `HI`. Now change only the second letter to `F` (5) -> `HF` $(7,5)$:\n• $c_1 = (3\\cdot 7 + 3\\cdot 5) \\bmod 26 = 36 \\bmod 26 = 10 \\rightarrow K$\n• $c_2 = (2\\cdot 7 + 5\\cdot 5) \\bmod 26 = 39 \\bmod 26 = 13 \\rightarrow N$.\n`HE` -> `HI`, whereas `HF` -> `KN`: changing ONE plaintext letter changed BOTH ciphertext letters! That property is **diffusion**."
        },
        {
          label: "Step 3: Part (c) — $3 \\times 3$ Hill Encryption of `ACT`",
          content:
            "Convert `ACT` -> $\\mathbf{P} = (0, 2, 19)^T$. Multiply by $K_3$:\n• $c_1 = (6\\cdot 0 + 24\\cdot 2 + 1\\cdot 19) \\bmod 26 = (0 + 48 + 19) \\bmod 26 = 67 \\bmod 26 = 15 \\rightarrow P$\n• $c_2 = (13\\cdot 0 + 16\\cdot 2 + 10\\cdot 19) \\bmod 26 = (0 + 32 + 190) \\bmod 26 = 222 \\bmod 26 = 14 \\rightarrow O$ ($222 = 8 \\times 26 + 14$)\n• $c_3 = (20\\cdot 0 + 17\\cdot 2 + 15\\cdot 19) \\bmod 26 = (0 + 34 + 285) \\bmod 26 = 319 \\bmod 26 = 7 \\rightarrow H$ ($319 = 12 \\times 26 + 7$).\nResult: `ACT` $\\rightarrow$ **`POH`**."
        }
      ],
      finalAnswer:
        "(a) `HELLO` (padded to `HELLOX`) $\\rightarrow$ **`HIOZHN`**. (b) `HE` $\\to$ `HI` vs. `HF` $\\to$ `KN` (both output letters change = diffusion). (c) 3×3 Hill: `ACT` $\\rightarrow$ **`POH`**.",
      commonMistakes: [
        "Forgetting to pad odd-length `HELLO` with `X` (23) before pairing.",
        "Thinking `77 mod 26 = 25` is `A` instead of `Z` (`Z = 25`, `A = 0`)."
      ],
      markingTip:
        "If asked why Hill is stronger than Caesar, cite this exact `HE -> HI` vs `HF -> KN` diffusion demo — then contrast it with Hill's KPA weakness."
    },
    {
      id: "cg-w9",
      kind: "algorithm",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "CG - Lecture 5.pdf",
      title: "DES Cipher Function $f(R_{i-1}, K_i)$ Trace: Expansion $E$, XOR, Exact S-Box ($S_1, S_2$) & P-Box",
      statement:
        "Given the 32-bit right half $R_{i-1} = \\texttt{11110000 10101010 11110000 10101010}$ (bits 1..32) and the first 12 bits of round subkey $K_i$ as $\\texttt{011011 101101}$, trace the first two 6-bit groups through DES Expansion ($E$), Key Mixing ($\\oplus$), S-Boxes $S_1$ and $S_2$ (using Lecture 5 Slide 11 tables), and explain the final P-box and Feistel XOR step.",
      prerequisites: [
        "DES $E$-table rows 1–2: `[32, 1, 2, 3, 4, 5]` and `[4, 5, 6, 7, 8, 9]`",
        "S-box indexing: outer bits $(b_1 b_6)_2 =$ row (0–3), middle bits $(b_2 b_3 b_4 b_5)_2 =$ col (0–15)",
        "Lec 5 Slide 11 $S_1$ row 1: `[0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8]`; $S_2$ row 0: `[15,1,8,14,6,11,3,4,9,7,2,13,12,0,5,10]`"
      ],
      steps: [
        {
          label: "Step 1: Read Bit Positions of $R_{i-1}$ (1-Indexed) & Apply Expansion $E$",
          content:
            "From $R_{i-1} = \\texttt{11110000\\dots 1010}$: bit 32 = `0`, bits 1..4 = `1111`, bits 5..8 = `0000`, bit 9 = `1`.\n• $E$ Group 1 (positions `32,1,2,3,4,5`): **`011110`**\n• $E$ Group 2 (positions `4,5,6,7,8,9`): **`100001`**\nNotice how bits 4 and 5 are duplicated across adjacent groups, expanding 32 bits to 48 bits."
        },
        {
          label: "Step 2: Key Mixing — Bitwise XOR with $K_i$",
          content:
            "• $B_1 = E_1 \\oplus K_{i,1} = \\texttt{011110} \\oplus \\texttt{011011} = \\texttt{000101}$\n• $B_2 = E_2 \\oplus K_{i,2} = \\texttt{100001} \\oplus \\texttt{101101} = \\texttt{001100}$."
        },
        {
          label: "Step 3: S-Box Lookups in $S_1$ and $S_2$ (6 bits -> 4 bits each)",
          content:
            "• For $B_1 = \\texttt{000101}$ in $S_1$:\n  Outer bits $b_1 b_6 = \\texttt{01}_2 = 1$ (Row 1).\n  Middle 4 bits $b_2 b_3 b_4 b_5 = \\texttt{0010}_2 = 2$ (Col 2).\n  From Lec 5 Slide 11, $S_1[1][2] = 7 = \\texttt{0111}_2$.\n• For $B_2 = \\texttt{001100}$ in $S_2$:\n  Outer bits $b_1 b_6 = \\texttt{00}_2 = 0$ (Row 0).\n  Middle 4 bits $b_2 b_3 b_4 b_5 = \\texttt{0110}_2 = 6$ (Col 6).\n  From Lec 5 Slide 11, $S_2[0][6] = 3 = \\texttt{0011}_2$."
        },
        {
          label: "Step 4: P-Box Permutation & Feistel Round Completion",
          content:
            "All 8 S-boxes yield $8 \\times 4 = 32$ bits (starting with `0111 0011 ...`). These 32 bits are reordered by the 32-bit P-box (`16, 7, 20, 21, ... , 4, 25`) to produce $f(R_{i-1}, K_i)$. Finally, the round outputs $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus f(R_{i-1}, K_i)$."
        }
      ],
      finalAnswer:
        "$B_1 = \\texttt{000101} \\xrightarrow{S_1[1][2]} 7 (\\texttt{0111}_2)$; $B_2 = \\texttt{001100} \\xrightarrow{S_2[0][6]} 3 (\\texttt{0011}_2)$; combined 32-bit S-box output passes through $P$ and XORs with $L_{i-1}$ to form $R_i$.",
      commonMistakes: [
        "Using 0-indexed bit positions on DES tables (all DES tables — $IP, E, P, PC\\text{-}1, PC\\text{-}2, IP^{-1}$ — are **1-indexed** from bit 1!).",
        "Taking the first two bits instead of the outer bits ($b_1 b_6$) as the S-box row index."
      ],
      markingTip:
        "Always write the binary decomposition explicitly: `000101 -> row = 01 (1), col = 0010 (2) -> S1[1][2] = 7 = 0111` — graders check every one of those four pieces."
    },
    {
      id: "cg-w10",
      kind: "algorithm",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "CG - Lecture 5.pdf",
      title: "DES Key Schedule Walkthrough: PC-1 (64→56), Round Shifts & PC-2 Compression (56→48)",
      statement:
        "Trace the complete DES key-schedule pipeline from a 64-bit input key $K$ to the sixteen 48-bit round subkeys $K_1 \\dots K_{16}$, explicitly verifying why $C_{16} = C_0$ and $D_{16} = D_0$ and demonstrating a left circular shift on a 28-bit half.",
      prerequisites: [
        "PC-1 drops the 8 parity bits (positions 8, 16, 24, 32, 40, 48, 56, 64)",
        "Round shift table (Lec 5 Slide 15): 1 bit in rounds 1, 2, 9, 16; 2 bits in all other rounds",
        "PC-2 selects and permutes 48 of the 56 bits"
      ],
      steps: [
        {
          label: "Step 1: Permuted Choice 1 (PC-1) — 64 bits $\\rightarrow$ 56 bits",
          content:
            "Every 8th bit of the 64-bit DES key (bits 8, 16, 24, 32, 40, 48, 56, 64) is discarded (may be used for parity / error detection). PC-1 permutes the remaining 56 bits into two 28-bit registers:\n• $C_0$ (first 28 bits of PC-1: starting at input bits `57, 49, 41, ...`)\n• $D_0$ (last 28 bits of PC-1: starting at input bits `63, 55, 47, ...`)."
        },
        {
          label: "Step 2: Apply Round Left Circular Shifts ($i = 1 \\dots 16$)",
          content:
            "In each round, circularly left-shift $C_{i-1}$ and $D_{i-1}$ independently:\n• Rounds **1, 2, 9, 16**: shift left by **1 bit** (4 rounds $\\times$ 1 bit = 4 bits).\n• Rounds **3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15**: shift left by **2 bits** (12 rounds $\\times$ 2 bits = 24 bits).\nMini-example on a 28-bit half starting `1011...00`: a 1-bit circular left shift moves the leftmost `1` to the rightmost end (`011...001`); a 2-bit shift moves `10` to the right end (`11...0010`)."
        },
        {
          label: "Step 3: Verify Total Shift Sum = 28 Bits",
          content:
            "Total shift = $1+1+2+2+2+2+2+2+1+2+2+2+2+2+2+1 = 4 + 24 = 28$ bits. Because each half is 28 bits wide, a 28-bit circular shift returns $C_{16} = C_0$ and $D_{16} = D_0$ — a neat design feature that also lets hardware generate decryption subkeys in reverse via right shifts!"
        },
        {
          label: "Step 4: Permuted Choice 2 (PC-2) — 56 bits $\\rightarrow$ 48-bit Subkey $K_i$",
          content:
            "Concatenate $C_i D_i$ (56 bits) and apply the compression permutation PC-2 (`14, 17, 11, 24, 1, 5, ..., 29, 32`). PC-2 drops 8 bits (4 from $C_i$, 4 from $D_i$) and reorders the chosen 48 bits to yield subkey $K_i$ for round $i$."
        }
      ],
      finalAnswer:
        "64-bit key $\\xrightarrow{\\text{PC-1}}$ 56 bits ($C_0, D_0$ of 28 bits each) $\\xrightarrow{\\text{16 circular shifts (total 28)}}$ $C_i, D_i$ $\\xrightarrow{\\text{PC-2}}$ sixteen 48-bit subkeys $K_1 \\dots K_{16}$, with $C_{16}=C_0, D_{16}=D_0$.",
      commonMistakes: [
        "Shifting $C_i D_i$ together as one 56-bit register instead of shifting the two 28-bit halves independently!",
        "Confusing PC-1 (64 -> 56) with PC-2 (56 -> 48), or missing round 9 in the 1-bit shift list (`1, 2, 9, 16`)."
      ],
      markingTip:
        "Stating BOTH the exact 1-bit rounds (`1, 2, 9, 16`) and the sum $4(1)+12(2)=28$ immediately signals mastery of Lecture 5 Slide 15."
    },
    {
      id: "cg-w11",
      kind: "algorithm",
      difficulty: "medium",
      lectureId: "lec-4",
      source: "CG - Lecture 4.pdf & CG - Section 5.pdf",
      title: "Blowfish $F$-Function & Hybrid Public-Key / Digital Signature Protocol Trace",
      statement:
        "(a) Trace how a 64-bit plaintext passes through Blowfish (including the 32-bit $F$ function with 4 S-boxes). (b) Trace how Bill sends a confidential AND digitally signed file to Paul using hybrid cryptography (Lec 4 Slides 18, 22, 25).",
      prerequisites: [
        "Blowfish uses 16 rounds, 18 32-bit subkeys $P_1..P_{18}$, and 4 S-boxes (8 bits -> 32 bits)",
        "Hybrid confidentiality encrypts message with symmetric key and symmetric key with receiver's public key",
        "Digital signature encrypts file hash with sender's private key"
      ],
      steps: [
        {
          label: "Step 1: Part (a) — Blowfish 16-Round Feistel & Output Whitening",
          content:
            "Split 64-bit plaintext into 32-bit halves $LE_0$ and $RE_0$. For each round $i = 1 \\dots 16$:\n1. Compute $X = LE_{i-1} \\oplus P_i$.\n2. Compute $Y = F(X)$.\n3. Compute $Z = RE_{i-1} \\oplus Y$.\n4. Swap halves: $LE_i = Z$, $RE_i = X$.\nAfter Round 16, undo the final swap and apply final subkeys $P_{17}, P_{18}$: $LE_{17} = LE_{16} \\oplus P_{18}$ and $RE_{17} = RE_{16} \\oplus P_{17}$, producing the 64-bit ciphertext."
        },
        {
          label: "Step 2: Part (a) — Blowfish 32-Bit $F$-Function",
          content:
            "Split 32-bit input $X$ into four 8-bit bytes $a, b, c, d$:\n1. Look up 32-bit outputs $S_1[a], S_2[b], S_3[c], S_4[d]$ from the **4 S-boxes**.\n2. Combine in exact order (Lec 4 Slide 18):\n$$F(X) = \\left(\\left((S_1[a] + S_2[b]) \\bmod 2^{32}\\right) \\oplus S_3[c]\\right) + S_4[d] \\bmod 2^{32}$$\nOutput is 32 bits."
        },
        {
          label: "Step 3: Part (b) — Bill Sends Confidential Hybrid Message to Paul (Lec 4 Slide 22)",
          content:
            "1. Bill generates a random **symmetric key** $K_s$ and encrypts the message: $C_{\\text{msg}} = E_{\\text{sym}}(K_s, M)$.\n2. Bill encrypts $K_s$ with **Paul's public key**: $C_{\\text{key}} = E_{\\text{pub}}(\\text{Pub}_{\\text{Paul}}, K_s)$.\n3. Paul uses **Paul's private key** to recover $K_s = D_{\\text{priv}}(\\text{Priv}_{\\text{Paul}}, C_{\\text{key}})$.\n4. Paul decrypts $M = D_{\\text{sym}}(K_s, C_{\\text{msg}})$."
        },
        {
          label: "Step 4: Part (b) — Digital Signature Creation & Verification (Lec 4 Slide 25)",
          content:
            "To sign a file: (1) Bill hashes the file: $h = H(\\text{File})$. (2) Bill encrypts $h$ with **Bill's private key**: $\\text{Sig} = E_{\\text{priv}}(\\text{Priv}_{\\text{Bill}}, h)$. (3) Bill attaches $\\text{Sig}$ to the file.\nTo verify: Paul decrypts $\\text{Sig}$ with **Bill's public key** to get $h'$, computes $H(\\text{File})$, and checks $h' = H(\\text{File})$."
        }
      ],
      finalAnswer:
        "Blowfish runs 16 rounds with $P_1..P_{18}$ and 4 S-boxes via $((S_1[a]+S_2[b])\\oplus S_3[c])+S_4[d] \\bmod 2^{32}$. Confidentiality encrypts $K_s$ with **Paul's public key**; signing encrypts $H(\\text{File})$ with **Bill's private key**.",
      commonMistakes: [
        "Saying Blowfish has 8 S-boxes (that's DES; Blowfish has 4 S-boxes).",
        "Saying Bill encrypts the symmetric key with Bill's private key or Paul's private key (it MUST be Paul's public key!)."
      ],
      markingTip:
        "Draw clean directional boxes (`File -> Hash -> Encrypt w/ Private Key -> Digital Signature`) just like Lec 4 Slide 25 — diagrams earn instant clarity marks."
    },
    {
      id: "cg-w12",
      kind: "derivation",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "CG - Lecture 7.pdf",
      title: "Interactive Zero-Knowledge Proof of Discrete Log (Schnorr Protocol): Numerical & Algebraic Verification",
      statement:
        "Given public parameters $p = 23$, subgroup order $q = 11$, generator $g = 4$ (where $4^{11} \\equiv 1 \\pmod{23}$), and Prover's private witness $x = 6$: (a) Compute the public statement $y = g^x \\bmod p$. (b) Execute one complete Commitment–Challenge–Response–Verify run using Prover randomness $r = 7$ and Verifier challenge $c = 5$. (c) Prove algebraically why Completeness holds and why reusing $r$ breaks Zero Knowledge.",
      prerequisites: [
        "Public statement: $y = g^x \\bmod p$; Private witness: $x$",
        "Commitment $t = g^r \\bmod p$, Response $s = (r + cx) \\bmod q$, Verification $g^s \\equiv t \\cdot y^c \\pmod p$"
      ],
      steps: [
        {
          label: "Step 1: Compute Public Value $y = g^x \\bmod p$",
          content:
            "With $g = 4, x = 6, p = 23$:\n• $4^2 = 16 \\pmod{23}$\n• $4^3 = 64 \\equiv 18 \\pmod{23}$\n• $4^6 = (4^3)^2 = 18^2 = 324 = 14 \\times 23 + 2 \\equiv 2 \\pmod{23}$.\nSo the public statement is $y = 2$ (Prover keeps $x = 6$ secret)."
        },
        {
          label: "Step 2: Commitment & Challenge",
          content:
            "1. **Commitment**: Prover chooses random $r = 7$ and computes $t = g^r \\bmod p = 4^7 \\bmod 23 = (4^6 \\cdot 4) \\bmod 23 = (2 \\times 4) \\bmod 23 = 8$. Prover sends $t = 8$ to Verifier.\n2. **Challenge**: Verifier picks random challenge $c = 5$ and sends $c = 5$ to Prover."
        },
        {
          label: "Step 3: Response & Verification",
          content:
            "3. **Response**: Prover computes $s = (r + c \\cdot x) \\bmod q = (7 + 5 \\times 6) \\bmod 11 = 37 \\bmod 11 = 4$. Prover sends $s = 4$.\n4. **Verify**: Verifier checks $g^s \\stackrel{?}{\\equiv} t \\cdot y^c \\pmod{23}$:\n• LHS: $g^s \\bmod 23 = 4^4 \\bmod 23 = 256 \\bmod 23 = 3$ (since $11 \\times 23 = 253$, $256 - 253 = 3$).\n• RHS: $t \\cdot y^c \\bmod 23 = 8 \\cdot 2^5 \\bmod 23 = (8 \\times 32) \\bmod 23 = 256 \\bmod 23 = 3$.\nSince LHS $= 3 =$ RHS, the Verifier **ACCEPTS** without ever learning $x = 6$!"
        },
        {
          label: "Step 4: Algebraic Completeness & Nonce-Reuse Risk",
          content:
            "• **Completeness proof**: Since $s \\equiv r + cx \\pmod q$ and $g^q \\equiv 1 \\pmod p$,\n$$g^s \\equiv g^{r + cx} = g^r \\cdot (g^x)^c \\equiv t \\cdot y^c \\pmod p.$$\n• **Why fresh $r$ is mandatory**: If Prover reused the same $r$ for two distinct challenges $c_1 \\neq c_2$, getting $s_1 = r + c_1 x \\pmod q$ and $s_2 = r + c_2 x \\pmod q$, subtracting cancels $r$: $s_1 - s_2 \\equiv (c_1 - c_2)x \\pmod q$, immediately leaking $x = (s_1 - s_2)(c_1 - c_2)^{-1} \\bmod q$!"
        }
      ],
      finalAnswer:
        "Public $y = 2$, commitment $t = 8$, response $s = 4$, verification $4^4 \\equiv 8 \\cdot 2^5 \\equiv 3 \\pmod{23}$ (ACCEPT). Completeness holds because $g^{r+cx} = g^r (g^x)^c = t \\cdot y^c$.",
      commonMistakes: [
        "Computing $s = r + cx$ modulo $p$ instead of modulo the subgroup order $q$ (exponents live mod $q$, group elements live mod $p$!).",
        "Thinking a single run with a tiny challenge space gives perfect soundness — Lec 7 notes soundness is probabilistic and repeating (or using a large challenge space) drives cheating probability to negligible."
      ],
      markingTip:
        "Explicitly label all 4 roles/messages (`Public: g, y`, `Private: x`, `Random: r`, and the 4 arrows `Commit -> Challenge -> Respond -> Verify`) to match Lec 7 Slide 11."
    }
  ],

  mcqs: [
    // ==================== PAST SECTION 5 QUESTIONS (20) ====================
    {
      id: "cg-q1",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q1)",
      question: "Which of the following is a block cipher?",
      options: ["RC4", "A5", "DES", "RSA"],
      answerIndex: 2,
      explanation:
        "From Lecture 4 Slides 12 & 15, DES (along with Blowfish and AES) is a symmetric block cipher. RC4 and A5 are stream ciphers, and RSA is an asymmetric cipher."
    },
    {
      id: "cg-q2",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q2)",
      question: "Which of the following is a stream cipher?",
      options: ["Blowfish", "A5", "DES", "AES"],
      answerIndex: 1,
      explanation:
        "Lecture 4 Slide 12 lists RC4 and A5 as stream ciphers, while Blowfish, DES, and AES are block ciphers."
    },
    {
      id: "cg-q3",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q3)",
      question: "ECB stands for:",
      options: [
        "Electronic Codebook",
        "Encrypted Cipher Block",
        "Electronic Cipher Binary",
        "Enhanced Codebook"
      ],
      answerIndex: 0,
      explanation:
        "Lecture 4 Slide 14 lists the three block cipher modes of operation: Electronic Codebook Mode (ECB), Cipher Block Chaining Mode (CBC), and Propagating Cipher-Block Chaining (PCBC)."
    },
    {
      id: "cg-q4",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q4)",
      question: "PCBC stands for:",
      options: [
        "Public cipher block chaining",
        "Propagating cipher-block chaining",
        "Private cipher block chaining",
        "Parallel cipher block chaining"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 4 Slide 14 explicitly names the third block cipher mode 'Propagating cipher-block chaining' (PCBC)."
    },
    {
      id: "cg-q5",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q5)",
      question: "The plaintext block size in DES is:",
      options: ["32 bits", "56 bits", "64 bits", "128 bits"],
      answerIndex: 2,
      explanation:
        "DES processes 64-bit plaintext blocks to produce 64-bit ciphertext blocks (Lecture 5 Slides 3 & 17)."
    },
    {
      id: "cg-q6",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q6)",
      question: "How many rounds does DES have?",
      options: ["8", "10", "16", "32"],
      answerIndex: 2,
      explanation:
        "DES executes 16 Feistel rounds, each using a 48-bit round subkey (Lecture 5 Slides 3, 4 & 17)."
    },
    {
      id: "cg-q7",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q7)",
      question: "In DES, the 64-bit key is reduced by Permuted Choice 1 (PC-1) to:",
      options: ["48 bits", "56 bits", "32 bits", "64 bits"],
      answerIndex: 1,
      explanation:
        "PC-1 discards the 8 parity/error-detection bits from the 64-bit key, leaving an effective 56-bit key split into two 28-bit halves $C_0$ and $D_0$ (Lecture 4 Slide 16; Lecture 5 Slide 15)."
    },
    {
      id: "cg-q8",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q8)",
      question: "The subkey $K_i$ used in each DES round is:",
      options: ["28 bits", "32 bits", "48 bits", "64 bits"],
      answerIndex: 2,
      explanation:
        "After left circular shifts, Permuted Choice 2 (compression permutation) selects 48 out of the 56 bits to form each round subkey $K_i$ (Lecture 5 Slide 16)."
    },
    {
      id: "cg-q9",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q9)",
      question: "In the DES function $F$, the S-box stage converts:",
      options: [
        "64 bits to 56 bits",
        "48 bits to 32 bits",
        "32 bits to 48 bits",
        "56 bits to 48 bits"
      ],
      answerIndex: 1,
      explanation:
        "The 48-bit result of $E(R_{i-1}) \\oplus K_i$ is split into eight 6-bit blocks; each of the 8 S-boxes outputs 4 bits, converting 48 bits to 32 bits (Lecture 4 Slide 17; Lecture 5 Slide 10). Note: Expansion $E$ converts 32 -> 48 bits, PC-1 converts 64 -> 56, and PC-2 converts 56 -> 48."
    },
    {
      id: "cg-q10",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q10)",
      question: "How many S-boxes are used in the Blowfish $F$ function?",
      options: ["2", "3", "4", "8"],
      answerIndex: 2,
      explanation:
        "Lecture 4 Slide 18 shows Blowfish splitting its 32-bit input into four 8-bit bytes ($a, b, c, d$) fed into 4 S-boxes (Sbox 1 through Sbox 4), each outputting 32 bits."
    },
    {
      id: "cg-q11",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q11)",
      question: "How many rounds does Blowfish have?",
      options: ["8", "16", "12", "32"],
      answerIndex: 1,
      explanation:
        "As shown on Lecture 4 Slide 18, Blowfish is a 16-round Feistel cipher using subkeys $P_1 \\dots P_{16}$ in the rounds and $P_{17}, P_{18}$ for final output whitening."
    },
    {
      id: "cg-q12",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q12)",
      question: "In a stream cipher, the ciphertext is produced by:",
      options: [
        "XORing the plaintext with a keystream",
        "Swapping left and right halves",
        "Hashing the plaintext",
        "Encrypting with a public key"
      ],
      answerIndex: 0,
      explanation:
        "Lecture 4 Slide 19 illustrates a stream cipher: a Keystream Generator outputs bits that are XORed with the Plaintext Message to produce the Ciphertext Message."
    },
    {
      id: "cg-q13",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q13)",
      question: "According to the lecture, which cipher is more suitable for hardware implementation?",
      options: ["Block cipher", "Stream cipher", "Neither", "Both equally"],
      answerIndex: 1,
      explanation:
        "Lecture 4 Slide 20's comparison table explicitly states that stream ciphers can be more suitable for hardware implementation."
    },
    {
      id: "cg-q14",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q14)",
      question: "According to the lecture, which cipher is easier to implement in software?",
      options: ["Stream cipher", "Block cipher", "Neither", "Only asymmetric ciphers"],
      answerIndex: 1,
      explanation:
        "Lecture 4 Slide 20 states that block ciphers can be easier to implement in software, whereas bit-by-bit stream ciphers are not really suitable for software implementation."
    },
    {
      id: "cg-q15",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q15)",
      question: "According to the lecture comparison table, which cipher is described as using the key one time?",
      options: ["Stream cipher", "Block cipher", "Both", "Neither"],
      answerIndex: 1,
      explanation:
        "Professor-specific exam trap! Lecture 4 Slide 20's table writes 'Used key one time' under Block Cipher and 'Used key more time' under Stream Cipher, and Section 5's official key marks B (Block cipher)."
    },
    {
      id: "cg-q16",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q16)",
      question: "Asymmetric encryption uses:",
      options: [
        "The same key for both operations",
        "No keys",
        "Two different keys for encryption and decryption",
        "One shared secret only"
      ],
      answerIndex: 2,
      explanation:
        "Lecture 4 Slide 21 states: 'Asymmetric systems use two different keys for encryption and decryption purposes' (a public key and a private key)."
    },
    {
      id: "cg-q17",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q17)",
      question: "Which of the following is NOT an asymmetric cipher?",
      options: ["RSA", "ElGamal", "Blowfish", "Elliptic Curve"],
      answerIndex: 2,
      explanation:
        "Blowfish is a symmetric block cipher (Lec 4 Slide 12 & 15). RSA, ElGamal, Elliptic Curve, and Diffie-Hellman are the four asymmetric ciphers listed on Slide 23."
    },
    {
      id: "cg-q18",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q18)",
      question: "In the Public Key slide, Bill sends Paul a message. The symmetric key is encrypted with:",
      options: [
        "Bill's private key",
        "Paul's public key",
        "Paul's private key",
        "Bill's public key"
      ],
      answerIndex: 1,
      explanation:
        "On Lecture 4 Slide 22, Bill encrypts the message with a symmetric key and encrypts that symmetric key with Paul's public key, so only Paul can decrypt it using Paul's private key."
    },
    {
      id: "cg-q19",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "CG - Section 5.pdf (Q19)",
      question: "The two approaches to message authentication in the lecture are:",
      options: [
        "Message encryption and hash function",
        "DES and AES",
        "ECB and CBC",
        "RSA and RC4"
      ],
      answerIndex: 0,
      explanation:
        "Lecture 4 Slide 24 presents the two approaches to Message Authentication: Message Encryption and Hash function."
    },
    {
      id: "cg-q20",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "CG - Section 5.pdf (Q20)",
      question: "In a digital signature, the hash value of the file is encrypted with:",
      options: [
        "A private key",
        "A symmetric key",
        "The receiver's hash",
        "No key"
      ],
      answerIndex: 0,
      explanation:
        "Lecture 4 Slide 25 shows the File -> Hash Value -> encrypted with the sender's Private Key to create the Digital Signature."
    },

    // ==================== PAST LECTURE 6 EXERCISES (4) ====================
    {
      id: "cg-q21",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "past",
      source: "CG - Lecture 6.pdf (Slide 20 Exercise A)",
      question: "An attacker intercepts encrypted traffic over a network but has no access to any original messages or decryption service. Which attack model is this?",
      options: [
        "Ciphertext-Only Attack (COA)",
        "Known-Plaintext Attack (KPA)",
        "Chosen-Plaintext Attack (CPA)",
        "Chosen-Ciphertext Attack (CCA)"
      ],
      answerIndex: 0,
      explanation:
        "When the attacker observes only ciphertext samples without matching plaintexts or oracle access, it is a Ciphertext-Only Attack (COA)."
    },
    {
      id: "cg-q22",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "past",
      source: "CG - Lecture 6.pdf (Slide 20 Exercise B)",
      question: "An attacker knows a standard protocol header (such as `'GET /'`) and captures its corresponding ciphertext. Which attack model applies?",
      options: [
        "Ciphertext-Only Attack (COA)",
        "Known-Plaintext Attack (KPA)",
        "Chosen-Plaintext Attack (CPA)",
        "Chosen-Ciphertext Attack (CCA)"
      ],
      answerIndex: 1,
      explanation:
        "Possessing one or more passive plaintext–ciphertext pairs defines a Known-Plaintext Attack (KPA)."
    },
    {
      id: "cg-q23",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "past",
      source: "CG - Lecture 6.pdf (Slide 20 Exercise C)",
      question: "An attacker selects specific messages (such as repeated blocks) and submits them to an encryption service to observe the resulting ciphertexts. Which model is this?",
      options: [
        "Ciphertext-Only Attack (COA)",
        "Known-Plaintext Attack (KPA)",
        "Chosen-Plaintext Attack (CPA)",
        "Chosen-Ciphertext Attack (CCA)"
      ],
      answerIndex: 2,
      explanation:
        "Actively choosing plaintexts and querying an encryption oracle defines a Chosen-Plaintext Attack (CPA)."
    },
    {
      id: "cg-q24",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "past",
      source: "CG - Lecture 6.pdf (Slide 20 Exercise D)",
      question: "An attacker submits modified ciphertexts to a decryption service and observes whether padding or formatting errors occur. Which attack model is this?",
      options: [
        "Ciphertext-Only Attack (COA)",
        "Known-Plaintext Attack (KPA)",
        "Chosen-Plaintext Attack (CPA)",
        "Chosen-Ciphertext Attack (CCA)"
      ],
      answerIndex: 3,
      explanation:
        "Submitting chosen/modified ciphertexts to a decryption interface (decryption oracle) — as in padding-oracle attacks — is a Chosen-Ciphertext Attack (CCA)."
    },

    // ==================== PREDICTED QUESTIONS ACROSS LEC 1–7 & LABS 1–4 (22) ====================
    {
      id: "cg-q25",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 1.pdf",
      question: "What is the study of principles and methods of deciphering ciphertext WITHOUT knowing the secret key called?",
      options: ["Cryptography", "Cryptanalysis", "Cryptology", "Steganography"],
      answerIndex: 1,
      explanation:
        "Lecture 1 Slide 17 defines Cryptanalysis (code breaking) as deciphering ciphertext without knowing the key, whereas Cryptology covers both cryptography and cryptanalysis."
    },
    {
      id: "cg-q26",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 1.pdf",
      question: "Transforming `ABCDEF` into `CEFABD` (rearranging letter positions without changing the letters themselves) is an example of a:",
      options: [
        "Simple substitution cipher",
        "Polyalphabetic substitution cipher",
        "Transposition cipher",
        "Stream cipher"
      ],
      answerIndex: 2,
      explanation:
        "A transposition cipher rearranges the positions of plaintext letters without altering the letters themselves (Lecture 1 Slides 22–23)."
    },
    {
      id: "cg-q27",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 2.pdf & CG - Lab 1.ipynb",
      question: "Using the Caesar cipher with key $K = 5$ ($A=0\\dots Z=25$), what is the ciphertext letter for plaintext `Y` (index 24)?",
      options: ["B", "C", "D", "E"],
      answerIndex: 2,
      explanation:
        "$C = (24 + 5) \\bmod 26 = 29 \\bmod 26 = 3$, and index 3 corresponds to `D` (since $A=0, B=1, C=2, D=3$)."
    },
    {
      id: "cg-q28",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 2.pdf",
      question: "In Vigenère decryption, if a ciphertext letter is `D` (3) and the corresponding key letter is `K` (10), what plaintext letter is recovered?",
      options: ["G", "N", "S", "T"],
      answerIndex: 3,
      explanation:
        "$P = (C - K + 26) \\bmod 26 = (3 - 10 + 26) \\bmod 26 = (-7 + 26) = 19$, which is `T` (first letter of `TUTORIAL` in Lec 2)."
    },
    {
      id: "cg-q29",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 3.pdf & CG - Lab 2.ipynb",
      question: "How is the plaintext `BALLOON` split into Playfair digraphs according to the standard filler rule (`X`)?",
      options: [
        "`BA LL OO N`",
        "`BA LX LO ON`",
        "`BA LX LO OX NX`",
        "`BA LL OX ON`"
      ],
      answerIndex: 1,
      explanation:
        "Pair left-to-right: `BA`, then `LL` triggers an `X` -> `LX`, then the second `L` pairs with `O` -> `LO`, leaving `ON` (no `X` between `OO` because they are in separate digraphs!). Verified in Lab 2 Cell 10."
    },
    {
      id: "cg-q30",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lab 2.ipynb & CG - Lab 3.ipynb",
      question: "Why can a Playfair ciphertext digraph NEVER consist of two identical letters (such as `EE`)?",
      options: [
        "Because the Playfair matrix only contains consonants",
        "Because input pairs always have two distinct letters, and all three reversible grid rules map distinct positions to distinct positions",
        "Because Playfair deletes repeated letters before encryption",
        "Because `E` is merged with `I` and `J`"
      ],
      answerIndex: 1,
      explanation:
        "Filler insertion guarantees every plaintext digraph consists of two distinct letters in distinct cells; shifting right (same row), down (same column), or swapping columns (rectangle) is a bijection on cells, so two distinct input cells can never land on the same output cell."
    },
    {
      id: "cg-q31",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 3.pdf",
      question: "When decrypting a Playfair digraph whose two letters lie in DIFFERENT rows and DIFFERENT columns (a rectangle), what rule is applied?",
      options: [
        "Shift both letters one position left",
        "Shift both letters one position up",
        "Swap their rows while keeping their columns",
        "Apply the exact same rectangle rule as encryption (each keeps its own row and takes the other's column)"
      ],
      answerIndex: 3,
      explanation:
        "The rectangle transformation is self-inverse (an involution): applying $(r_1, c_2), (r_2, c_1)$ a second time recovers $(r_1, c_1), (r_2, c_2)$."
    },
    {
      id: "cg-q32",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lab 3.ipynb",
      question: "Which of the following $2 \\times 2$ matrices is a VALID Hill cipher key modulo 26?",
      options: [
        "$\\begin{pmatrix} 2 & 4 \\\\ 1 & 3 \\end{pmatrix}$",
        "$\\begin{pmatrix} 13 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
        "$\\begin{pmatrix} 4 & 6 \\\\ 2 & 5 \\end{pmatrix}$",
        "$\\begin{pmatrix} 5 & 8 \\\\ 17 & 3 \\end{pmatrix}$"
      ],
      answerIndex: 3,
      explanation:
        "Compute $\\det \\bmod 26$: A has $\\det = 2$ (even, invalid); B has $\\det = 13$ (divisible by 13, invalid); C has $\\det = 8$ (even, invalid); D has $\\det = 15 - 136 = -121 \\equiv 9 \\pmod{26}$, and $\\gcd(9, 26) = 1$ (VALID!)."
    },
    {
      id: "cg-q33",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 3.pdf",
      question: "For the Hill key matrix $K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$ (with $\\det(K) = 9$), what is the modular multiplicative inverse $9^{-1} \\bmod 26$?",
      options: ["3", "9", "11", "17"],
      answerIndex: 0,
      explanation:
        "$9 \\times 3 = 27 = 1 \\times 26 + 1 \\equiv 1 \\pmod{26}$, so $9^{-1} \\bmod 26 = 3$ (Lecture 3 Slide 62)."
    },
    {
      id: "cg-q34",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lab 3.ipynb",
      question: "Why is the Hill cipher considered insecure in practice despite providing good diffusion across a block?",
      options: [
        "It has only 26 possible keys",
        "It cannot encrypt messages longer than 25 letters",
        "It is purely linear, so a small number of known plaintext–ciphertext pairs (KPA) allows solving directly for the key matrix",
        "Its key matrix cannot be inverted even when $\\gcd(\\det K, 26) = 1$"
      ],
      answerIndex: 2,
      explanation:
        "Lab 3 Section 2.7 highlights that while Hill provides block-level diffusion, its linear relationship $\\mathbf{C} = K\\mathbf{P} \\bmod 26$ lets an attacker recover $K$ under a Known-Plaintext Attack (KPA)."
    },
    {
      id: "cg-q35",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 4.pdf (Slide 26)",
      question: "According to Lecture 4's Symmetric vs. Asymmetric summary table, which pair of security services is added by Asymmetric ciphers beyond Confidentiality and Integrity?",
      options: [
        "Compression and error detection",
        "Authentication and non-repudiation",
        "Diffusion and confusion",
        "Data minimization and zero knowledge"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 4 Slide 26 lists Symmetric services as 'Confidentiality and integrity' and Asymmetric services as 'Confidentiality, integrity, authentication, and non-repudiation'."
    },
    {
      id: "cg-q36",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slide 15)",
      question: "In the DES key schedule, in which exact rounds are the 28-bit key halves $C_i$ and $D_i$ circularly shifted left by only **1 bit** (instead of 2 bits)?",
      options: [
        "Rounds 1, 8, 9, 16",
        "Rounds 1, 2, 9, 16",
        "Rounds 1, 2, 8, 15",
        "Rounds 1, 4, 8, 16"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 5 Slide 15 shows the shift table: 1-bit shifts occur in rounds **1, 2, 9, and 16** (4 rounds $\\times 1 + 12$ rounds $\\times 2 = 28$ total shifts)."
    },
    {
      id: "cg-q37",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slide 11)",
      question: "A 6-bit block `101100` enters DES S-Box $S_1$. Which row and column of $S_1$ are selected?",
      options: [
        "Row 2 (`10`), Column 6 (`0110`)",
        "Row 2 (`10`), Column 12 (`1100`)",
        "Row 1 (`01`), Column 6 (`0110`)",
        "Row 3 (`11`), Column 4 (`0100`)"
      ],
      answerIndex: 0,
      explanation:
        "For `101100`: outer bits $b_1 b_6 = \\texttt{10}_2 = 2$ (Row 2) and middle four bits $b_2 b_3 b_4 b_5 = \\texttt{0110}_2 = 6$ (Column 6). From Lec 5 Slide 11, $S_1[2][6] = 2 = \\texttt{0010}_2$."
    },
    {
      id: "cg-q38",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slide 13)",
      question: "What block is fed as the 64-bit input into the DES Final Permutation ($IP^{-1}$) after Round 16?",
      options: [
        "$L_{16} R_{16}$",
        "$R_{16} L_{16}$ (32-bit swapped halves)",
        "$L_0 R_{16}$",
        "$C_{16} D_{16}$"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 5 Slide 13 explicitly notes that the concatenated block $R_{16} L_{16}$ (32-bit swap applied after Round 16 / equivalently no swap after last Feistel XOR) is passed into $IP^{-1}$."
    },
    {
      id: "cg-q39",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slide 16)",
      question: "Why is DES Permuted Choice 2 (PC-2) also called a 'compression permutation'?",
      options: [
        "It compresses plaintext files into ZIP archives before encryption",
        "It both permutes bit order and selects a 48-bit subset out of 56 shifted key bits",
        "It reduces 64-bit ciphertext blocks into 32-bit digests",
        "It maps 32-bit $R_{i-1}$ to 48 bits"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 5 Slide 16 states: 'because this operation permutes the order of the bits as well as selects a subset of bits (48 out of 56), it is called a compression permutation.'"
    },
    {
      id: "cg-q40",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 6.pdf (Slide 16)",
      question: "What distinguishes adaptive CCA2 from non-adaptive CCA1 in formal cryptographic security games?",
      options: [
        "CCA2 allows querying the challenge ciphertext itself for decryption",
        "CCA2 allows permitted decryption queries AFTER receiving the challenge ciphertext (excluding the challenge itself), whereas CCA1 only allows queries before the challenge",
        "CCA1 uses an encryption oracle while CCA2 uses a hash function",
        "CCA1 is strictly stronger than CCA2"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 Slide 16 defines CCA1 as allowing decryption queries only before the challenge ciphertext is issued, while CCA2 also permits decryption queries after receiving the challenge (except on the challenge ciphertext itself)."
    },
    {
      id: "cg-q41",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 6.pdf (Slide 19)",
      question: "Which modern cryptographic defense combines confidentiality with integrity protection to resist active chosen-ciphertext / tampering attacks?",
      options: [
        "Deterministic ECB mode",
        "Authenticated Encryption with Associated Data (AEAD)",
        "Verbose padding error messages",
        "Custom proprietary substitution ciphers"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 Slide 19 recommends AEAD (which combines confidentiality and integrity), randomized/nonce-based encryption, input validation without verbose decryption errors, and constant-time implementations."
    },
    {
      id: "cg-q42",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 7.pdf (Slides 7–10)",
      question: "Which Zero-Knowledge Proof property ensures that a cheating prover who lacks a valid witness can convince the verifier only with negligible probability?",
      options: ["Completeness", "Soundness", "Zero Knowledge", "Non-repudiation"],
      answerIndex: 1,
      explanation:
        "Soundness answers 'Can an attacker convince the verifier of a false claim?' (acceptance occurs only with negligible probability). Completeness guarantees honest provers pass; Zero Knowledge prevents witness leakage."
    },
    {
      id: "cg-q43",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 7.pdf (Slides 11–12)",
      question: "In the interactive discrete-log ZKP protocol (public $g, y = g^x$, commitment $t = g^r$, challenge $c$, response $s = r + cx \\bmod q$), what equation does the Verifier check?",
      options: [
        "$g^s = t + y \\cdot c$",
        "$g^s = t \\cdot y^c$",
        "$g^c = t \\cdot y^s$",
        "$y^s = t \\cdot g^c$"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 7 Slides 11–12 specify the verification check $g^s = t \\cdot y^c$, which holds for an honest prover because $g^{r+cx} = g^r \\cdot (g^x)^c = t \\cdot y^c$."
    },
    {
      id: "cg-q44",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 7.pdf (Slide 10)",
      question: "Which statement is TRUE regarding the Zero Knowledge property of a ZKP?",
      options: [
        "It automatically conceals network IP addresses, packet timing, and all public transaction metadata",
        "Formally, the verifier's view can be simulated without access to the secret witness, though public metadata like timing or network addresses is NOT automatically hidden",
        "It requires the prover to send the encrypted witness to the verifier",
        "It only applies to symmetric block ciphers"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 7 Slide 10 explains both the simulation-based intuition and the critical warning that zero knowledge does NOT automatically hide public metadata such as timing, network address, or transaction amount."
    },
    {
      id: "cg-q45",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 7.pdf (Slide 18)",
      question: "How do blockchain ZK-rollups use Zero-Knowledge Proofs?",
      options: [
        "They force the base layer to re-execute every single transaction in plaintext",
        "They bundle many transactions and submit one succinct validity proof so the base layer verifies the proof instead of re-executing every transaction",
        "They replace public keys with Caesar shifts",
        "They eliminate the need for sound circuits or verification"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 7 Slide 18 explains that ZK-rollups bundle many transactions into a succinct validity proof verified by the base layer rather than re-executing every transaction."
    },
    {
      id: "cg-q46",
      lectureId: "lec-labs",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lab 4.ipynb",
      question: "In Lab 4, what happens if you run `from pycipher import Hill`, and which library should you use instead for the Hill cipher?",
      options: [
        "It works directly; no other library is needed",
        "It raises `ImportError` because Hill is not in `pycipher`; use `sympy` (`encipher_hill`, `decipher_hill`) or `numpy` instead",
        "It raises `ModuleNotFoundError` unless you import `Crypto`",
        "It automatically switches to `hashlib`"
      ],
      answerIndex: 1,
      explanation:
        "Lab 4 Cell 8 explicitly warns that `pycipher` does not include the Hill cipher (`ImportError: cannot import name 'Hill'`) and directs students to use `sympy.crypto.crypto` or `numpy`."
    }
  ],

  written: [
    // ==================== EASY WRITTEN (5) ====================
    {
      id: "cg-wr1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 1.pdf",
      marks: 6,
      type: "short",
      question:
        "Define the following terms: Plaintext, Ciphertext, Key, Cryptography, Cryptanalysis, and Cryptology. Then state the four main characteristics of classical cryptography and distinguish between Substitution and Transposition ciphers.",
      modelAnswer:
        "• **Plaintext**: original readable message; **Ciphertext**: coded/scrambled output; **Key**: secret parameter controlling encryption/decryption.\n• **Cryptography**: study of encryption principles and methods; **Cryptanalysis**: study of deciphering ciphertext without knowing the key; **Cryptology**: field encompassing both cryptography and cryptanalysis.\n• **Four Characteristics of Classical Cryptography**: (1) uses simple mathematical operations, (2) operates on letters and symbols, (3) uses the same secret key for encryption and decryption (symmetric), (4) designed for manual or mechanical implementation.\n• **Substitution vs. Transposition**: Substitution replaces plaintext letters/units with different letters/symbols according to a fixed rule (`A -> D`, `B -> F`), whereas Transposition rearranges the positions of plaintext letters without changing the letters themselves (`ABCDEF -> CEFABD`).",
      rubric: [
        "Correctly defines all 6 core terms (2 marks)",
        "Lists all 4 characteristics of classical cryptography (2 marks)",
        "Clearly contrasts substitution vs. transposition with brief examples (2 marks)"
      ],
      commonTrap:
        "Confusing Cryptology with Cryptography, or forgetting to state that transposition keeps the original letters unchanged."
    },
    {
      id: "cg-wr2",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "CG - Lecture 2.pdf & CG - Lab 1.ipynb",
      marks: 6,
      type: "numerical",
      question:
        "Using the Caesar cipher ($A=0\\dots Z=25$), (a) encrypt `SECURITY` with key $K = 7$, showing each letter's numeric index and modulo-26 reduction; (b) decrypt your ciphertext back to verify; (c) explain why Caesar cipher is vulnerable to a brute-force attack.",
      modelAnswer:
        "(a) **Encryption** $C = (P + 7) \\bmod 26$:\n• `S`(18): $(18+7)=25 \\rightarrow Z$\n• `E`(4): $(4+7)=11 \\rightarrow L$\n• `C`(2): $(2+7)=9 \\rightarrow J$\n• `U`(20): $(20+7)=27 \\equiv 1 \\rightarrow B$\n• `R`(17): $(17+7)=24 \\rightarrow Y$\n• `I`(8): $(8+7)=15 \\rightarrow P$\n• `T`(19): $(19+7)=26 \\equiv 0 \\rightarrow A$\n• `Y`(24): $(24+7)=31 \\equiv 5 \\rightarrow F$\nCiphertext: **`ZLJBYPAF`**.\n(b) **Decryption** $P = (C - 7 + 26) \\bmod 26$: `Z`(25)$\\to$18(`S`), `L`(11)$\\to$4(`E`), `J`(9)$\\to$2(`C`), `B`(1)$\\to (1-7+26)=20$(`U`), `Y`(24)$\\to$17(`R`), `P`(15)$\\to$8(`I`), `A`(0)$\\to (0-7+26)=19$(`T`), `F`(5)$\\to (5-7+26)=24$(`Y`) $\\rightarrow$ **`SECURITY`**.\n(c) **Brute-force weakness**: The key space contains only 26 possible shifts ($0..25$), so an attacker can test all 26 shifts in seconds (even manually or in a 3-line Python loop) until readable English appears.",
      rubric: [
        "Correct 0-based indices and encryption to `ZLJBYPAF` including wrap-around on U, T, Y (3 marks)",
        "Correct decryption using $(C - K + 26) \\bmod 26$ back to `SECURITY` (2 marks)",
        "Explains tiny key space (26 shifts) enabling trivial exhaustive search (1 mark)"
      ],
      commonTrap:
        "Mapping `T(19)+7 = 26` to `Z` instead of wrapping to `0 (A)`."
    },
    {
      id: "cg-wr3",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 4.pdf (Slide 26)",
      marks: 6,
      type: "compare",
      question:
        "Compare Symmetric Cipher and Asymmetric Cipher across all five dimensions presented in Lecture 4 (Keys, Speed, Key Length, Primary Use, Security Services Provided), and give two algorithm examples of each.",
      modelAnswer:
        "1. **Keys**: Symmetric uses one secret key shared between two or more entities; Asymmetric uses two different keys (a public key and a private key).\n2. **Speed**: Symmetric algorithms are less complex and faster; Asymmetric algorithms are more complex and slower.\n3. **Key Length**: Symmetric has fixed-key length; Asymmetric has variable-key length.\n4. **Primary Use**: Symmetric is used for bulk encryption (encrypting files and communication paths); Asymmetric is used for key encryption and distributing keys.\n5. **Security Services Provided**: Symmetric provides confidentiality and integrity; Asymmetric provides confidentiality, integrity, authentication, and non-repudiation.\n6. **Examples**: Symmetric — DES, Blowfish, AES (block), RC4, A5 (stream); Asymmetric — RSA, Elliptic Curve (ECC), ElGamal, Diffie-Hellman.",
      rubric: [
        "All 5 comparison criteria accurately stated from Lec 4 Slide 26 (5 marks)",
        "At least two valid examples for symmetric and two for asymmetric (1 mark)"
      ],
      commonTrap:
        "Listing Blowfish or RC4 under asymmetric ciphers, or omitting non-repudiation and authentication from asymmetric security services."
    },
    {
      id: "cg-wr4",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lecture 4.pdf (Slides 12–20)",
      marks: 6,
      type: "compare",
      question:
        "Compare Block Ciphers and Stream Ciphers (mechanism, examples, software vs. hardware suitability, and key usage per Lecture 4), and name the three Modes of Operation of Block Ciphers covered in the course.",
      modelAnswer:
        "• **Mechanism**: Block ciphers encrypt fixed-size blocks (e.g., 64-bit blocks via multi-round Feistel networks), whereas stream ciphers generate a keystream via a Keystream Generator and XOR it bit-by-bit with the plaintext.\n• **Examples**: Block ciphers — DES, Blowfish, AES; Stream ciphers — RC4, A5.\n• **Software vs. Hardware (Lec 4 Slide 20)**: Block ciphers are easier to implement in software (less suitable for hardware); stream ciphers that process 1 bit at a time are not really suitable for software but are more suitable for hardware implementation.\n• **Key Usage (Lec 4 Slide 20)**: Lecture slide describes Block Cipher as 'Used key one time' and Stream Cipher as 'Used key more time'.\n• **Three Block Cipher Modes of Operation**: (1) Electronic Codebook Mode (ECB), (2) Cipher Block Chaining Mode (CBC), and (3) Propagating Cipher-Block Chaining Mode (PCBC).",
      rubric: [
        "Accurate mechanism and examples for both block and stream ciphers (2 marks)",
        "Software/hardware and lecture key-usage comparison points (2 marks)",
        "Correctly names all three modes: ECB, CBC, PCBC (2 marks)"
      ],
      commonTrap:
        "Forgetting PCBC (Propagating Cipher-Block Chaining) as the third mode listed on Lec 4 Slide 14."
    },
    {
      id: "cg-wr5",
      lectureId: "lec-labs",
      difficulty: "easy",
      origin: "predicted",
      source: "CG - Lab 4.ipynb",
      marks: 6,
      type: "coding",
      question:
        "From Lab 4: (a) Name four built-in Python cryptography modules and state each one's purpose. (b) Explain the difference between install name and import name using `pycryptodome` as an example, and explain why `from pycipher import Hill` fails. (c) Write the Windows commands to create, activate, and freeze a Python virtual environment.",
      modelAnswer:
        "(a) **Built-in modules** (no `pip install`): `hashlib` (hash functions like SHA-256, SHA-3, MD5), `hmac` (message authentication codes), `secrets` (cryptographically secure random numbers/tokens), `ssl` (secure TLS/SSL network connections).\n(b) **Install vs. import & Hill caveat**: Some packages have different PyPI install and Python import names — e.g., install with `pip install pycryptodome` but import via `from Crypto.Cipher import AES`. Running `from pycipher import Hill` raises `ImportError: cannot import name 'Hill'` because `pycipher` does not implement Hill; use `sympy` (`encipher_hill`, `decipher_hill`) or `numpy` instead.\n(c) **Virtual environment (Windows terminal, NOT inside a notebook cell)**:\n```bash\npython -m venv myenv\nmyenv\\Scripts\\activate\npip freeze > requirements.txt\n```",
      rubric: [
        "All 4 built-in libraries with accurate roles (2 marks)",
        "`pycryptodome` -> `Crypto` distinction + `pycipher` Hill `ImportError` / `sympy` alternative (2 marks)",
        "Correct venv create, Windows activate, and freeze commands (2 marks)"
      ],
      commonTrap:
        "Writing `import pycryptodome` instead of `Crypto`, or running `activate` inside a Jupyter cell instead of the terminal."
    },

    // ==================== MEDIUM WRITTEN (5) ====================
    {
      id: "cg-wr6",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "CG - Lecture 2.pdf & CG - Lab 1.ipynb",
      marks: 7,
      type: "numerical",
      question:
        "Using the Vigenère cipher with keyword `KEY`: (a) Encrypt the plaintext `SECURITY`, showing every index addition and modulo-26 reduction. (b) Decrypt the resulting ciphertext back to `SECURITY`, explicitly showing the $+26$ correction on every negative difference. (c) Briefly state two advantages of Vigenère over Caesar.",
      modelAnswer:
        "(a) **Encryption** (`SECURITY` + `KEYKEYKE`):\n• `S`(18)+`K`(10) = 28 $\\equiv$ 2 (`C`)\n• `E`(4)+`E`(4) = 8 (`I`)\n• `C`(2)+`Y`(24) = 26 $\\equiv$ 0 (`A`)\n• `U`(20)+`K`(10) = 30 $\\equiv$ 4 (`E`)\n• `R`(17)+`E`(4) = 21 (`V`)\n• `I`(8)+`Y`(24) = 32 $\\equiv$ 6 (`G`)\n• `T`(19)+`K`(10) = 29 $\\equiv$ 3 (`D`)\n• `Y`(24)+`E`(4) = 28 $\\equiv$ 2 (`C`)\nCiphertext: **`CIAEVGDC`**.\n(b) **Decryption** (`CIAEVGDC` $-$ `KEYKEYKE`, add 26 if $<0$):\n• `C`(2)$-$`K`(10) = $-8 + 26 = 18$ (`S`)\n• `I`(8)$-$`E`(4) = 4 (`E`)\n• `A`(0)$-$`Y`(24) = $-24 + 26 = 2$ (`C`)\n• `E`(4)$-$`K`(10) = $-6 + 26 = 20$ (`U`)\n• `V`(21)$-$`E`(4) = 17 (`R`)\n• `G`(6)$-$`Y`(24) = $-18 + 26 = 8$ (`I`)\n• `D`(3)$-$`K`(10) = $-7 + 26 = 19$ (`T`)\n• `C`(2)$-$`E`(4) = $-2 + 26 = 24$ (`Y`) $\\rightarrow$ **`SECURITY`**.\n(c) **Advantages over Caesar**: (1) Polyalphabetic — the same plaintext letter can map to different ciphertext letters, hiding simple single-letter frequency profiles; (2) Much larger key space ($26^m$ for keyword length $m$ vs. only 26 shifts in Caesar).",
      rubric: [
        "Correct encryption of all 8 letters to `CIAEVGDC` with mod-26 steps (3 marks)",
        "Correct decryption showing +26 adjustment on all 5 negative differences (3 marks)",
        "Two accurate advantages over Caesar (1 mark)"
      ],
      commonTrap:
        "Miscomputing `C(2)+Y(24) = 26 mod 26 = 0 (A)` or dropping the negative sign on `A(0) - Y(24) = -24 -> +26 = 2 (C)`."
    },
    {
      id: "cg-wr7",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "CG - Lecture 3.pdf & CG - Lab 2.ipynb",
      marks: 7,
      type: "numerical",
      question:
        "Using the Playfair cipher with keyword `SECURITY`: (a) Construct the $5 \\times 5$ key square (merging `I/J`). (b) Split `BALLOON AT NOON` into valid Playfair digraphs. (c) Encrypt all digraphs step by step, naming which of the three rules applies to each pair.",
      modelAnswer:
        "(a) **$5 \\times 5$ Key Square for `SECURITY`** (`I/J` merged):\nRow 0: `S  E  C  U  R`\nRow 1: `I  T  Y  A  B`\nRow 2: `D  F  G  H  K`\nRow 3: `L  M  N  O  P`\nRow 4: `Q  V  W  X  Z`\n(b) **Digraphs of `BALLOON AT NOON`**: strip spaces -> `BALLOONATNOON`. Pair left-to-right; insert `X` between `LL`: **`BA` `LX` `LO` `ON` `AT` `NO` `ON`** (note: neither `OO` falls inside a single pair, so no extra `X` is added).\n(c) **Encryption**:\n• `BA`: `B`(1,4) & `A`(1,3) -> Same Row (right, wrap) -> $(1,0)=I, (1,4)=B$ -> **`IB`**\n• `LX`: `L`(3,0) & `X`(4,3) -> Rectangle -> $(3,3)=O, (4,0)=Q$ -> **`OQ`**\n• `LO`: `L`(3,0) & `O`(3,3) -> Same Row (right) -> $(3,1)=M, (3,4)=P$ -> **`MP`**\n• `ON`: `O`(3,3) & `N`(3,2) -> Same Row (right) -> $(3,4)=P, (3,3)=O$ -> **`PO`**\n• `AT`: `A`(1,3) & `T`(1,1) -> Same Row (right) -> $(1,4)=B, (1,2)=Y$ -> **`BY`**\n• `NO`: `N`(3,2) & `O`(3,3) -> Same Row (right) -> $(3,3)=O, (3,4)=P$ -> **`OP`**\n• `ON`: `O`(3,3) & `N`(3,2) -> Same Row (right) -> **`PO`**\nFinal Ciphertext: **`IBOQMPPOBYOPPO`**.",
      rubric: [
        "Accurate 5×5 key square for `SECURITY` with `I/J` merged (2 marks)",
        "Correct digraph list `BA LX LO ON AT NO ON` without spurious `X` in `OO` (2 marks)",
        "Correct encryption of all 7 pairs to `IBOQMPPOBYOPPO` with rules identified (3 marks)"
      ],
      commonTrap:
        "Forgetting wrap-around on `B` at column 4 -> column 0 (`I`), or mistakenly splitting `ON` with an `X`."
    },
    {
      id: "cg-wr8",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 4.pdf (Slides 22, 24, 25)",
      marks: 7,
      type: "short",
      question:
        "(a) Explain step by step how Bill sends a confidential message to Paul using hybrid public-key cryptography (Lecture 4 Slide 22), specifying the exact key used at each step. (b) Explain how a Digital Signature is created and attached to a file (Slide 25), and how the receiver verifies it.",
      modelAnswer:
        "(a) **Hybrid Public-Key Confidentiality (Bill $\\rightarrow$ Paul)**:\n1. Bill generates a secret **symmetric key** and encrypts the bulk message with that symmetric key (for speed).\n2. Bill encrypts the **symmetric key** using **Paul's public key** and sends both encrypted pieces to Paul.\n3. Paul decrypts the symmetric key using **Paul's private key** (only Paul holds it).\n4. Paul decrypts the message using the recovered **symmetric key** and reads Bill's message.\n(b) **Digital Signature Creation & Verification**:\n• **Signing**: (1) Compute the **Hash Value** of the file; (2) Encrypt that hash value with the **sender's Private Key** to create the Digital Signature (Encrypted Hash Value); (3) Attach the Digital Signature to the file.\n• **Verification**: Receiver decrypts the attached signature with the **sender's Public Key** to obtain the original hash, independently hashes the received file, and compares both digests. A match proves authenticity, integrity, and non-repudiation.",
      rubric: [
        "All 4 steps of Bill -> Paul hybrid flow with exact keys (symmetric key, Paul's public, Paul's private, symmetric key) (4 marks)",
        "Signature creation (File -> Hash -> encrypt with sender's private key) and verification (decrypt with sender's public key & compare hashes) (3 marks)"
      ],
      commonTrap:
        "Encrypting the symmetric key with Bill's public key or encrypting the signature hash with the receiver's public key."
    },
    {
      id: "cg-wr9",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 4.pdf (Slides 13 & 18)",
      marks: 6,
      type: "short",
      question:
        "Describe the architecture of the **Blowfish** block cipher as shown in Lecture 4: state its block size, number of rounds, subkey array, final whitening step, and the exact formula of its 32-bit $F$ function (including how many S-boxes it uses).",
      modelAnswer:
        "• **Block Size & Rounds**: 64-bit plaintext block split into two 32-bit halves ($LE_0, RE_0$), processed through **16 Feistel rounds**.\n• **Subkeys**: Uses 18 32-bit subkeys $P_1, P_2, \\dots, P_{18}$. In each round $i = 1 \\dots 16$, $LE_{i-1}$ is XORed with $P_i$, passed into $F$, the output of $F$ is XORed with $RE_{i-1}$, and the halves are swapped.\n• **Final Swap & Whitening**: After Round 16, the swap is undone and output whitening is performed: $LE_{17} = LE_{16} \\oplus P_{18}$ and $RE_{17} = RE_{16} \\oplus P_{17}$, forming the 64-bit ciphertext.\n• **32-Bit $F$ Function**: Splits the 32-bit input into four 8-bit bytes $(a, b, c, d)$, passes each into one of **4 S-boxes** (each outputting 32 bits), and combines them as:\n$$F(x) = \\left(\\left((S_1[a] + S_2[b]) \\bmod 2^{32}\\right) \\oplus S_3[c]\\right) + S_4[d] \\bmod 2^{32}.$$",
      rubric: [
        "Correct block size (64-bit), halves (32-bit), 16 rounds, and $P_1..P_{18}$ with final $P_{17}, P_{18}$ whitening (3 marks)",
        "Correct 4 S-boxes (8-bit -> 32-bit) and exact Add-XOR-Add mod $2^{32}$ formula for $F$ (3 marks)"
      ],
      commonTrap:
        "Mixing up Blowfish's 4 S-boxes with DES's 8 S-boxes, or replacing modular addition ($+ \\bmod 2^{32}$) with plain XOR everywhere."
    },
    {
      id: "cg-wr10",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "CG - Lecture 6.pdf",
      marks: 7,
      type: "compare",
      question:
        "(a) Compare the four classical cryptographic attack models (COA, KPA, CPA, CCA) in terms of attacker access, control, and typical capabilities. (b) Distinguish between CCA1 and CCA2. (c) List four practical modern defenses against these attacks.",
      modelAnswer:
        "(a) **Four Attack Models** (in increasing attacker capability):\n1. **COA (Ciphertext-Only)**: Has ciphertext samples only; no plaintext choice; analyzes statistics/frequency/repetition.\n2. **KPA (Known-Plaintext)**: Has one or more plaintext–ciphertext pairs (e.g., predictable protocol headers like `'GET /'`); infers key or decrypts other traffic.\n3. **CPA (Chosen-Plaintext)**: Has an **encryption oracle**; actively chooses plaintexts (e.g., repeated blocks) and inspects resulting ciphertexts.\n4. **CCA (Chosen-Ciphertext)**: Has a **decryption oracle**; submits chosen/modified ciphertexts and observes decryptions or error side channels (e.g., padding-oracle attacks).\n(b) **CCA1 vs. CCA2**: CCA1 (non-adaptive) restricts decryption oracle queries to *before* receiving the challenge ciphertext; CCA2 (adaptive, stronger standard) also allows permitted decryption queries *after* receiving the challenge, except the challenge ciphertext itself cannot be submitted.\n(c) **Four Modern Defenses**: (1) Use well-studied, peer-reviewed standards (no custom ciphers); (2) Use randomized or nonce-based encryption (prevents deterministic CPA leakage); (3) Prefer Authenticated Encryption (**AEAD**) combining confidentiality and integrity; (4) Validate inputs, suppress verbose decryption error messages, and use constant-time implementations.",
      rubric: [
        "Accurate comparison of COA, KPA, CPA, CCA with oracle/control details (4 marks)",
        "Clear CCA1 vs. CCA2 distinction including the challenge-ciphertext restriction (1.5 marks)",
        "Four concrete modern defenses from Lec 6 Slide 19 (1.5 marks)"
      ],
      commonTrap:
        "Forgetting the crucial CCA2 restriction that the challenge ciphertext itself may NOT be queried to the decryption oracle."
    },

    // ==================== HARD WRITTEN (6) ====================
    {
      id: "cg-wr11",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "past",
      source: "CG - Lecture 3.pdf & CG - Lab 3.ipynb",
      marks: 6,
      type: "numerical",
      question:
        "Given the Hill cipher key matrix $K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$: (a) Prove that $K$ is a valid key mod 26 and compute $K^{-1} \\bmod 26$. (b) Encrypt `DATA` using $K$. (c) Decrypt your ciphertext using $K^{-1}$ to confirm you recover `DATA`.",
      modelAnswer:
        "(a) **Validity & Inverse**:\n$\\det(K) = (3)(5) - (3)(2) = 9$. Since $\\gcd(9, 26) = 1$, $K$ is valid.\nFind $9^{-1} \\bmod 26$: $9 \\times 3 = 27 \\equiv 1 \\pmod{26} \\Rightarrow 9^{-1} = 3$.\n$$K^{-1} = 3 \\begin{pmatrix} 5 & -3 \\\\ -2 & 3 \\end{pmatrix} \\bmod 26 = \\begin{pmatrix} 15 & -9 \\\\ -6 & 9 \\end{pmatrix} \\bmod 26 = \\begin{pmatrix} 15 & 17 \\\\ 20 & 9 \\end{pmatrix}.$$\n(b) **Encrypt `DATA`** (`DA` $= (3,0)$, `TA` $= (19,0)$):\n• `DA`: $c_1 = (3\\cdot 3 + 3\\cdot 0) \\bmod 26 = 9 (J)$, $c_2 = (2\\cdot 3 + 5\\cdot 0) \\bmod 26 = 6 (G) \\rightarrow$ `JG`.\n• `TA`: $c_1 = (3\\cdot 19 + 3\\cdot 0) \\bmod 26 = 57 \\bmod 26 = 5 (F)$, $c_2 = (2\\cdot 19 + 5\\cdot 0) \\bmod 26 = 38 \\bmod 26 = 12 (M) \\rightarrow$ `FM`.\nCiphertext: **`JGFM`**.\n(c) **Decrypt `JGFM`** (`JG` $= (9,6)$, `FM` $= (5,12)$):\n• `JG`: $p_1 = (15\\cdot 9 + 17\\cdot 6) \\bmod 26 = (135+102) = 237 \\bmod 26 = 3 (D)$ ($237 = 9\\cdot 26 + 3$); $p_2 = (20\\cdot 9 + 9\\cdot 6) \\bmod 26 = (180+54) = 234 \\bmod 26 = 0 (A)$ ($234 = 9\\cdot 26$).\n• `FM`: $p_1 = (15\\cdot 5 + 17\\cdot 12) \\bmod 26 = (75+204) = 279 \\bmod 26 = 19 (T)$ ($279 = 10\\cdot 26 + 19$); $p_2 = (20\\cdot 5 + 9\\cdot 12) \\bmod 26 = (100+108) = 208 \\bmod 26 = 0 (A)$ ($208 = 8\\cdot 26$).\nRecovered Plaintext: **`DATA`**.",
      rubric: [
        "Proves $\\gcd(9,26)=1$, finds $9^{-1}=3$, derives $K^{-1} = [[15,17],[20,9]]$ (2.5 marks)",
        "Encrypts `DATA` cleanly to `JGFM` (1.5 marks)",
        "Decrypts `JGFM` cleanly back to `DATA` with mod-26 steps (2 marks)"
      ],
      commonTrap:
        "Forgetting to add 26 to `-9` and `-6` when computing $K^{-1}$, or dividing by 9 as a real number."
    },
    {
      id: "cg-wr12",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slides 3–17)",
      marks: 6,
      type: "short",
      question:
        "Outline the five high-level steps of DES encryption (Data Path), write the exact Feistel recurrence for round $i$, explain what happens immediately before the Final Permutation ($IP^{-1}$), and list all 7 DES characteristics from Lecture 5 Slide 17.",
      modelAnswer:
        "• **Five DES Steps (Lec 5 Slide 3)**:\n  1. Generate sixteen 48-bit round subkeys $K_1 \\dots K_{16}$ from the secret key $K$ (key schedule).\n  2. Apply Initial Permutation ($IP$) to the 64-bit plaintext and split into 32-bit halves $L_0, R_0$.\n  3. Execute 16 Feistel rounds ($1 \\le i \\le 16$): $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus f(R_{i-1}, K_i)$.\n  4. Exchange (32-bit swap) the final halves to form the pre-output block $R_{16} L_{16}$ (equivalently, no swap after round 16).\n  5. Apply the Inverse Initial Permutation ($IP^{-1}$) to produce the 64-bit ciphertext.\n• **Seven DES Characteristics (Slide 17)**: Plaintext block size = **64 bits**; Effective key size = **56 bits** (from 64-bit input with 8 parity bits); Number of subkeys = **16**; Subkey size = **48 bits**; Number of S-boxes = **8**; S-box size = **$4 \\times 16$** (6-bit input -> 4-bit output); Number of rounds = **16**.",
      rubric: [
        "All 5 steps in correct sequence (2.5 marks)",
        "Exact round equations $L_i = R_{i-1}$, $R_i = L_{i-1} \\oplus f(R_{i-1}, K_i)$ and $R_{16}L_{16}$ pre-output swap note (1.5 marks)",
        "All 7 DES characteristics with exact numbers (2 marks)"
      ],
      commonTrap:
        "Forgetting the final swap $R_{16} L_{16}$ before $IP^{-1}$, or quoting 64 bits instead of 56 bits as DES's effective key size."
    },
    {
      id: "cg-wr13",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slides 8–12)",
      marks: 6,
      type: "numerical",
      question:
        "Trace the four internal stages of the DES cipher function $f(R_{i-1}, K_i)$ with exact bit widths at every stage. Then, given the Lecture 5 Slide 11 table for $S_1$ (Row 1: `0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8`; Row 2: `4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0`), compute the 4-bit binary outputs of $S_1$ for inputs `011011` and `110010`.",
      modelAnswer:
        "• **Four Stages of $f(R_{i-1}, K_i)$**:\n  1. **Expansion ($E$)**: Expands 32-bit $R_{i-1}$ to **48 bits** by duplicating boundary bits of each 4-bit nibble.\n  2. **Key Mixing**: XORs the 48-bit expanded output with the 48-bit round subkey $K_i$ ($E(R_{i-1}) \\oplus K_i$ -> **48 bits**).\n  3. **Substitution Boxes ($S_1 \\dots S_8$)**: Splits the 48 bits into eight 6-bit blocks; each enters its unique $4 \\times 16$ S-box (outer 2 bits = row, inner 4 bits = column) yielding 4 bits each -> **32 bits** total.\n  4. **P-Box Permutation ($P$)**: Permutes the 32-bit S-box output to diffuse bits across S-boxes in subsequent rounds -> **32-bit** output $f(R_{i-1}, K_i)$.\n• **S-Box $S_1$ Lookups**:\n  1. Input `011011`: outer bits $b_1 b_6 = \\texttt{01}_2 = 1$ (Row 1); inner 4 bits $b_2 b_3 b_4 b_5 = \\texttt{1101}_2 = 13$ (Col 13). $S_1[1][13] = 5 = \\texttt{0101}_2$.\n  2. Input `110010`: outer bits $b_1 b_6 = \\texttt{10}_2 = 2$ (Row 2); inner 4 bits $b_2 b_3 b_4 b_5 = \\texttt{1001}_2 = 9$ (Col 9). $S_1[2][9] = 12 = \\texttt{1100}_2$.",
      rubric: [
        "All 4 stages of $f$ with exact bit widths (32 -> 48 -> 48 -> 32 -> 32) (3 marks)",
        "Correct row/col extraction and binary output `0101` (5) for `011011` (1.5 marks)",
        "Correct row/col extraction and binary output `1100` (12) for `110010` (1.5 marks)"
      ],
      commonTrap:
        "Zero-vs-one indexing on columns (columns run `0..15`, so col 13 is the 14th entry in Row 1, which is 5!) or using the first two bits as the row."
    },
    {
      id: "cg-wr14",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 5.pdf (Slides 14–16)",
      marks: 6,
      type: "short",
      question:
        "Explain the DES Key Schedule in detail: (a) How PC-1 processes the 64-bit input key and what happens to the discarded 8 bits; (b) The exact left circular shift schedule across all 16 rounds and why $C_{16} = C_0, D_{16} = D_0$; (c) How PC-2 produces each round subkey $K_i$.",
      modelAnswer:
        "(a) **Permuted Choice 1 (PC-1)**: Takes the 64-bit key and strips 8 bits (every 8th bit: 8, 16, 24, 32, 40, 48, 56, 64 — unused by encryption and optionally used for parity/error detection). It permutes the remaining **56 bits** and splits them into two **28-bit** halves $C_0$ and $D_0$.\n(b) **Left Circular Shifts**: For each round $i = 1 \\dots 16$, $C_{i-1}$ and $D_{i-1}$ are independently rotated left by **1 bit** in rounds **1, 2, 9, and 16**, and by **2 bits** in all other 12 rounds (**3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15**). Total rotation = $4(1) + 12(2) = 28$ bits, which equals the exact register width (28 bits), so $C_{16} = C_0$ and $D_{16} = D_0$.\n(c) **Permuted Choice 2 (PC-2 / Compression Permutation)**: Takes the 56-bit concatenated pair $C_i D_i$, selects a subset of **48 bits**, and permutes their order to form the 48-bit round subkey $K_i$.",
      rubric: [
        "PC-1 reduction 64->56, role of discarded 8 parity bits, split into 28-bit $C_0, D_0$ (2 marks)",
        "Exact 1-bit shift rounds (1, 2, 9, 16), 2-bit remaining rounds, and sum = 28 explanation (2.5 marks)",
        "PC-2 compression permutation 56->48 producing $K_i$ (1.5 marks)"
      ],
      commonTrap:
        "Rotating all 56 bits together instead of rotating $C_i$ and $D_i$ separately, or forgetting round 9 in the 1-bit shift set."
    },
    {
      id: "cg-wr15",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 7.pdf",
      marks: 6,
      type: "short",
      question:
        "(a) Define the three essential properties of a Zero-Knowledge Proof (Completeness, Soundness, Zero Knowledge) and distinguish between a **statement** and a **witness**. (b) Write the 4 steps of the interactive discrete-log ZKP protocol and prove why the verification equation holds. (c) Contrast Interactive ZKPs with Non-Interactive ZKPs (NIZK) and give two real-world applications.",
      modelAnswer:
        "(a) **Statement vs. Witness & Three Properties**:\n• The **statement** $x$ is the public claim being verified (e.g., $y = g^x$); the **witness** $w$ is the prover's private secret proving it (e.g., $x$).\n• **Completeness**: An honest prover with a valid witness convinces the verifier with overwhelming probability.\n• **Soundness**: A cheating prover without a valid witness succeeds only with negligible probability (probabilistic because of random challenges).\n• **Zero Knowledge**: The verifier learns only that the statement is true and nothing about the witness (formally, the verifier's view is simulatable without $w$).\n(b) **Discrete-Log Interactive Protocol** (public $g, y = g^x$; secret $x$; random $r$):\n1. Commit: $t = g^r$. 2. Challenge: verifier sends random $c$. 3. Response: $s = (r + cx) \\bmod q$. 4. Verify: check $g^s = t \\cdot y^c$.\nProof of verification: $g^s = g^{r + cx} = g^r \\cdot (g^x)^c = t \\cdot y^c$.\n(c) **Interactive vs. NIZK & Applications**: Interactive requires multiple live messages with both parties online (ideal for challenge–response login / PAKE); NIZK sends one self-contained proof object (e.g., via Fiat–Shamir) verifiable later by anyone (ideal for blockchain **ZK-rollups** and selective-disclosure digital credentials in identity/finance/healthcare).",
      rubric: [
        "Statement vs. witness + accurate Completeness, Soundness, Zero Knowledge (2.5 marks)",
        "4 protocol steps + algebraic verification $g^{r+cx} = t \\cdot y^c$ (2 marks)",
        "Interactive vs. NIZK contrast + two grounded applications (1.5 marks)"
      ],
      commonTrap:
        "Swapping Completeness and Soundness, or omitting the random commitment $r$ in the discrete-log protocol."
    },
    {
      id: "cg-wr16",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CG - Lecture 3, 6, 7 & Lab 3",
      marks: 6,
      type: "short",
      question:
        "Analyze the security weaknesses and corresponding defenses across four scenarios from the course: (1) Why Hill cipher falls to KPA; (2) Why deterministic encryption (e.g., ECB) falls to CPA; (3) How a decryption service's detailed error messages enable a CCA padding-oracle attack; (4) What sensitive information a Zero-Knowledge Proof does NOT automatically conceal in deployed systems.",
      modelAnswer:
        "1. **Hill Cipher & KPA**: Hill encryption $\\mathbf{C} = K\\mathbf{P} \\bmod 26$ is completely linear. If an attacker obtains $m$ linearly independent plaintext–ciphertext block pairs (e.g., 2 pairs for a $2 \\times 2$ key), they form matrices $P, C$ and directly compute the secret key $K = C P^{-1} \\bmod 26$.\n2. **Deterministic Encryption & CPA**: Under deterministic encryption, identical plaintext blocks always produce identical ciphertext blocks. Under CPA, an attacker submits repeated or slightly altered plaintexts to an encryption oracle and distinguishes messages/patterns immediately. **Defense**: randomized or nonce-based encryption.\n3. **Verbose Decryption Errors & CCA Padding Oracle**: When a decryption service returns distinct errors for invalid padding vs. invalid MAC/format, an attacker can submit modified ciphertexts to the decryption oracle and infer plaintext bytes iteratively from response differences. **Defense**: AEAD (authenticate before decrypting), uniform error responses, and constant-time validation.\n4. **ZKP Metadata Leakage**: While ZKPs hide the secret witness, they do **not** automatically hide public/network metadata such as timing, network/IP addresses, or unshielded transaction amounts; production systems must combine ZKPs with TLS, secure key storage, revocation, audit logs, and rate limiting.",
      rubric: [
        "Explains Hill linearity -> KPA key recovery (1.5 marks)",
        "Explains deterministic CPA pattern leakage + randomized/nonce defense (1.5 marks)",
        "Explains padding-oracle CCA side channel + AEAD/uniform error defense (1.5 marks)",
        "Identifies ZKP metadata limitations (timing, IP, amounts) + supporting controls (1.5 marks)"
      ],
      commonTrap:
        "Saying Hill is weak because of a small key space (that's Caesar — Hill's fatal flaw is linearity under KPA!)."
    }
  ],

  flashcards: [
    {
      id: "cg-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Distinguish Cryptography, Cryptanalysis, and Cryptology.",
      back: "Cryptography = study of encryption principles/methods; Cryptanalysis (code breaking) = deciphering ciphertext without knowing the key; Cryptology = field covering BOTH cryptography and cryptanalysis.",
      hint: "Lec 1 Slide 17"
    },
    {
      id: "cg-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "What are the 4 characteristics of classical cryptography?",
      back: "1) Uses simple mathematical operations; 2) Operates on letters and symbols; 3) Same secret key for encryption & decryption; 4) Designed for manual or mechanical implementation.",
      hint: "Lec 1 Slide 20"
    },
    {
      id: "cg-f3",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Difference between Substitution and Transposition ciphers?",
      back: "Substitution replaces plaintext letters/units with other letters/symbols (A -> D); Transposition rearranges letter positions without changing the letters themselves (ABCDEF -> CEFABD).",
      hint: "Lec 1 Slide 22"
    },
    {
      id: "cg-f4",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Caesar Cipher Encryption & Decryption formulas ($A=0\\dots Z=25$)?",
      back: "Encrypt: $C = (P + K) \\bmod 26$. Decrypt: $P = (C - K + 26) \\bmod 26$. Key space = 26 possible shifts (trivial brute-force).",
      hint: "Lec 2 Slides 17 & 27"
    },
    {
      id: "cg-f5",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Fast 0-based alphabet landmarks (every 5 letters)?",
      back: "$A=0, F=5, K=10, P=15, U=20, Z=25$ (also $H=7, E=4, L=11, O=14, T=19$).",
      hint: "A-F-K-P-U-Z"
    },
    {
      id: "cg-f6",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "How does Vigenère handle negative values during hand decryption?",
      back: "Compute $C_i - K_i$; whenever the result is negative, add 26 to bring it back into $[0, 25]$ (i.e., $P_i = (C_i - K_i + 26) \\bmod 26$).",
      hint: "Lec 2 Slides 60–62"
    },
    {
      id: "cg-f7",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Why is Vigenère stronger than Caesar against frequency analysis?",
      back: "Vigenère is polyalphabetic: the shift changes with the keyword, so the SAME plaintext letter can encrypt to DIFFERENT ciphertext letters.",
      hint: "Lab 1 Section 16"
    },
    {
      id: "cg-f8",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "How is a Playfair $5 \\times 5$ key square constructed?",
      back: "Combine `I` and `J` into one cell (25 letters). Write the keyword without duplicate letters, then fill the remaining unused letters of A–Z row by row.",
      hint: "Lec 3 Slides 4–7"
    },
    {
      id: "cg-f9",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "What are the 3 Playfair encryption rules vs. decryption rules?",
      back: "Same Row: Right (Enc) / Left (Dec), wrap mod 5. Same Column: Down (Enc) / Up (Dec), wrap mod 5. Rectangle: Swap columns, keep own row — IDENTICAL for both Enc and Dec!",
      hint: "Lec 3 Slides 9 & 22"
    },
    {
      id: "cg-f10",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "What are the two Playfair digraph filler rules (and the `MEET` trap)?",
      back: "1) Insert `X` (or `Z`) between two identical letters in the SAME pair (`HELLO -> HE LX LO`). 2) Pad a lone trailing letter with `X` (`CAT -> CA TX`). Trap: `MEET -> ME ET` needs NO `X` because the `E`s are in different pairs!",
      hint: "Lec 3 Slide 8 & Lab 2"
    },
    {
      id: "cg-f11",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "Why can a Playfair ciphertext pair NEVER contain double letters like `EE`?",
      back: "Input pairs always have two distinct letters in two distinct cells, and all three grid rules are bijections that map distinct cells to distinct cells.",
      hint: "Lab 2 Section 1.8"
    },
    {
      id: "cg-f12",
      lectureId: "lec-3",
      difficulty: "hard",
      front: "When is a Hill cipher key matrix $K$ valid (invertible) modulo 26?",
      back: "Iff $\\gcd(\\det(K) \\bmod 26, 26) = 1$ — meaning $\\det(K) \\bmod 26$ must be **odd** and **not divisible by 13**.",
      hint: "26 = 2 × 13 (Lab 3)"
    },
    {
      id: "cg-f13",
      lectureId: "lec-3",
      difficulty: "hard",
      front: "Write the $2 \\times 2$ Hill inverse matrix formula $K^{-1} \\bmod 26$.",
      back: "For $K = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$: $K^{-1} = \\det^{-1} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\bmod 26$, where $(\\det \\cdot \\det^{-1}) \\equiv 1 \\pmod{26}$ (add 26 to negatives).",
      hint: "Lec 3 Slides 58–66"
    },
    {
      id: "cg-f14",
      lectureId: "lec-3",
      difficulty: "hard",
      front: "What is the key strength (Lab 3) AND fatal weakness of the Hill cipher?",
      back: "Strength: **Diffusion** — changing 1 plaintext letter alters every ciphertext letter in the block (`HE -> HI` vs `HF -> KN`). Weakness: **Linearity** — broken easily by Known-Plaintext Attack (KPA).",
      hint: "Lab 3 Sections 2.6–2.7"
    },
    {
      id: "cg-f15",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "What are the 4 goals of modern encryption (Lec 4 Slide 5)?",
      back: "Privacy (Confidentiality), Data Integrity, Authentication, and Digital Signatures.",
      hint: "Lec 4 Slide 5"
    },
    {
      id: "cg-f16",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "List the symmetric block ciphers, symmetric stream ciphers, and asymmetric ciphers named in Lecture 4.",
      back: "Block: DES, Blowfish, AES. Stream: RC4, A5. Asymmetric: RSA, Elliptic Curve (ECC), ElGamal, Diffie-Hellman.",
      hint: "Lec 4 Slides 12, 15, 23"
    },
    {
      id: "cg-f17",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "What are the 3 Modes of Operation of Block Ciphers listed in Lecture 4?",
      back: "1) Electronic Codebook Mode (ECB), 2) Cipher Block Chaining Mode (CBC), 3) Propagating Cipher-Block Chaining (PCBC).",
      hint: "Lec 4 Slide 14 & Sec 5 Q3–Q4"
    },
    {
      id: "cg-f18",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Lecture 4 Slide 20 exam trap: Block vs. Stream on software, hardware, and key usage?",
      back: "Block: easier in software, not suitable for hardware, 'Used key one time' (Sec 5 Q15 answer = Block!). Stream: not really suitable for software (1-bit at a time), more suitable for hardware, 'Used key more time'.",
      hint: "Sec 5 Q13–Q15"
    },
    {
      id: "cg-f19",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Blowfish key parameters and $F$-function formula?",
      back: "64-bit block, **16 rounds**, 18 32-bit subkeys ($P_1..P_{18}$), **4 S-boxes** (8 bits -> 32 bits). $F(a,b,c,d) = ((S_1[a] + S_2[b] \\bmod 2^{32}) \\oplus S_3[c]) + S_4[d] \\bmod 2^{32}$.",
      hint: "Lec 4 Slide 18 & Sec 5 Q10–Q11"
    },
    {
      id: "cg-f20",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "In Bill & Paul's hybrid public-key diagram (Lec 4 Slide 22), which key encrypts the message and which encrypts the symmetric key?",
      back: "Message is encrypted with the **symmetric key**; the symmetric key is encrypted with **Paul's public key** (decrypted by **Paul's private key**).",
      hint: "Sec 5 Q18"
    },
    {
      id: "cg-f21",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "What are the 2 approaches to Message Authentication, and how is a Digital Signature created?",
      back: "Message Authentication: (1) Message Encryption, (2) Hash function. Digital Signature: Hash the file, then encrypt the hash value with the **sender's Private Key**.",
      hint: "Lec 4 Slides 24–25 & Sec 5 Q19–Q20"
    },
    {
      id: "cg-f22",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "Symmetric vs. Asymmetric: Key length, Speed, Use, and Security Services?",
      back: "Symmetric: fixed key length, faster, bulk encryption, confidentiality + integrity. Asymmetric: variable key length, slower, key encryption/distribution, confidentiality + integrity + authentication + non-repudiation.",
      hint: "Lec 4 Slide 26"
    },
    {
      id: "cg-f23",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "State all 7 DES Characteristics (Lec 5 Slide 17).",
      back: "Block size = 64 bits; Effective key = 56 bits; Rounds = 16; Subkeys = 16; Subkey size = 48 bits; S-boxes = 8; Each S-box = $4 \\times 16$ (6-bit -> 4-bit).",
      hint: "64 / 56 / 16 / 48 / 8 / 4×16 / 16"
    },
    {
      id: "cg-f24",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Write the DES Feistel round equations and the pre-output block entering $IP^{-1}$.",
      back: "$L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus f(R_{i-1}, K_i)$ for $i = 1..16$. After Round 16, swap halves so **$R_{16} L_{16}$** enters $IP^{-1}$.",
      hint: "Lec 5 Slides 3, 6 & 13"
    },
    {
      id: "cg-f25",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "Trace bit widths through DES Cipher Function $f(R_{i-1}, K_i)$.",
      back: "$R_{i-1}$ (32) $\\xrightarrow{E}$ 48 $\\xrightarrow{\\oplus K_i}$ 48 $\\xrightarrow{8\\text{ S-boxes}}$ 32 $\\xrightarrow{P\\text{-box}}$ 32.",
      hint: "E-X-S-P: 32 -> 48 -> 48 -> 32 -> 32"
    },
    {
      id: "cg-f26",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "How does a DES S-box map a 6-bit input $b_1 b_2 b_3 b_4 b_5 b_6$ to a 4-bit output?",
      back: "Outer bits $(b_1 b_6)_2$ select the **Row** (0–3); middle 4 bits $(b_2 b_3 b_4 b_5)_2$ select the **Column** (0–15); the table entry (0–15) converts to 4 binary bits.",
      hint: "Outer = Row, Inner = Col"
    },
    {
      id: "cg-f27",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "DES Key Schedule: PC-1, 1-bit shift rounds, total shifts, and PC-2?",
      back: "PC-1: 64 -> 56 bits (drops 8 parity bits) into 28-bit $C_0, D_0$. Shift left by **1 bit** in rounds **1, 2, 9, 16** and **2 bits** in all other 12 rounds (total = 28 -> $C_{16}=C_0, D_{16}=D_0$). PC-2 (compression permutation): 56 -> 48-bit $K_i$.",
      hint: "Lec 5 Slides 15–16"
    },
    {
      id: "cg-f28",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Rank the 4 cryptographic attack models by attacker access (COA, KPA, CPA, CCA).",
      back: "COA (ciphertext only) < KPA (plaintext–ciphertext pairs) < CPA (encryption oracle — chooses plaintext) < CCA (decryption oracle — chooses ciphertext).",
      hint: "Lec 6 Slides 7, 17–18"
    },
    {
      id: "cg-f29",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "Difference between CCA1 and CCA2?",
      back: "CCA1 (non-adaptive): decryption queries allowed only BEFORE challenge ciphertext. CCA2 (adaptive, stronger): permitted decryption queries also allowed AFTER challenge (excluding the challenge ciphertext itself).",
      hint: "Lec 6 Slide 16"
    },
    {
      id: "cg-f30",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "What is a padding-oracle attack, and what modern defense stops it?",
      back: "A CCA side channel where modified ciphertexts elicit distinct decryption error messages (padding/format checks) that leak plaintext. Stopped by **AEAD** (confidentiality + integrity), uniform error handling, and constant-time checks.",
      hint: "Lec 6 Slides 15 & 19"
    },
    {
      id: "cg-f31",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "Define the 3 essential properties of a Zero-Knowledge Proof.",
      back: "1) **Completeness**: honest prover with valid witness is accepted with overwhelming probability. 2) **Soundness**: cheating prover without witness accepted only with negligible probability. 3) **Zero Knowledge**: verifier learns nothing beyond validity (view is simulatable without witness).",
      hint: "C-S-Z (Lec 7 Slides 7–10)"
    },
    {
      id: "cg-f32",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "Write the 4 steps of the Discrete-Log Interactive ZKP (Schnorr Protocol).",
      back: "Public: $g, y = g^x$; Secret: $x$. 1) Commit: $t = g^r$ (random $r$). 2) Challenge: verifier sends random $c$. 3) Response: $s = (r + cx) \\bmod q$. 4) Verify: $g^s = t \\cdot y^c$.",
      hint: "Lec 7 Slides 11–12"
    },
    {
      id: "cg-f33",
      lectureId: "lec-7",
      difficulty: "medium",
      front: "Interactive ZKP vs. Non-Interactive ZKP (NIZK) + key ZKP metadata caveat?",
      back: "Interactive = multiple live messages with both parties online (e.g., PAKE). NIZK = single proof object (e.g., Fiat–Shamir) verifiable later by anyone (e.g., ZK-rollups). Caveat: ZKPs do NOT automatically hide metadata (timing, IP address, unshielded amounts).",
      hint: "Lec 7 Slides 10, 13–18"
    },
    {
      id: "cg-f34",
      lectureId: "lec-labs",
      difficulty: "easy",
      front: "Name the 4 built-in Python crypto modules, the `pycryptodome` import name, and where Hill cipher lives.",
      back: "Built-in: `hashlib`, `hmac`, `secrets`, `ssl`. `pycryptodome` imports as `Crypto`. Hill is NOT in `pycipher` (`ImportError`) — use `sympy` (`encipher_hill`/`decipher_hill`) or `numpy`.",
      hint: "Lab 4"
    }
  ],

  mockExam: {
    title: "Cryptography — Full Mock Final Exam",
    durationMinutes: 120,
    totalMarks: 60,
    instructions:
      "Answer all sections (16 MCQs = 16 marks; 7 Written Questions = 44 marks; Total = 60 marks). Show A=0..Z=25 mappings, modular arithmetic reductions, 5x5 matrices, determinant/inverse checks, and intermediate cipher/protocol states clearly.",
    sections: [
      {
        name: "Section A: Foundations, Classical Ciphers & Modern Taxonomy (Easy)",
        difficulty: "easy",
        marks: 18,
        mcqIds: ["cg-q1", "cg-q3", "cg-q5", "cg-q12", "cg-q21", "cg-q25"],
        writtenIds: ["cg-wr2", "cg-wr3"]
      },
      {
        name: "Section B: Polyalphabetic/Digraph Ciphers, Hybrid Crypto & Attack Models (Medium)",
        difficulty: "medium",
        marks: 20,
        mcqIds: ["cg-q8", "cg-q10", "cg-q15", "cg-q18", "cg-q24", "cg-q29"],
        writtenIds: ["cg-wr7", "cg-wr10"]
      },
      {
        name: "Section C: Hill Matrix Math, DES Internals & Zero-Knowledge Proofs (Hard)",
        difficulty: "hard",
        marks: 22,
        mcqIds: ["cg-q32", "cg-q36", "cg-q37", "cg-q43"],
        writtenIds: ["cg-wr11", "cg-wr13", "cg-wr15"]
      }
    ]
  }
};
