window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["modern-regression"] = {
  id: "modern-regression",
  code: "MR",
  name: "Modern Regression",
  examDate: "2026-12-31",
  accent: "#7C3AED",
  examFormat: "MCQ + Written + Proofs & Derivations",
  hasProofs: true,
  overview: "Complete exam module for Dr. Maha Hamed's Modern Regression course. Bridges probability foundations and distributions (Normal, t, F) into Simple Linear Regression (LSE calculus derivations, R², SE, t-tests, residuals), Interval Estimation & ANOVA (CIs, SST = SSR + SSE, F-tests), Multiple Linear Regression in matrix form (normal equations, (XᵀX)⁻¹XᵀY, diagonal coefficient SEs), Joint Partial F-tests, and R implementation.",
  sources: [
    "MR - Lecture 1.pdf",
    "MR - Lecture 2.pdf",
    "MR - Lecture 3.pdf",
    "Chapter 4 modern regression.pdf",
    "MR - Lecture 5.pdf",
    "MR - Lecture 6.pdf",
    "MR - Lecture 7.pdf",
    "MR - Revision.pdf",
    "MR - Section 1.pdf",
    "MR - Section 2.pdf",
    "MR - Section 3.pdf",
    "MR - Section 4.pdf",
    "MR - Assignment 1 Solution.pdf",
    "MR - Assignment 2 Solution.pdf",
    "MR - Assignment 3 Solution.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Probability, Random Variables, Distributions & R Foundations",
      source: "MR - Lecture 1.pdf",
      weight: "Medium",
      summary: "Sample spaces, variable classifications (independent/dependent, discrete/continuous), probability rules, PMF/PDF conditions, expectation & variance laws, key discrete (Binomial, Poisson, Geometric) and continuous (Uniform, Exponential, Normal, Student's t, F) distributions, and introductory R programming."
    },
    {
      id: "lec-2",
      number: 2,
      title: "Simple Linear Regression & Least Squares Estimation (LSE)",
      source: "MR - Lecture 2.pdf",
      weight: "Core",
      summary: "Simple linear regression model y = β₀ + β₁x + ε, model assumptions (linearity, independence, homoscedasticity), conditional mean/variance proofs, calculus derivation of normal equations and LSE formulas, cybersecurity & robotics applications, and lm() in R."
    },
    {
      id: "lec-3",
      number: 3,
      title: "Model Evaluation: R², Standard Error, t-Tests & Residuals",
      source: "MR - Lecture 3.pdf",
      weight: "Core",
      summary: "Four pillars of SLR evaluation: Coefficient of Determination (R² = SSR/SST), Residual Standard Error (SE) & coefficient standard errors SE(β̂₁), SE(β̂₀), individual t-tests (df = n - 2), residual diagnostics (nonlinearity, heteroscedasticity), and model comparison in R."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Interval Estimation, Hypothesis Testing & ANOVA",
      source: "Chapter 4 modern regression.pdf",
      weight: "Core",
      summary: "Confidence intervals for regression coefficients β̂ₖ ± t_{(n-p),α/2} SE(β̂ₖ), zero-inclusion rule, CI vs t-test comparison, ANOVA sum-of-squares decomposition (SST = SSR + SSE), overall F-test (MSR/MSE), and R implementations (confint, anova, aov, paired t.test)."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Multiple Linear Regression (MLR) & Matrix Formulation",
      source: "MR - Lecture 5.pdf",
      weight: "Core",
      summary: "Extending SLR to multiple predictors Y = Xβ + ε, partial (ceteris paribus) coefficient interpretation, deriving normal equations (XᵀX)β̂ = XᵀY and matrix OLS estimator β̂ = (XᵀX)⁻¹XᵀY, handling singular XᵀX, hand 3×3 matrix solutions, and R matrix commands."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Estimation & Individual Hypothesis Testing in Multiple Regression",
      source: "MR - Lecture 6.pdf",
      weight: "High",
      summary: "Residual variance σ̂² = Σeᵢ² / (n - p - 1) with df = n - p - 1, matrix-based coefficient standard errors SE(β̂ⱼ) = √(σ̂² [(XᵀX)⁻¹]ⱼⱼ), individual t-tests in MLR, impact of small sample size on t-critical & power, and full manual R matrix scripts."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Joint Hypothesis Testing (Partial & Overall F-Test) & Prediction",
      source: "MR - Lecture 7.pdf",
      weight: "High",
      summary: "Testing groups of predictors simultaneously using the Partial (Nested) F-test F = [(RSS_R - RSS_F)/q] / [RSS_F/(n - p - 1)], overall MLR F-test (df₁ = k, df₂ = n - k - 1), making point predictions Ŷ_new for new predictor values, and R F-test workflows."
    },
    {
      id: "rev",
      number: 8,
      title: "Revision, Sections 1–4 & Assignments 1–3 Synthesis",
      source: "MR - Revision.pdf",
      weight: "Core",
      summary: "Master formula sheet, complete worked cybersecurity regression pipeline (LSE → R² → SE → SE(β̂) → t-test → 95% CI → ANOVA), Section 1–4 numericals & matrix problems, and high-frequency R coding and model-comparison exam questions."
    }
  ],
  roadmap: [
    // ==================== EASY (mr-r1 to mr-r7) ====================
    {
      id: "mr-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Variables, Sample Space & Fundamental Probability Rules",
      frequency: "Lec 1 & Assignment 1",
      keyPoints: [
        "By role: Independent variable ($X$, predictor/regressor/input) vs Dependent variable ($Y$, response/output to predict).",
        "By data type: Discrete (countable values, e.g., detected objects $0,1,2,\\dots$) vs Continuous (any value in an interval, e.g., probability score $0.87$ or robot movement time $2.35$ s).",
        "Probability axioms: $0 \\le P(E) \\le 1$, $P(\\text{impossible}) = 0$, $P(\\text{certain}) = 1$, $\\sum P = 1$, and $P(E) = \\frac{n(E)}{n(S)}$.",
        "Addition rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; Complement rule: $P(A^c) = 1 - P(A)$.",
        "Conditional probability: $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}$. Independence: $P(A \\cap B) = P(A)P(B)$ (equivalently $P(B \\mid A) = P(B)$). Mutually exclusive: $P(A \\cap B) = 0$."
      ],
      examTrap: "Do NOT confuse independent events ($P(A \\cap B) = P(A)P(B)$) with mutually exclusive events ($P(A \\cap B) = 0$). Two events with positive probabilities cannot be both mutually exclusive and independent!",
      memoryHook: "Mutually Exclusive = empty intersection ($0$); Independent = product intersection ($P(A)\\cdot P(B)$)."
    },
    {
      id: "mr-r2",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "comparison",
      title: "Key Discrete & Continuous Probability Distributions",
      frequency: "Lec 1 (Foundational for t & F Tests)",
      keyPoints: [
        "Discrete PMF satisfies $f(x) \\ge 0$, $\\sum f(x) = 1$, and $f(x) = P(X=x)$.",
        "Continuous PDF satisfies $f(x) \\ge 0$, $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$, $P(X=a) = 0$, and $P(a < X < b) = \\int_a^b f(x)\\,dx$.",
        "Student's $t$-distribution is symmetric around $0$, has heavier tails and lower peak than $N(0,1)$, has mean $0$ for $\\nu > 1$, and approaches $N(0,1)$ as $\\nu \\to \\infty$.",
        "$F$-distribution is the ratio of two independent chi-square variables divided by their degrees of freedom: $F = \\frac{U/r_1}{V/r_2} \\sim F(r_1, r_2)$."
      ],
      comparisonTable: {
        headers: ["Distribution", "Type", "PMF / PDF", "Mean $E[X]$", "Variance $\\text{Var}(X)$"],
        rows: [
          ["Binomial$(n,p)$", "Discrete", "$\\binom{n}{x}p^x(1-p)^{n-x}$", "$np$", "$np(1-p)$"],
          ["Poisson$(\\lambda)$", "Discrete", "$\\frac{e^{-\\lambda}\\lambda^x}{x!}$", "$\\lambda$", "$\\lambda$"],
          ["Geometric$(p)$", "Discrete", "$(1-p)^{x-1}p,\\; x=1,2,\\dots$", "$\\frac{1}{p}$", "$\\frac{1-p}{p^2}$"],
          ["Uniform$(a,b)$", "Continuous", "$\\frac{1}{b-a},\\; a \\le x \\le b$", "$\\frac{a+b}{2}$", "$\\frac{(b-a)^2}{12}$"],
          ["Exponential$(\\lambda)$", "Continuous", "$\\lambda e^{-\\lambda x},\\; x > 0$", "$\\frac{1}{\\lambda}$", "$\\frac{1}{\\lambda^2}$"],
          ["Normal$(\\mu,\\sigma^2)$", "Continuous", "$\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{1}{2}(\\frac{x-\\mu}{\\sigma})^2}$", "$\\mu$", "$\\sigma^2$"],
          ["$F(r_1, r_2)$", "Continuous", "Ratio $\\frac{U/r_1}{V/r_2}$, $x>0$", "$\\frac{r_2}{r_2-2}\\;(r_2>2)$", "$\\frac{2r_2^2(r_1+r_2-2)}{r_1(r_2-2)^2(r_2-4)}\\;(r_2>4)$"]
        ]
      },
      examTrap: "For a continuous random variable, $P(X = a) = 0$ always, so $P(a \\le X \\le b) = P(a < X < b)$. For the $t$-distribution, the mean is $0$ ONLY when $\\nu > 1$ (undefined for $\\nu = 1$).",
      memoryHook: "Poisson has Mean = Variance = $\\lambda$; Exponential has Mean = $1/\\lambda$ and SD = $1/\\lambda$."
    },
    {
      id: "mr-r3",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "theory",
      title: "Simple Linear Regression Model, Assumptions & Interpretation",
      frequency: "Lec 2, Sec 1–2 & Assignment 1 (Very High)",
      keyPoints: [
        "Model equation: $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, where $y$ is response, $x$ is predictor/regressor, $\\beta_0$ is intercept, $\\beta_1$ is slope, and $\\varepsilon$ is random error ($E[\\varepsilon]=0$, $\\text{Var}(\\varepsilon)=\\sigma^2$).",
        "Intercept ($\\beta_0$): expected value of $Y$ when $X = 0$ (meaningful only if $x=0$ lies within the practical range of $X$).",
        "Slope ($\\beta_1$): average change in $Y$ for a 1-unit increase in $X$.",
        "Three core assumptions (Assignment 1): (1) Linearity: $E(Y \\mid X) = \\beta_0 + \\beta_1 x$; (2) Independence of errors: $\\varepsilon_i$ are independent/uncorrelated; (3) Homoscedasticity: $\\text{Var}(Y \\mid X) = \\sigma^2$ is constant across all $X$.",
        "ML connection: Neural networks generalize linear regression to multiple dimensions using weights (slopes) and biases (intercepts)."
      ],
      examTrap: "Do not forget the random error term $\\varepsilon$ when writing the population regression model $y = \\beta_0 + \\beta_1 x + \\varepsilon$; the fitted prediction equation $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$ omits $\\varepsilon$.",
      memoryHook: "L-I-H assumptions: Linearity, Independence of errors, Homoscedasticity."
    },
    {
      id: "mr-r4",
      difficulty: "easy",
      lectureId: "lec-3",
      type: "theory",
      title: "Coefficient of Determination ($R^2$) & Sums of Squares",
      frequency: "Lec 3, Ch 4, Sec 1–2, Assg 2–3 & Revision",
      keyPoints: [
        "Total Sum of Squares (total variation around mean): $SST = \\sum_{i=1}^n (y_i - \\bar{y})^2$.",
        "Regression Sum of Squares (explained variation): $SSR = \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2$.",
        "Error/Residual Sum of Squares (unexplained variation): $SSE = RSS = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2$.",
        "Fundamental decomposition: $SST = SSR + SSE$.",
        "Coefficient of Determination: $R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$, always in $[0, 1]$ for OLS with intercept. $R^2 = 1$ means perfect fit; $R^2 = 0$ means $X$ explains none of the variation in $Y$."
      ],
      examTrap: "If a problem gives $SST = 200$ and $SSE = 50$ (Assignment 3 Q11), do NOT compute $50/200 = 0.25$! Compute $SSR = 200 - 50 = 150$, so $R^2 = 150/200 = 1 - 50/200 = 0.75$.",
      memoryHook: "$R^2$ = Explained / Total = $SSR/SST = 1 - SSE/SST$."
    },
    {
      id: "mr-r5",
      difficulty: "easy",
      lectureId: "lec-3",
      type: "comparison",
      title: "Residual Standard Error ($SE$) vs $R^2$ & Model Comparison",
      frequency: "Lec 3, Assg 2 & Revision Q3 (High)",
      keyPoints: [
        "Residual Standard Error in SLR: $SE = \\sqrt{\\frac{\\sum (y_i - \\hat{y}_i)^2}{n - 2}} = \\sqrt{\\frac{SSE}{n - 2}}$, using $n-2$ degrees of freedom because two parameters ($\\hat{\\beta}_0, \\hat{\\beta}_1$) are estimated.",
        "Interpretation: $SE$ measures the average distance (in the original units of $Y$) between observed values $y_i$ and predicted values $\\hat{y}_i$. Smaller $SE$ = higher prediction accuracy.",
        "Exam Model Comparison Rule (Revision Q3 / Assignment 2): If Model 1 (`y ~ x1`) has $R^2 = 0.75, SE = 2.9$ and Model 2 (`y ~ x1 + x2`) has $R^2 = 0.80, SE = 3.5$, Model 1 is better because it has a lower $SE$ (predictions are closer to actual values; adding $x_2$ inflated $R^2$ without improving residual accuracy)."
      ],
      comparisonTable: {
        headers: ["Metric", "Formula (SLR)", "Scale / Range", "What Indicates a Better Model?", "R Extraction"],
        rows: [
          ["$R^2$", "$\\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$", "Unitless, $[0, 1]$", "Higher $R^2$ (closer to $1$)", "`summary(model)$r.squared`"],
          ["Standard Error ($SE$)", "$\\sqrt{\\frac{\\sum(y_i - \\hat{y}_i)^2}{n - 2}}$", "Units of $Y$, $\\ge 0$", "Lower $SE$ (closer to $0$)", "`summary(model)$sigma`"]
        ]
      },
      examTrap: "Adding any extra predictor to a regression can never decrease raw $R^2$, even if it worsens $SE$ by consuming degrees of freedom. Always check $SE$ (and `anova(model1, model2)`) alongside $R^2$!",
      memoryHook: "$R^2 \\uparrow$ (high) and $SE \\downarrow$ (low) = strong, accurate model."
    },
    {
      id: "mr-r6",
      difficulty: "easy",
      lectureId: "lec-3",
      type: "theory",
      title: "Residual Analysis & Diagnostic Plots",
      frequency: "Lec 3 & Section 3",
      keyPoints: [
        "A residual is the difference between observed and predicted values: $e_i = y_i - \\hat{y}_i$.",
        "Good model behavior: residuals are randomly scattered around zero with no visible pattern and roughly constant vertical spread.",
        "Curved / systematic pattern in residuals vs fitted plot indicates violation of linearity (relationship may be non-linear or an important variable is missing).",
        "Increasing or decreasing spread (funnel/cone shape) as $X$ or $\\hat{Y}$ grows indicates heteroscedasticity (non-constant error variance).",
        "In R: `plot(model, which = 1)` draws Residuals vs Fitted; `plot(model, which = 2)` draws the Normal Q-Q plot."
      ],
      examTrap: "A high $R^2$ does NOT guarantee linearity or homoscedasticity — always check residual plots for curves or funnel patterns.",
      memoryHook: "Random cloud around $0$ = healthy; Curve = nonlinearity; Funnel = heteroscedasticity."
    },
    {
      id: "mr-r7",
      difficulty: "easy",
      lectureId: "rev",
      type: "comparison",
      title: "Essential R Commands for Regression, Inference & Matrices",
      frequency: "Every Lecture, Sections 1–3, Assignments 1–3 & Revision",
      keyPoints: [
        "Vectors are created with `c(...)` and combined into tables via `data.frame(...)`.",
        "Always check formula syntax: `lm(y ~ x)` puts the dependent variable $y$ on the LEFT of `~` and predictor(s) $x$ on the RIGHT.",
        "In R matrix multiplication, use `%*%` (NOT `*`, which is element-wise), `t(X)` for transpose, and `solve(A)` for matrix inverse."
      ],
      comparisonTable: {
        headers: ["Task", "R Command", "Output / Notes"],
        rows: [
          ["Fit SLR / MLR", "`model <- lm(y ~ x1 + x2, data = df)`", "Creates linear model object"],
          ["Coefficients / Summary", "`coef(model)` / `summary(model)`", "Estimates, SE, t-values, p-values, $R^2$, $F$"],
          ["Extract $R^2$ & $SE$", "`summary(model)$r.squared` / `summary(model)$sigma`", "Scalar $R^2$ and residual SE"],
          ["95% Confidence Intervals", "`confint(model, level = 0.95)`", "Lower & upper bounds for each $\\beta_k$"],
          ["Single / Nested ANOVA", "`anova(model)` / `anova(model1, model2)`", "F-test for model or added predictors"],
          ["Critical $t$ and $F$", "`qt(1 - alpha/2, df)` / `qf(1 - alpha, df1, df2)`", "Two-sided $t$-crit; upper-tail $F$-crit"],
          ["Manual Matrix OLS", "`solve(t(X) %*% X) %*% t(X) %*% Y`", "Computes $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$"],
          ["Scatter + Line + Residuals", "`plot(x, y); abline(model)` / `plot(model, which=1)`", "Visual fit & Residuals vs Fitted"]
        ]
      },
      examTrap: "Do NOT write `regress()` (does not exist in base R) or swap `lm(x ~ y)` when asked to predict $y$ from $x$. Also note `summary(model)$sigma` returns $SE$, NOT `summary(model)$se`!",
      memoryHook: "`lm` fits, `coef` prints $\\hat{\\beta}$, `$sigma` gives $SE$, `confint` gives CIs, `anova(m1, m2)` compares nested models."
    },

    // ==================== MEDIUM (mr-r8 to mr-r14) ====================
    {
      id: "mr-r8",
      difficulty: "medium",
      lectureId: "lec-1",
      type: "proof",
      title: "Expectation & Variance Laws, Normal Standardization & Empirical Rule",
      frequency: "Lec 1 (Prerequisite for Proofs)",
      keyPoints: [
        "Expectation: $E[X] = \\sum x f(x)$ (discrete) or $\\int_{-\\infty}^{\\infty} x f(x)\\,dx$ (continuous).",
        "Linearity of expectation: $E[C] = C$ and $E[aX + b] = aE[X] + b$.",
        "Variance definition & shortcut: $\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2$.",
        "Variance scaling & shift invariance: $\\text{Var}(cX) = c^2\\text{Var}(X)$ and $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ (adding a constant $b$ adds zero variance!).",
        "Standardization: If $X \\sim N(\\mu, \\sigma^2)$, then $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$. Empirical Rule (Lecture 1): $68.25\\%$ within $\\mu \\pm \\sigma$, $95\\%$ within $\\mu \\pm 2\\sigma$, $99\\%$ within $\\mu \\pm 3\\sigma$."
      ],
      examTrap: "Never pull a scalar $a$ out of $\\text{Var}(aX+b)$ linearly — it MUST be squared ($a^2$), and the additive constant $b$ vanishes completely!",
      memoryHook: "Constants shift the Mean ($a\\mu + b$), scale Variance by $a^2$, and vanish under shift ($+b$ disappears)."
    },
    {
      id: "mr-r9",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "numerical",
      title: "Least-Squares Estimation (LSE) Formulas & Tabular Computation",
      frequency: "Lec 2, Sec 1–3, Assg 1 & Revision Q1 (Guaranteed)",
      keyPoints: [
        "Slope estimator: $\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2} = \\frac{\\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}}{\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}}$.",
        "Intercept estimator: $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$.",
        "Geometric property: the OLS line ALWAYS passes through the sample centroid $(\\bar{x}, \\bar{y})$.",
        "Tabular verification check: $\\sum (x_i - \\bar{x}) = 0$ and $\\sum (y_i - \\bar{y}) = 0$ ALWAYS — use this as an instant arithmetic check during exams!"
      ],
      examTrap: "Putting $\\sum(y_i - \\bar{y})^2$ in the denominator instead of $\\sum(x_i - \\bar{x})^2$, or forgetting to multiply $\\hat{\\beta}_1$ by $\\bar{x}$ when finding $\\hat{\\beta}_0$.",
      memoryHook: "Slope = $S_{xy} / S_{xx}$ (cross-product over $x$-spread); Intercept = $\\bar{y} - \\hat{\\beta}_1\\bar{x}$."
    },
    {
      id: "mr-r10",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "numerical",
      title: "Standard Errors of SLR Coefficients & Individual $t$-Tests",
      frequency: "Lec 3, Sec 2–3 & Revision (Very High)",
      keyPoints: [
        "Standard error of slope: $SE(\\hat{\\beta}_1) = \\frac{SE}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2}} = \\frac{SE}{\\sqrt{S_{xx}}}$.",
        "Standard error of intercept: $SE(\\hat{\\beta}_0) = SE\\sqrt{\\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum_{i=1}^n (x_i - \\bar{x})^2}}$.",
        "Hypotheses for slope: $H_0: \\beta_1 = 0$ (no linear relationship) vs $H_a: \\beta_1 \\neq 0$ (significant linear relationship).",
        "Test statistic: $t = \\frac{\\hat{\\beta}_1}{SE(\\hat{\\beta}_1)}$ with $df = n - 2$.",
        "Decision rule at $\\alpha = 0.05$: Reject $H_0$ if $|t| > t_{(n-2),\\alpha/2}$ (or equivalently $p\\text{-value} < 0.05$). In R: `qt(1 - alpha/2, n - 2)`."
      ],
      examTrap: "Forgetting the square root around $\\sum(x_i - \\bar{x})^2$ in $SE(\\hat{\\beta}_1)$, or using $SE$ directly as the denominator of $t$ instead of $SE(\\hat{\\beta}_1)$!",
      memoryHook: "$t = \\text{Estimate} / \\text{SE}(\\text{Estimate})$; small $SE(\\hat{\\beta}_1)$ means a stable slope."
    },
    {
      id: "mr-r11",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "comparison",
      title: "Confidence Intervals vs $t$-Tests for Regression Coefficients",
      frequency: "Ch 4, Sec 3, Assg 3 & Revision Q5 (Very High)",
      keyPoints: [
        "Confidence interval formula: $CI = \\hat{\\beta}_k \\pm t_{(n-p),\\alpha/2} \\cdot SE(\\hat{\\beta}_k)$, where $\\alpha = 1 - \\text{confidence level}$ and $p$ is the total number of parameters INCLUDING the intercept ($p = 2$ in SLR, so $df = n - 2$).",
        "Zero-inclusion rule: If the $(1-\\alpha)$ CI does NOT contain $0$, the coefficient is statistically significant at level $\\alpha$ (e.g., $(1.43, 2.17)$ is significantly positive). If it includes $0$ (e.g., $(-1.42, 1.02)$ for intercept), the coefficient is not significantly different from $0$.",
        "Correct interpretation: 'We are 95% confident that the true population coefficient lies within the interval' (NOT '95% accurate' or '95% of future slopes fall inside')."
      ],
      comparisonTable: {
        headers: ["Aspect", "Confidence Interval (CI)", "Individual $t$-Test"],
        rows: [
          ["Core Formula", "$\\hat{\\beta}_k \\pm t_{(n-p),\\alpha/2} SE(\\hat{\\beta}_k)$", "$t = \\frac{\\hat{\\beta}_k}{SE(\\hat{\\beta}_k)}$ vs $t_{(n-p),\\alpha/2}$"],
          ["Primary Goal", "Estimate range, magnitude & precision of true $\\beta_k$", "Test $H_0: \\beta_k = 0$ vs $H_1: \\beta_k \\neq 0$"],
          ["Significance Check", "$0 \\notin CI \\implies$ significant", "$|t| > t_{\\text{crit}}$ or $p < \\alpha \\implies$ significant"],
          ["When Preferred", "When size and uncertainty of the effect matter", "When a binary hypothesis decision is needed"],
          ["R Function", "`confint(model, level = 0.95)`", "`summary(model)`"]
        ]
      },
      examTrap: "Notice notation consistency across chapters: in Ch 4, $p$ includes the intercept ($df = n - p$, so $p=2$ in SLR), whereas in Ch 6–7, $p$ is the number of predictors excluding the intercept ($df = n - p - 1$). Always check: $df = n - (\\text{total estimated } \\beta\\text{'s})$!",
      memoryHook: "Zero outside CI = Reject $H_0$; Zero inside CI = Fail to reject $H_0$."
    },
    {
      id: "mr-r12",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "numerical",
      title: "Regression ANOVA & Overall $F$-Test for Model Efficiency",
      frequency: "Ch 4, Lec 7, Assg 3 & Revision (High)",
      keyPoints: [
        "Tests overall model usefulness: $H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_k = 0$ (model has no predictive power) vs $H_1:$ at least one $\\beta_j \\neq 0$.",
        "Mean Squares: $MSR = \\frac{SSR}{k}$ (explained variance per predictor, $df_1 = k$) and $MSE = \\frac{SSE}{n - k - 1}$ (unexplained variance per residual df, $df_2 = n - k - 1$).",
        "Overall $F$-statistic: $F = \\frac{MSR}{MSE} = \\frac{SSR / k}{SSE / (n - k - 1)}$.",
        "Decision rule: Compare $F$ with $F_{\\text{critical}} = F(1 - \\alpha, df_1 = k, df_2 = n - k - 1)$. Reject $H_0$ if $F > F_{\\text{critical}}$ or $p < 0.05$.",
        "SLR identity: When $k = 1$, the overall $F$-statistic equals the squared slope $t$-statistic exactly: $F = t^2$."
      ],
      examTrap: "Never divide $SSR$ by $SSE$ directly without dividing by their respective degrees of freedom $k$ and $n-k-1$! Also remember $F$ is a one-sided (upper-tail) test: `qf(1 - alpha, df1, df2)` (NOT `1 - alpha/2`).",
      memoryHook: "$F = MSR / MSE$: Signal-per-predictor divided by Noise-per-residual-df."
    },
    {
      id: "mr-r13",
      difficulty: "medium",
      lectureId: "lec-5",
      type: "theory",
      title: "Multiple Linear Regression (MLR), Matrix Form & Partial Interpretation",
      frequency: "Lec 5–6 & Section 4 (Core)",
      keyPoints: [
        "General MLR model: $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\dots + \\beta_p X_p + \\varepsilon$.",
        "Matrix representation: $\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$, where $\\mathbf{Y}$ is $n \\times 1$, design matrix $\\mathbf{X}$ is $n \\times (p+1)$ with a leading column of $1$s for the intercept, $\\boldsymbol{\\beta}$ is $(p+1) \\times 1$, and $\\boldsymbol{\\varepsilon}$ is $n \\times 1$.",
        "Partial (*ceteris paribus*) interpretation: $\\beta_j$ is the expected change in $Y$ for a 1-unit increase in $X_j$, holding all other predictors constant.",
        "ML context (Lecture 5): MLR forms the mathematical foundation for Ridge Regression, Lasso Regression, and Logistic Regression (for classification tasks)."
      ],
      examTrap: "Forgetting the column of $1$s as the first column of design matrix $\\mathbf{X}$! Without it, the matrix equation omits the intercept $\\beta_0$.",
      memoryHook: "Design matrix $\\mathbf{X}$ starts with a column of $1$s so $\\beta_0 \\cdot 1$ stays in every row."
    },
    {
      id: "mr-r14",
      difficulty: "medium",
      lectureId: "lec-7",
      type: "comparison",
      title: "Individual $t$-Test vs Overall $F$-Test vs Joint Partial $F$-Test & Prediction",
      frequency: "Lec 6–7 & Assg 3 (High)",
      keyPoints: [
        "MLR point prediction for new inputs $(X_{1,\\text{new}}, \\dots, X_{p,\\text{new}})$: $\\hat{Y}_{\\text{new}} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_{1,\\text{new}} + \\dots + \\hat{\\beta}_p X_{p,\\text{new}}$.",
        "Use an individual $t$-test for a single predictor $\\beta_j$; use the overall $F$-test for all $p$ slopes jointly; use the partial (nested) $F$-test for a subset of $q$ predictors.",
        "In R, `anova(restricted_model, full_model)` directly runs the partial $F$-test."
      ],
      comparisonTable: {
        headers: ["Test Type", "Null Hypothesis $H_0$", "Test Statistic", "Degrees of Freedom", "R Code"],
        rows: [
          ["Individual $t$-test", "$\\beta_j = 0$", "$t_j = \\frac{\\hat{\\beta}_j}{SE(\\hat{\\beta}_j)}$", "$df = n - p - 1$", "`summary(model)`"],
          ["Overall $F$-test", "$\\beta_1 = \\dots = \\beta_p = 0$", "$F = \\frac{SSR / p}{SSE / (n - p - 1)}$", "$df_1 = p,\\; df_2 = n - p - 1$", "`summary(model)` / `anova(model)`"],
          ["Partial (Joint) $F$-test", "Subset of $q$ slopes $= 0$", "$F = \\frac{(RSS_R - RSS_F)/q}{RSS_F/(n - p - 1)}$", "$df_1 = q,\\; df_2 = n - p - 1$", "`anova(restricted, full)`"]
        ]
      },
      examTrap: "In the partial $F$-test, the denominator ALWAYS uses the FULL model's $RSS_F$ and the FULL model's residual degrees of freedom $(n - p - 1)$, never the restricted model's!",
      memoryHook: "Partial $F$ = (Extra error from dropping $q$ vars / $q$) $\\div$ (Full model MSE)."
    },

    // ==================== HARD (mr-r15 to mr-r20) ====================
    {
      id: "mr-r15",
      difficulty: "hard",
      lectureId: "lec-2",
      type: "proof",
      title: "Calculus Derivation of SLR Normal Equations & Closed-Form LSE",
      frequency: "Lec 2 pp. 8–9 (Classic Exam Proof)",
      keyPoints: [
        "Objective function (SSE): $S(\\beta_0, \\beta_1) = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$.",
        "First-order conditions: set $\\frac{\\partial S}{\\partial \\beta_0} = -2\\sum (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = 0$ and $\\frac{\\partial S}{\\partial \\beta_1} = -2\\sum (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i)x_i = 0$.",
        "Normal Equations: (1) $n\\hat{\\beta}_0 + \\hat{\\beta}_1 \\sum x_i = \\sum y_i$, and (2) $\\hat{\\beta}_0 \\sum x_i + \\hat{\\beta}_1 \\sum x_i^2 = \\sum x_i y_i$.",
        "Divide (1) by $n$ to get $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$; substitute into (2) and factor using $\\sum(x_i-\\bar{x})(y_i-\\bar{y}) = \\sum x_i y_i - n\\bar{x}\\bar{y}$ to isolate $\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}}$."
      ],
      examTrap: "Do not drop the chain-rule factor $-x_i$ when differentiating $(y_i - \\beta_0 - \\beta_1 x_i)^2$ with respect to $\\beta_1$.",
      memoryHook: "Two derivatives $\\to$ two Normal Equations $\\to$ divide #1 by $n$ $\\to$ plug into #2."
    },
    {
      id: "mr-r16",
      difficulty: "hard",
      lectureId: "lec-2",
      type: "proof",
      title: "Proofs of $E(Y|X)$, $\\text{Var}(Y|X)$ & ANOVA Decomposition $SST = SSR + SSE$",
      frequency: "Lec 2 p. 7, Lec 3 & Ch 4 (High-Value Proof)",
      keyPoints: [
        "Conditional mean: for fixed $x$, $E(Y \\mid X=x) = E(\\beta_0 + \\beta_1 x + \\varepsilon) = \\beta_0 + \\beta_1 x + E(\\varepsilon) = \\beta_0 + \\beta_1 x$.",
        "Conditional variance: $\\text{Var}(Y \\mid X=x) = \\text{Var}(\\beta_0 + \\beta_1 x + \\varepsilon) = \\text{Var}(\\varepsilon) = \\sigma^2$ (since $\\beta_0 + \\beta_1 x$ is constant given $x$).",
        "ANOVA decomposition proof: write $y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$, square both sides, sum over $i=1,\\dots,n$, and prove the cross-term $2\\sum e_i(\\hat{y}_i - \\bar{y}) = 0$ directly from the two OLS normal equations ($\\sum e_i = 0$ and $\\sum x_i e_i = 0$)."
      ],
      examTrap: "The cross-product $\\sum (y_i - \\hat{y}_i)(\\hat{y}_i - \\bar{y}) = 0$ ONLY holds for the OLS fitted line (where normal equations hold), NOT for an arbitrary hand-drawn line!",
      memoryHook: "Add & subtract $\\hat{y}_i$, square, sum, and kill the cross-term with $\\sum e_i = 0$ and $\\sum x_i e_i = 0$."
    },
    {
      id: "mr-r17",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "proof",
      title: "Matrix Derivation of MLR Normal Equations & OLS Estimator",
      frequency: "Lec 5 pp. 3–4 (Top Matrix Proof)",
      keyPoints: [
        "Matrix sum of squared residuals: $S(\\boldsymbol{\\beta}) = (\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta})^T(\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\mathbf{Y}^T\\mathbf{Y} - 2\\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y} + \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta}$.",
        "Differentiate with respect to $\\boldsymbol{\\beta}$: $\\frac{\\partial S}{\\partial \\boldsymbol{\\beta}} = -2\\mathbf{X}^T\\mathbf{Y} + 2\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta} = \\mathbf{0}$.",
        "Matrix Normal Equations: $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$.",
        "If $\\mathbf{X}^T\\mathbf{X}$ is invertible (full column rank, $\\det(\\mathbf{X}^T\\mathbf{X}) \\neq 0$), left-multiply by $(\\mathbf{X}^T\\mathbf{X})^{-1}$ to obtain $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$.",
        "Watch out for the matrix-inverse identity trap: $(AB)^{-1} = B^{-1}A^{-1}$ only applies when BOTH $A$ and $B$ are square and invertible — for rectangular $\\mathbf{X}$ ($n \\times (p+1)$ with $n > p+1$), you MUST invert $\\mathbf{X}^T\\mathbf{X}$ as a single $(p+1)\\times(p+1)$ matrix!"
      ],
      examTrap: "When $\\det(\\mathbf{X}^T\\mathbf{X}) = 0$ (e.g., $n < p+1$ or collinear predictors), $(\\mathbf{X}^T\\mathbf{X})^{-1}$ does NOT exist — as shown in Lecture 5 pp. 7–10, you can set up the normal equations $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$, which will have infinitely many solutions.",
      memoryHook: "Expand quadratic form $\\to$ take gradient $\\to$ $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$ $\\to$ left-multiply by $(\\mathbf{X}^T\\mathbf{X})^{-1}$."
    },
    {
      id: "mr-r18",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "numerical",
      title: "3×3 Matrix Inversion & Hand Computation of MLR Coefficients",
      frequency: "Lec 5 Ex 4, Sec 4 Q1–Q2 (Guaranteed Numerical)",
      keyPoints: [
        "Method 1 (Matrix Inverse): Compute $\\mathbf{X}^T\\mathbf{X}$ (symmetric $(p+1)\\times(p+1)$ matrix) and $\\mathbf{X}^T\\mathbf{Y}$, find $(\\mathbf{X}^T\\mathbf{X})^{-1} = \\frac{1}{\\det(\\mathbf{X}^T\\mathbf{X})}\\text{adj}(\\mathbf{X}^T\\mathbf{X})$, then multiply $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$.",
        "Method 2 (Direct Normal Equations): Write out the linear system $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$ as 3 scalar equations and solve via elimination — often faster and less error-prone if you don't need $(\\mathbf{X}^T\\mathbf{X})^{-1}$ for standard errors!",
        "Built-in verification: Check $(\\mathbf{X}^T\\mathbf{X})(\\mathbf{X}^T\\mathbf{X})^{-1} = \\mathbf{I}$ and verify $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$."
      ],
      examTrap: "If the exam also asks for coefficient Standard Errors (as in Lecture 6), you MUST compute $(\\mathbf{X}^T\\mathbf{X})^{-1}$ (Method 1) because its diagonal elements are required for $SE(\\hat{\\beta}_j)$!",
      memoryHook: "Symmetric $\\mathbf{X}^T\\mathbf{X}$ always has a symmetric inverse — use symmetry to catch sign errors instantly."
    },
    {
      id: "mr-r19",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "numerical",
      title: "Matrix-Based Coefficient Standard Errors & $t$-Tests in MLR",
      frequency: "Lec 6 Ex 1 & Section D (High-Weight Calculation)",
      keyPoints: [
        "Residual degrees of freedom in MLR with $p$ predictors (plus intercept): $df_{\\text{res}} = n - p - 1$.",
        "Unbiased residual variance estimate: $\\hat{\\sigma}^2 = \\frac{RSS}{n - p - 1} = \\frac{\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}{n - p - 1}$.",
        "Standard error of coefficient $j$: $SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 \\cdot \\left[(\\mathbf{X}^T\\mathbf{X})^{-1}\\right]_{jj}}$, where subscript $jj$ denotes the $j$-th diagonal entry ($j = 0, 1, \\dots, p$).",
        "Individual $t$-statistic: $t_j = \\frac{\\hat{\\beta}_j}{SE(\\hat{\\beta}_j)}$, compared against $t_{\\text{crit}} = t_{1-\\alpha/2,\\, n-p-1}$.",
        "Small-sample effect (Lecture 6): When $df_{\\text{res}} = 1$, $t_{\\text{crit}} = 12.706$ is huge, so even large numeric slopes can fail to reach statistical significance; increasing $n$ lowers $t_{\\text{crit}}$ and shrinks $SE(\\hat{\\beta}_j)$."
      ],
      examTrap: "Using $n - 2$ instead of $n - p - 1$ for residual df in MLR, or forgetting the square root when computing $SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 [(\\mathbf{X}^T\\mathbf{X})^{-1}]_{jj}}$!",
      memoryHook: "Only the DIAGONAL of $(\\mathbf{X}^T\\mathbf{X})^{-1}$ goes into $SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 \\cdot d_{jj}}$."
    },
    {
      id: "mr-r20",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "proof",
      title: "Partial (Nested) $F$-Test for Joint Significance of Predictors",
      frequency: "Lec 7 & Assignment 3 Q3 (High)",
      keyPoints: [
        "Full model has $p$ predictors and residual sum of squares $RSS_F$ with $df_F = n - p - 1$.",
        "Restricted model drops $q$ predictors under $H_0$ (e.g., $H_0: \\beta_2 = \\beta_3 = 0$, $q=2$) and has $RSS_R \\ge RSS_F$ with $df_R = n - (p - q) - 1$.",
        "The difference in degrees of freedom is $df_R - df_F = q$, and the reduction in error is $RSS_R - RSS_F$.",
        "Partial $F$-statistic: $F = \\frac{(RSS_R - RSS_F) / q}{RSS_F / (n - p - 1)} \\sim F(q,\\, n - p - 1)$ under $H_0$.",
        "Special case: When $q = p$ (restricted model is intercept-only, $Y = \\beta_0 + \\varepsilon$), $RSS_R = SST$ and $RSS_R - RSS_F = SSR$, recovering the overall $F$-test $F = \\frac{SSR/p}{SSE/(n-p-1)}$!"
      ],
      examTrap: "Remember $RSS_R \\ge RSS_F$ always! If your numerator $RSS_R - RSS_F$ comes out negative, you swapped the full and restricted models.",
      memoryHook: "Restricted always has bigger RSS ($RSS_R \\ge RSS_F$): drop predictors $\\implies$ error goes UP."
    }
  ],
  walkthroughs: [
    {
      id: "mr-w1",
      kind: "proof",
      difficulty: "medium",
      lectureId: "lec-1",
      source: "MR - Lecture 1.pdf (pp. 8–9)",
      title: "Proof of Expectation Linearity $E[aX+b]=aE[X]+b$ and Variance Scaling $\\text{Var}(aX+b)=a^2\\text{Var}(X)$",
      statement: "Let $X$ be a discrete random variable with probability mass function $f(x)$ and mean $\\mu = E[X]$, and let $a, b \\in \\mathbb{R}$ be constants. Prove that: (1) $E[aX + b] = aE[X] + b$, (2) $\\text{Var}(X) = E[X^2] - \\mu^2$, and (3) $\\text{Var}(aX + b) = a^2\\text{Var}(X)$.",
      prerequisites: [
        "PMF normalization: $\\sum_x f(x) = 1$",
        "Definition of expectation: $E[g(X)] = \\sum_x g(x)f(x)$",
        "Definition of variance: $\\text{Var}(X) = E[(X - \\mu)^2]$"
      ],
      steps: [
        {
          label: "Step 1: Prove linearity of expectation $E[aX + b]$",
          content: "By definition of expectation for a function of $X$:\n$$E[aX + b] = \\sum_x (ax + b)f(x) = \\sum_x axf(x) + \\sum_x bf(x)$$\nFactor constants $a$ and $b$ outside the sums:\n$$E[aX + b] = a\\sum_x xf(x) + b\\sum_x f(x) = aE[X] + b(1) = aE[X] + b$$\nSetting $a = 0$ immediately gives $E[b] = b$."
        },
        {
          label: "Step 2: Derive the computational variance identity $\\text{Var}(X) = E[X^2] - \\mu^2$",
          content: "Expand the squared deviation inside the expectation:\n$$\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2 - 2\\mu X + \\mu^2]$$\nApply linearity of expectation (since $\\mu$ is a constant):\n$$\\text{Var}(X) = E[X^2] - 2\\mu E[X] + \\mu^2 = E[X^2] - 2\\mu^2 + \\mu^2 = E[X^2] - \\mu^2$$"
        },
        {
          label: "Step 3: Prove $\\text{Var}(aX + b) = a^2\\text{Var}(X)$",
          content: "Let $Y = aX + b$. From Step 1, its mean is $\\mu_Y = E[aX + b] = a\\mu + b$. Substitute into the variance definition:\n$$\\text{Var}(aX + b) = E\\left[(aX + b - (a\\mu + b))^2\\right] = E\\left[(aX - a\\mu)^2\\right]$$\nFactor out $a^2$ and pull the constant outside the expectation:\n$$\\text{Var}(aX + b) = E\\left[a^2(X - \\mu)^2\\right] = a^2 E[(X - \\mu)^2] = a^2\\text{Var}(X)$$\nSetting $b = 0$ yields the special case $\\text{Var}(cX) = c^2\\text{Var}(X)$."
        }
      ],
      finalAnswer: "$$E[aX + b] = aE[X] + b, \\qquad \\text{Var}(X) = E[X^2] - (E[X])^2, \\qquad \\text{Var}(aX + b) = a^2\\text{Var}(X)$$",
      commonMistakes: [
        "Forgetting to justify why $\\sum_x f(x) = 1$ removes the summation from $b\\sum_x f(x)$.",
        "Writing $\\text{Var}(aX + b) = a\\text{Var}(X) + b$ instead of $a^2\\text{Var}(X)$."
      ],
      markingTip: "Explicitly cite $\\sum f(x) = 1$ in Step 1 and show the cancellation of $+b$ and $-b$ in Step 3 — examiners look for both lines."
    },
    {
      id: "mr-w2",
      kind: "proof",
      difficulty: "medium",
      lectureId: "lec-2",
      source: "MR - Lecture 2.pdf (p. 7) & Assignment 1 Q1",
      title: "Proof of Conditional Mean $E(Y|X)$ and Homoscedasticity $\\text{Var}(Y|X)$ in SLR",
      statement: "Consider the Simple Linear Regression model $Y = \\beta_0 + \\beta_1 x + \\varepsilon$, where $x$ is fixed and the random error $\\varepsilon$ satisfies $E[\\varepsilon] = 0$ and $\\text{Var}(\\varepsilon) = \\sigma^2$ with uncorrelated errors. Prove that $E(Y \\mid X = x) = \\beta_0 + \\beta_1 x$ and $\\text{Var}(Y \\mid X = x) = \\sigma^2$.",
      prerequisites: [
        "Linearity of expectation: $E[C + Z] = C + E[Z]$",
        "Shift invariance of variance: $\\text{Var}(C + Z) = \\text{Var}(Z)$",
        "SLR error assumptions: $E[\\varepsilon] = 0$ and $\\text{Var}(\\varepsilon) = \\sigma^2$"
      ],
      steps: [
        {
          label: "Step 1: Identify constants when $X = x$ is fixed",
          content: "When the regressor value $X = x$ is fixed, the quantity $C = \\beta_0 + \\beta_1 x$ is a non-random constant because $\\beta_0, \\beta_1$ are fixed population parameters and $x$ is fixed."
        },
        {
          label: "Step 2: Derive the conditional mean $E(Y \\mid X = x)$",
          content: "$$E(Y \\mid X = x) = E(\\beta_0 + \\beta_1 x + \\varepsilon \\mid X = x)$$\nBy linearity of expectation and $E[C] = C$:\n$$E(Y \\mid X = x) = \\beta_0 + \\beta_1 x + E(\\varepsilon) = \\beta_0 + \\beta_1 x + 0 = \\beta_0 + \\beta_1 x$$\nThus, the mean response is a linear function of $x$ (Linearity assumption)."
        },
        {
          label: "Step 3: Derive the conditional variance $\\text{Var}(Y \\mid X = x)$",
          content: "$$\\text{Var}(Y \\mid X = x) = \\text{Var}(\\beta_0 + \\beta_1 x + \\varepsilon \\mid X = x)$$\nBecause adding a constant $(\\beta_0 + \\beta_1 x)$ does not affect variance ($\\text{Var}(C + \\varepsilon) = \\text{Var}(\\varepsilon)$):\n$$\\text{Var}(Y \\mid X = x) = \\text{Var}(\\varepsilon) = \\sigma^2$$\nThus, the variance of $Y$ is constant and does NOT depend on $x$ (Homoscedasticity assumption)."
        }
      ],
      finalAnswer: "$$E(Y \\mid X = x) = \\beta_0 + \\beta_1 x \\quad \\text{(Linearity)}, \\qquad \\text{Var}(Y \\mid X = x) = \\sigma^2 \\quad \\text{(Homoscedasticity)}$$",
      commonMistakes: [
        "Treating $x$ as random while conditioned on $X = x$ and wrongly adding $\\beta_1^2 \\text{Var}(x)$ to $\\text{Var}(Y \\mid X = x)$.",
        "Forgetting to state the underlying assumption $E[\\varepsilon] = 0$ and $\\text{Var}(\\varepsilon) = \\sigma^2$."
      ],
      markingTip: "Always conclude with the verbal interpretation: the mean of $Y$ is linear in $x$, while the variance of $Y$ is constant across all $x$."
    },
    {
      id: "mr-w3",
      kind: "derivation",
      difficulty: "hard",
      lectureId: "lec-2",
      source: "MR - Lecture 2.pdf (pp. 8–9)",
      title: "Calculus Derivation of SLR Normal Equations & Closed-Form LSE Estimators",
      statement: "Given $n$ data pairs $(x_1, y_1), \\dots, (x_n, y_n)$ from $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, use the method of least squares to derive the normal equations and prove that $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$ and $\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2}$.",
      prerequisites: [
        "Sum of Squared Errors: $S(\\beta_0, \\beta_1) = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$",
        "Partial differentiation and chain rule",
        "Sample mean definitions: $\\sum_{i=1}^n x_i = n\\bar{x}$, $\\sum_{i=1}^n y_i = n\\bar{y}$"
      ],
      steps: [
        {
          label: "Step 1: Set up the least-squares objective function",
          content: "We choose $\\hat{\\beta}_0$ and $\\hat{\\beta}_1$ to minimize the sum of squared errors:\n$$S(\\beta_0, \\beta_1) = \\sum_{i=1}^n \\varepsilon_i^2 = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$$"
        },
        {
          label: "Step 2: Take partial derivatives and set to zero",
          content: "Differentiate with respect to $\\beta_0$ and $\\beta_1$ at $(\\hat{\\beta}_0, \\hat{\\beta}_1)$:\n$$\\frac{\\partial S}{\\partial \\beta_0}\\bigg|_{\\hat{\\beta}_0, \\hat{\\beta}_1} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = 0$$\n$$\\frac{\\partial S}{\\partial \\beta_1}\\bigg|_{\\hat{\\beta}_0, \\hat{\\beta}_1} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i)x_i = 0$$"
        },
        {
          label: "Step 3: Obtain the Least-Squares Normal Equations",
          content: "Divide both equations by $-2$ and distribute the summations:\n$$\\text{(1)} \\quad n\\hat{\\beta}_0 + \\hat{\\beta}_1 \\sum_{i=1}^n x_i = \\sum_{i=1}^n y_i$$\n$$\\text{(2)} \\quad \\hat{\\beta}_0 \\sum_{i=1}^n x_i + \\hat{\\beta}_1 \\sum_{i=1}^n x_i^2 = \\sum_{i=1}^n x_i y_i$$"
        },
        {
          label: "Step 4: Solve Equation (1) for $\\hat{\\beta}_0$",
          content: "Divide Equation (1) by $n$:\n$$\\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x} = \\bar{y} \\implies \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$"
        },
        {
          label: "Step 5: Substitute $\\hat{\\beta}_0$ into Equation (2) and solve for $\\hat{\\beta}_1$",
          content: "Substitute $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$ into Equation (2):\n$$(\\bar{y} - \\hat{\\beta}_1 \\bar{x})\\sum_{i=1}^n x_i + \\hat{\\beta}_1 \\sum_{i=1}^n x_i^2 = \\sum_{i=1}^n x_i y_i$$\nUsing $\\sum x_i = n\\bar{x}$ and grouping $\\hat{\\beta}_1$ terms:\n$$\\hat{\\beta}_1 \\left(\\sum_{i=1}^n x_i^2 - n\\bar{x}^2\\right) = \\sum_{i=1}^n x_i y_i - n\\bar{x}\\bar{y}$$\n$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}}{\\sum_{i=1}^n x_i^2 - \\frac{(\\sum x_i)^2}{n}}$$"
        },
        {
          label: "Step 6: Convert to centered deviation form $S_{xy}/S_{xx}$",
          content: "Note that $\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\sum x_i^2 - 2\\bar{x}\\sum x_i + n\\bar{x}^2 = \\sum x_i^2 - n\\bar{x}^2 = S_{xx}$, and similarly $\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y}) = \\sum x_i y_i - n\\bar{x}\\bar{y} = S_{xy}$. Therefore:\n$$\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2}$$"
        }
      ],
      finalAnswer: "$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2} = \\frac{S_{xy}}{S_{xx}}, \\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$",
      commonMistakes: [
        "Forgetting to multiply by $x_i$ in $\\frac{\\partial S}{\\partial \\beta_1}$.",
        "Writing $\\sum \\hat{\\beta}_0 = \\hat{\\beta}_0$ instead of $n\\hat{\\beta}_0$ when summing a constant from $i=1$ to $n$."
      ],
      markingTip: "Clearly box the two Normal Equations in Step 3 before solving them — they are usually worth 2–3 dedicated marks in proof questions."
    },
    {
      id: "mr-w4",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-4",
      source: "MR - Lecture 3.pdf (p. 1) & Chapter 4 modern regression.pdf (pp. 7–8)",
      title: "Proof of the ANOVA Identity $SST = SSR + SSE$ and $R^2 = 1 - \\frac{SSE}{SST}$",
      statement: "For an OLS simple linear regression model $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$ fitted with an intercept, prove that the Total Sum of Squares decomposes orthogonally as $SST = SSR + SSE$, and deduce that $R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$.",
      prerequisites: [
        "First normal equation: $\\sum_{i=1}^n e_i = \\sum_{i=1}^n (y_i - \\hat{y}_i) = 0$",
        "Second normal equation: $\\sum_{i=1}^n x_i e_i = \\sum_{i=1}^n x_i(y_i - \\hat{y}_i) = 0$",
        "Definitions: $SST = \\sum(y_i - \\bar{y})^2$, $SSR = \\sum(\\hat{y}_i - \\bar{y})^2$, $SSE = \\sum(y_i - \\hat{y}_i)^2$"
      ],
      steps: [
        {
          label: "Step 1: Add and subtract $\\hat{y}_i$ inside $SST$",
          content: "Write each total deviation as the sum of residual and regression deviation:\n$$y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$$"
        },
        {
          label: "Step 2: Square both sides and sum over $i = 1, \\dots, n$",
          content: "$$\\sum_{i=1}^n (y_i - \\bar{y})^2 = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2 + \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2 + 2\\sum_{i=1}^n (y_i - \\hat{y}_i)(\\hat{y}_i - \\bar{y})$$\nThat is:\n$$SST = SSE + SSR + 2\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y})$$"
        },
        {
          label: "Step 3: Show the cross-product term vanishes using the Normal Equations",
          content: "Substitute $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$ into the cross-product sum:\n$$\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y}) = \\sum_{i=1}^n e_i(\\hat{\\beta}_0 + \\hat{\\beta}_1 x_i - \\bar{y}) = (\\hat{\\beta}_0 - \\bar{y})\\sum_{i=1}^n e_i + \\hat{\\beta}_1 \\sum_{i=1}^n x_i e_i$$\nFrom the two OLS normal equations, $\\sum_{i=1}^n e_i = 0$ and $\\sum_{i=1}^n x_i e_i = 0$. Therefore:\n$$\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y}) = (\\hat{\\beta}_0 - \\bar{y})(0) + \\hat{\\beta}_1(0) = 0$$"
        },
        {
          label: "Step 4: Conclude $SST = SSR + SSE$ and deduce $R^2$",
          content: "Dropping the zero cross-term gives $SST = SSR + SSE$. Dividing both sides by $SST$ (assuming $SST > 0$):\n$$1 = \\frac{SSR}{SST} + \\frac{SSE}{SST} \\implies R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$$\nSince $SSR \\ge 0$ and $SSE \\ge 0$, it follows directly that $0 \\le R^2 \\le 1$."
        }
      ],
      finalAnswer: "$$SST = SSR + SSE \\quad \\text{and} \\quad R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST} \\in [0, 1]$$",
      commonMistakes: [
        "Skipping the proof that $2\\sum e_i(\\hat{y}_i - \\bar{y}) = 0$ — simply asserting it equals zero loses half the proof marks.",
        "Assuming $\\sum e_i \\hat{y}_i = 0$ without invoking the normal equations $\\sum e_i = 0$ and $\\sum x_i e_i = 0$."
      ],
      markingTip: "Explicitly link Step 3 back to $\\frac{\\partial S}{\\partial \\beta_0} = 0 \\Rightarrow \\sum e_i = 0$ and $\\frac{\\partial S}{\\partial \\beta_1} = 0 \\Rightarrow \\sum x_i e_i = 0$."
    },
    {
      id: "mr-w5",
      kind: "numerical",
      difficulty: "easy",
      lectureId: "rev",
      source: "MR - Revision.pdf (pp. 2–12), Lectures 2–4 Example 1",
      title: "Complete Cybersecurity SLR Pipeline: Fit, $R^2$, $SE$, $t$-Test, 95% CI & ANOVA $F$-Test",
      statement: "A cybersecurity monitoring system records distance from the monitored server $X = [1, 2, 3, 4, 5]$ and cyberattack detection & response time $Y = [2, 3, 5, 7, 9]$. (a) Estimate the OLS regression line. (b) Compare it against the visual line $\\hat{Y}_2 = 1.2 + 1.6X$ using $R^2$ and $SE$. (c) Compute $SE(\\hat{\\beta}_1)$, $SE(\\hat{\\beta}_0)$, the $t$-test, 95% CIs ($t_{3, 0.025} = 3.182$), and the ANOVA $F$-test ($F_{\\text{crit}}(1,3) = 10.13$).",
      prerequisites: [
        "$n = 5$, $df = n - 2 = 3$",
        "$t_{3, 0.025} = 3.182$, $F_{0.95}(1, 3) = 10.13$",
        "SLR formulas from Revision Page 1"
      ],
      steps: [
        {
          label: "Step 1: Compute means, $S_{xx}$, $S_{xy}$, and OLS equation (Model 1)",
          content: "$\\bar{x} = \\frac{1+2+3+4+5}{5} = 3$, $\\bar{y} = \\frac{2+3+5+7+9}{5} = 5.2$.\nDeviations $(x_i - 3) = (-2, -1, 0, 1, 2)$ and $(y_i - 5.2) = (-3.2, -2.2, -0.2, 1.8, 3.8)$.\n$$S_{xx} = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10$$\n$$S_{xy} = (-2)(-3.2) + (-1)(-2.2) + 0 + (1)(1.8) + (2)(3.8) = 6.4 + 2.2 + 0 + 1.8 + 7.6 = 18$$\n$$\\hat{\\beta}_1 = \\frac{18}{10} = 1.8, \\qquad \\hat{\\beta}_0 = 5.2 - 1.8(3) = -0.2 \\implies \\hat{y} = -0.2 + 1.8x$$\nInterpretation: Each 1-unit increase in server distance increases predicted response time by $1.8$ units on average."
        },
        {
          label: "Step 2: Compare Model 1 ($\\hat{y}=-0.2+1.8x$) vs Model 2 ($\\hat{y}=1.2+1.6x$) via $R^2$",
          content: "Total variation: $SST = (-3.2)^2 + (-2.2)^2 + (-0.2)^2 + (1.8)^2 + (3.8)^2 = 32.8$.\n- **Model 1** predictions $\\hat{y}_1 = (1.6, 3.4, 5.2, 7.0, 8.8)$:\n$$SSR_1 = (1.6-5.2)^2 + (3.4-5.2)^2 + 0^2 + (7.0-5.2)^2 + (8.8-5.2)^2 = 32.4 \\implies R_1^2 = \\frac{32.4}{32.8} = 0.9878 \\;(98.8\\%)$$\n- **Model 2** predictions $\\hat{y}_2 = (2.8, 4.4, 6.0, 7.6, 9.2)$:\n$$SSR_2 = (2.8-5.2)^2 + (4.4-5.2)^2 + (6.0-5.2)^2 + (7.6-5.2)^2 + (9.2-5.2)^2 = 28.8 \\implies R_2^2 = \\frac{28.8}{32.8} = 0.8780 \\;(87.8\\%)$$"
        },
        {
          label: "Step 3: Compare Standard Errors ($SE$)",
          content: "- **Model 1**: $SSE_1 = (2-1.6)^2 + (3-3.4)^2 + (5-5.2)^2 + (7-7)^2 + (9-8.8)^2 = 0.16+0.16+0.04+0+0.04 = 0.40$.\n$$SE_1 = \\sqrt{\\frac{0.40}{5-2}} = \\sqrt{\\frac{0.40}{3}} \\approx 0.365$$\n- **Model 2**: $SSE_2 = (-0.8)^2 + (-1.4)^2 + (-1)^2 + (-0.6)^2 + (-0.2)^2 = 0.64+1.96+1+0.36+0.04 = 4.00$.\n$$SE_2 = \\sqrt{\\frac{4.00}{3}} \\approx 1.155$$\nModel 1 is clearly superior (higher $R^2$: $98.8\\%$ vs $87.8\\%$, and much smaller $SE$: $0.365$ vs $1.155$)."
        },
        {
          label: "Step 4: Coefficient Standard Errors & $t$-Test (Model 1)",
          content: "$$SE(\\hat{\\beta}_1) = \\frac{0.365}{\\sqrt{10}} \\approx 0.1154, \\qquad SE(\\hat{\\beta}_0) = 0.365\\sqrt{\\frac{1}{5} + \\frac{3^2}{10}} = 0.365\\sqrt{1.1} \\approx 0.383$$\nFor $H_0: \\beta_1 = 0$ vs $H_a: \\beta_1 \\neq 0$:\n$$t = \\frac{\\hat{\\beta}_1}{SE(\\hat{\\beta}_1)} = \\frac{1.8}{0.1154} \\approx 15.60$$\nSince $|t| = 15.60 > t_{\\text{crit}} = 3.182$, we **reject $H_0$**: distance has a highly significant linear effect on response time."
        },
        {
          label: "Step 5: 95% Confidence Intervals & ANOVA $F$-Test",
          content: "- **95% CI for $\\beta_0$**: $-0.2 \\pm 3.182(0.383) = -0.2 \\pm 1.22 = (-1.42,\\, 1.02)$ (contains $0 \\implies$ intercept not significant).\n- **95% CI for $\\beta_1$**: $1.8 \\pm 3.182(0.1154) = 1.8 \\pm 0.367 = (1.43,\\, 2.17)$ (entirely positive $\\implies$ slope significantly positive).\n- **ANOVA $F$-Test** ($k=1, n-k-1=3$): $MSR = 32.4/1 = 32.4$, $MSE = 0.40/3 \\approx 0.1333$, so:\n$$F = \\frac{32.4}{0.40/3} = 243.0 \\quad (\\text{or } 243.60 \\text{ using rounded } MSE = 0.133)$$\nSince $F = 243.0 > F_{\\text{crit}}(1,3) = 10.13$, we **reject $H_0$**: the overall regression model is statistically significant."
        }
      ],
      finalAnswer: "$\\hat{y} = -0.2 + 1.8x$; $R^2 = 98.8\\%$; $SE = 0.365$; $SE(\\hat{\\beta}_1) = 0.1154$; $t = 15.60 > 3.182$ (significant); $95\\%\\,CI(\\beta_1) = (1.43, 2.17)$; $F = 243.0 > 10.13$ (significant).",
      commonMistakes: [
        "Using $n = 5$ instead of $df = n - 2 = 3$ when dividing $SSE$ or looking up $t_{\\text{crit}}$.",
        "Rounding intermediate $SE$ too aggressively (note that in Ch 4, rounding $MSE = 0.133$ yields $F = 243.60$, while exact $0.4/3$ yields $F = 243.0 = t^2$)."
      ],
      markingTip: "Show the deviation table explicitly and verify $\\sum(x-\\bar{x})=0$ and $\\sum(y-\\bar{y})=0$ before plugging into $\\hat{\\beta}_1$."
    },
    {
      id: "mr-w6",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-3",
      source: "MR - Section 2.pdf (Q1) & MR - Section 3.pdf (Q1)",
      title: "Worked Section 2 & Section 3 SLR Evaluation, $t$-Test & 95% Confidence Intervals",
      statement: "Part A (Section 2): Suspicious logins $X = [10, 20, 30, 40, 50]$, risk score $Y = [20, 30, 35, 50, 55]$. Find $\\hat{y}$, $R^2$, $SE$, $SE(\\hat{\\beta}_1)$, and $SE(\\hat{\\beta}_0)$. Part B (Section 3): Suspicious logins $X = [1, 2, 3, 4, 5]$, cyberattack risk $Y = [2, 4.1, 6.2, 7.8, 9.9]$. Find $\\hat{y}$, $SE$, $SE(\\hat{\\beta}_1)$, $SE(\\hat{\\beta}_0)$, $t$-test for $\\beta_1$, residuals, and 95% CIs ($t_{3,0.025} = 3.182$).",
      prerequisites: [
        "$\\hat{\\beta}_1 = S_{xy}/S_{xx}$, $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$",
        "$SE = \\sqrt{SSE/(n-2)}$, $SE(\\hat{\\beta}_1) = SE/\\sqrt{S_{xx}}$, $SE(\\hat{\\beta}_0) = SE\\sqrt{\\frac{1}{n} + \\frac{\\bar{x}^2}{S_{xx}}}$"
      ],
      steps: [
        {
          label: "Step 1 (Part A — Section 2): Fit OLS line & compute $R^2$",
          content: "$\\bar{x} = 30$, $\\bar{y} = 38$.\n$S_{xx} = (-20)^2 + (-10)^2 + 0 + 10^2 + 20^2 = 1000$.\n$S_{xy} = (-20)(-18) + (-10)(-8) + 0 + (10)(12) + (20)(17) = 360 + 80 + 0 + 120 + 340 = 900$.\n$$\\hat{\\beta}_1 = \\frac{900}{1000} = 0.9, \\qquad \\hat{\\beta}_0 = 38 - 0.9(30) = 11 \\implies \\hat{y} = 11 + 0.9x$$\nPredicted values $\\hat{y} = (20, 29, 38, 47, 56)$:\n$$SSR = (20-38)^2 + (29-38)^2 + 0^2 + (47-38)^2 + (56-38)^2 = 810$$\n$$SST = (-18)^2 + (-8)^2 + (-3)^2 + 12^2 + 17^2 = 830 \\implies R^2 = \\frac{810}{830} = 0.9759 \\;(97.59\\%)$$"
        },
        {
          label: "Step 2 (Part A — Section 2): Standard Errors",
          content: "$SSE = (20-20)^2 + (30-29)^2 + (35-38)^2 + (50-47)^2 + (55-56)^2 = 0 + 1 + 9 + 9 + 1 = 20$.\n$$SE = \\sqrt{\\frac{20}{5-2}} = \\sqrt{\\frac{20}{3}} \\approx 2.582$$\n$$SE(\\hat{\\beta}_1) = \\frac{2.582}{\\sqrt{1000}} \\approx 0.0816, \\qquad SE(\\hat{\\beta}_0) = 2.582\\sqrt{\\frac{1}{5} + \\frac{30^2}{1000}} = 2.582\\sqrt{1.1} \\approx 2.708$$"
        },
        {
          label: "Step 3 (Part B — Section 3): Fit OLS line, Residuals & Standard Errors",
          content: "$\\bar{x} = 3$, $\\bar{y} = 6.0$, $S_{xx} = 10$, $S_{xy} = (-2)(-4) + (-1)(-1.9) + 0 + (1)(1.8) + (2)(3.9) = 19.5$.\n$$\\hat{\\beta}_1 = \\frac{19.5}{10} = 1.95, \\qquad \\hat{\\beta}_0 = 6.0 - 1.95(3) = 0.15 \\implies \\hat{y} = 0.15 + 1.95x$$\nPredicted $\\hat{y} = (2.10, 4.05, 6.00, 7.95, 9.90)$; residuals $e = y - \\hat{y} = (-0.10, 0.05, 0.20, -0.15, 0)$ (randomly scattered around $0$ $\\implies$ good model behavior).\n$$SSE = (-0.1)^2 + 0.05^2 + 0.2^2 + (-0.15)^2 + 0^2 = 0.075$$\n$$SE = \\sqrt{\\frac{0.075}{3}} = \\sqrt{0.025} \\approx 0.1581, \\quad SE(\\hat{\\beta}_1) = \\frac{0.1581}{\\sqrt{10}} = 0.0500, \\quad SE(\\hat{\\beta}_0) = 0.1581\\sqrt{\\frac{1}{5} + \\frac{9}{10}} = 0.1658$$"
        },
        {
          label: "Step 4 (Part B — Section 3): $t$-Test & 95% Confidence Intervals",
          content: "- **Slope $t$-test**: $t_1 = \\frac{1.95}{0.05} = 39.00$. Since $|t_1| = 39.00 > 3.182$, reject $H_0$: slope is highly significant.\n- **95% CI for $\\beta_0$**: $0.15 \\pm 3.182(0.1658) = 0.15 \\pm 0.528 = (-0.38,\\, 0.68)$ (includes $0 \\implies$ intercept not significant).\n- **95% CI for $\\beta_1$**: $1.95 \\pm 3.182(0.0500) = 1.95 \\pm 0.159 = (1.79,\\, 2.11)$ (entirely positive $\\implies$ significant positive slope)."
        }
      ],
      finalAnswer: "Part A: $\\hat{y} = 11 + 0.9x$, $R^2 = 97.59\\%$, $SE = 2.582$, $SE(\\hat{\\beta}_1) = 0.0816$, $SE(\\hat{\\beta}_0) = 2.708$. Part B: $\\hat{y} = 0.15 + 1.95x$, $SE = 0.1581$, $t_1 = 39.0 > 3.182$, $CI(\\beta_1) = (1.79, 2.11)$.",
      commonMistakes: [
        "In Section 2, watch out for the PDF typo writing $900/100 = 0.9$ — the actual denominator is $S_{xx} = 1000$, giving $900/1000 = 0.9$!",
        "Forgetting to check $\\sum e_i = -0.10 + 0.05 + 0.20 - 0.15 + 0 = 0$ as a sanity check on residuals."
      ],
      markingTip: "Whenever $SSE$ is small, keep 4 decimal places in $SE$ and $SE(\\hat{\\beta}_j)$ so $t$ and the CI endpoints stay exact."
    },
    {
      id: "mr-w7",
      kind: "derivation",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "MR - Lecture 5.pdf (pp. 3–4)",
      title: "Matrix Derivation of Multiple Linear Regression Normal Equations & OLS Estimator",
      statement: "Consider the Multiple Linear Regression model in matrix form $\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$, where $\\mathbf{Y} \\in \\mathbb{R}^{n\\times 1}$, $\\mathbf{X} \\in \\mathbb{R}^{n\\times(k+1)}$ has full column rank, and $\\boldsymbol{\\beta} \\in \\mathbb{R}^{(k+1)\\times 1}$. Derive the normal equations $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$ and the closed-form OLS estimator $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$.",
      prerequisites: [
        "Transpose of a product: $(AB)^T = B^T A^T$",
        "Scalar transpose invariance: for a $1\\times 1$ scalar $c$, $c^T = c$",
        "Matrix calculus: $\\frac{\\partial (\\mathbf{a}^T\\boldsymbol{\\beta})}{\\partial \\boldsymbol{\\beta}} = \\mathbf{a}$ and $\\frac{\\partial (\\boldsymbol{\\beta}^T \\mathbf{A} \\boldsymbol{\\beta})}{\\partial \\boldsymbol{\\beta}} = 2\\mathbf{A}\\boldsymbol{\\beta}$ for symmetric $\\mathbf{A}$"
      ],
      steps: [
        {
          label: "Step 1: Write the residual sum of squares in matrix form",
          content: "The error vector is $\\boldsymbol{\\varepsilon} = \\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta}$. The least-squares objective is:\n$$S(\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\varepsilon_i^2 = \\boldsymbol{\\varepsilon}^T\\boldsymbol{\\varepsilon} = (\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta})^T(\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta})$$"
        },
        {
          label: "Step 2: Expand the quadratic form",
          content: "$$S(\\boldsymbol{\\beta}) = (\\mathbf{Y}^T - \\boldsymbol{\\beta}^T\\mathbf{X}^T)(\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta}) = \\mathbf{Y}^T\\mathbf{Y} - \\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta} - \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y} + \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta}$$\nSince $\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta}$ is a $1\\times 1$ scalar, it equals its own transpose $(\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta})^T = \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y}$. Combining the two middle terms:\n$$S(\\boldsymbol{\\beta}) = \\mathbf{Y}^T\\mathbf{Y} - 2\\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y} + \\boldsymbol{\\beta}^T(\\mathbf{X}^T\\mathbf{X})\\boldsymbol{\\beta}$$"
        },
        {
          label: "Step 3: Differentiate with respect to $\\boldsymbol{\\beta}$ and set to zero",
          content: "Noting that $\\mathbf{X}^T\\mathbf{X}$ is symmetric ($(\\mathbf{X}^T\\mathbf{X})^T = \\mathbf{X}^T\\mathbf{X}$), take the gradient at $\\boldsymbol{\\beta} = \\hat{\\boldsymbol{\\beta}}$:\n$$\\frac{\\partial S}{\\partial \\boldsymbol{\\beta}}\\bigg|_{\\hat{\\boldsymbol{\\beta}}} = -2\\mathbf{X}^T\\mathbf{Y} + 2(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{0}$$"
        },
        {
          label: "Step 4: Obtain the Normal Equations & solve for $\\hat{\\boldsymbol{\\beta}}$",
          content: "Divide by $2$ and rearrange to obtain the **Matrix Normal Equations**:\n$$(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$$\nAssuming $\\mathbf{X}^T\\mathbf{X}$ is non-singular ($\\det(\\mathbf{X}^T\\mathbf{X}) \\neq 0$), left-multiply both sides by $(\\mathbf{X}^T\\mathbf{X})^{-1}$:\n$$\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$$\n(Second-order check: the Hessian $\\frac{\\partial^2 S}{\\partial \\boldsymbol{\\beta}\\,\\partial\\boldsymbol{\\beta}^T} = 2\\mathbf{X}^T\\mathbf{X}$ is positive definite, confirming a unique global minimum.)"
        }
      ],
      finalAnswer: "$$(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y} \\implies \\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$$",
      commonMistakes: [
        "Writing $(\\mathbf{X}^T\\mathbf{X})^{-1} = \\mathbf{X}^{-1}(\\mathbf{X}^T)^{-1}$ for non-square $\\mathbf{X}$ (invalid when $n \\neq k+1$ because rectangular matrices have no inverse!).",
        "Right-multiplying instead of left-multiplying by $(\\mathbf{X}^T\\mathbf{X})^{-1}$."
      ],
      markingTip: "Explicitly state why $\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta} = \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y}$ (scalar equals its transpose) and state the invertibility condition $\\det(\\mathbf{X}^T\\mathbf{X}) \\neq 0$."
    },
    {
      id: "mr-w8",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-5",
      source: "MR - Lecture 5.pdf (Example 4) & MR - Section 4.pdf (Q1)",
      title: "Hand Matrix Calculation of MLR: Inverse Method vs Normal Equations",
      statement: "Part A (Lecture 5 Ex 4): Given 3 cybersecurity observations $(X_1, X_2, Y) \\in \\{(1,0,5), (0,1,6), (1,1,9)\\}$, compute $\\hat{\\boldsymbol{\\beta}}$ via both $(\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$ and normal equations. Part B (Section 4 Q1): Repeat for $(X_1, X_2, Y) \\in \\{(1,1,6), (2,1,8), (3,2,13)\\}$.",
      prerequisites: [
        "Design matrix $\\mathbf{X}$ has column 1 = all $1$s",
        "Normal equations: $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$"
      ],
      steps: [
        {
          label: "Step 1 (Part A): Build $\\mathbf{X}$, $\\mathbf{Y}$, $\\mathbf{X}^T\\mathbf{X}$, and $\\mathbf{X}^T\\mathbf{Y}$",
          content: "$$\\mathbf{X} = \\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}, \\quad \\mathbf{Y} = \\begin{bmatrix} 5 \\\\ 6 \\\\ 9 \\end{bmatrix}$$\n$$\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 3 & 2 & 2 \\\\ 2 & 2 & 1 \\\\ 2 & 1 & 2 \\end{bmatrix}, \\qquad \\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 20 \\\\ 14 \\\\ 15 \\end{bmatrix}$$"
        },
        {
          label: "Step 2 (Part A): Invert $\\mathbf{X}^T\\mathbf{X}$ & solve for $\\hat{\\boldsymbol{\\beta}}$",
          content: "Compute $\\det(\\mathbf{X}^T\\mathbf{X}) = 3(4-1) - 2(4-2) + 2(2-4) = 9 - 4 - 4 = 1$. Using the adjugate:\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} 3 & -2 & -2 \\\\ -2 & 2 & 1 \\\\ -2 & 1 & 2 \\end{bmatrix}$$\n$$\\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} 3 & -2 & -2 \\\\ -2 & 2 & 1 \\\\ -2 & 1 & 2 \\end{bmatrix}\\begin{bmatrix} 20 \\\\ 14 \\\\ 15 \\end{bmatrix} = \\begin{bmatrix} 60 - 28 - 30 \\\\ -40 + 28 + 15 \\\\ -40 + 14 + 30 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\\\ 4 \\end{bmatrix}$$\nEquivalently, solving normal equations $3\\hat{\\beta}_0+2\\hat{\\beta}_1+2\\hat{\\beta}_2=20$, $2\\hat{\\beta}_0+2\\hat{\\beta}_1+\\hat{\\beta}_2=14$, $2\\hat{\\beta}_0+\\hat{\\beta}_1+2\\hat{\\beta}_2=15$ gives $\\hat{Y} = 2 + 3X_1 + 4X_2$."
        },
        {
          label: "Step 3 (Part B — Section 4 Q1): Build $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$",
          content: "$$\\mathbf{X} = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 3 & 2 \\end{bmatrix}, \\quad \\mathbf{Y} = \\begin{bmatrix} 6 \\\\ 8 \\\\ 13 \\end{bmatrix} \\implies \\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 3 & 6 & 4 \\\\ 6 & 14 & 9 \\\\ 4 & 9 & 6 \\end{bmatrix}, \\quad \\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 27 \\\\ 61 \\\\ 40 \\end{bmatrix}$$"
        },
        {
          label: "Step 4 (Part B — Section 4 Q1): Invert & multiply",
          content: "$\\det(\\mathbf{X}^T\\mathbf{X}) = 3(84-81) - 6(36-36) + 4(54-56) = 9 - 0 - 8 = 1$.\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} 3 & 0 & -2 \\\\ 0 & 2 & -3 \\\\ -2 & -3 & 6 \\end{bmatrix} \\implies \\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} 3 & 0 & -2 \\\\ 0 & 2 & -3 \\\\ -2 & -3 & 6 \\end{bmatrix}\\begin{bmatrix} 27 \\\\ 61 \\\\ 40 \\end{bmatrix} = \\begin{bmatrix} 81 - 80 \\\\ 122 - 120 \\\\ -54 - 183 + 240 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$$\nFitted model: $\\hat{Y} = 1 + 2X_1 + 3X_2$."
        }
      ],
      finalAnswer: "Part A: $\\hat{Y} = 2 + 3X_1 + 4X_2$. Part B: $\\hat{Y} = 1 + 2X_1 + 3X_2$. (Note: with $n = 3$ and $3$ parameters, residuals are identically $0$.)",
      commonMistakes: [
        "Missing the alternating cofactor checkerboard signs $(+, -, +;\\; -, +, -;\\; +, -, +)$ when computing the adjugate.",
        "Leaving out the column of $1$s in $\\mathbf{X}$."
      ],
      markingTip: "Always plug your final $\\hat{\\boldsymbol{\\beta}}$ back into the first row of $\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{Y}$ (for $n=3$) or $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$ to confirm 100% accuracy."
    },
    {
      id: "mr-w9",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-5",
      source: "MR - Lecture 5.pdf (Exercise Q6) & MR - Section 4.pdf (Q2)",
      title: "Computing $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$ Directly from Summary Matrices",
      statement: "Given $\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 4 & 10 & 6 \\\\ 10 & 30 & 18 \\\\ 6 & 18 & 15 \\end{bmatrix}$ and $\\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 20 \\\\ 52 \\\\ 33 \\end{bmatrix}$, compute $(\\mathbf{X}^T\\mathbf{X})^{-1}$ and find the multiple linear regression equation $\\hat{Y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_1 + \\hat{\\beta}_2 X_2$.",
      prerequisites: [
        "$3\\times 3$ determinant and cofactor/adjugate method",
        "Symmetry of $\\mathbf{X}^T\\mathbf{X}$ implies symmetry of $(\\mathbf{X}^T\\mathbf{X})^{-1}$"
      ],
      steps: [
        {
          label: "Step 1: Compute the determinant of $\\mathbf{A} = \\mathbf{X}^T\\mathbf{X}$",
          content: "Expand along the first row:\n$$\\det(\\mathbf{A}) = 4(30\\cdot 15 - 18\\cdot 18) - 10(10\\cdot 15 - 18\\cdot 6) + 6(10\\cdot 18 - 30\\cdot 6)$$\n$$= 4(450 - 324) - 10(150 - 108) + 6(180 - 180) = 4(126) - 10(42) + 0 = 504 - 420 = 84$$\nSince $\\det(\\mathbf{A}) = 84 \\neq 0$, the inverse exists."
        },
        {
          label: "Step 2: Compute the cofactor matrix (and adjugate)",
          content: "Because $\\mathbf{A}$ is symmetric, we compute the 6 upper-triangular cofactors:\n- $C_{11} = +(450 - 324) = 126$\n- $C_{12} = -(150 - 108) = -42 = C_{21}$\n- $C_{13} = +(180 - 180) = 0 = C_{31}$\n- $C_{22} = +(4\\cdot 15 - 6\\cdot 6) = 60 - 36 = 24$\n- $C_{23} = -(4\\cdot 18 - 10\\cdot 6) = -(72 - 60) = -12 = C_{32}$\n- $C_{33} = +(4\\cdot 30 - 10\\cdot 10) = 120 - 100 = 20$"
        },
        {
          label: "Step 3: Divide adjugate by $\\det(\\mathbf{A}) = 84$",
          content: "$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\frac{1}{84}\\begin{bmatrix} 126 & -42 & 0 \\\\ -42 & 24 & -12 \\\\ 0 & -12 & 20 \\end{bmatrix} = \\begin{bmatrix} \\frac{3}{2} & -\\frac{1}{2} & 0 \\\\ -\\frac{1}{2} & \\frac{2}{7} & -\\frac{1}{7} \\\\ 0 & -\\frac{1}{7} & \\frac{5}{21} \\end{bmatrix}$$"
        },
        {
          label: "Step 4: Multiply $(\\mathbf{X}^T\\mathbf{X})^{-1}(\\mathbf{X}^T\\mathbf{Y})$",
          content: "$$\\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} \\frac{3}{2} & -\\frac{1}{2} & 0 \\\\ -\\frac{1}{2} & \\frac{2}{7} & -\\frac{1}{7} \\\\ 0 & -\\frac{1}{7} & \\frac{5}{21} \\end{bmatrix}\\begin{bmatrix} 20 \\\\ 52 \\\\ 33 \\end{bmatrix} = \\begin{bmatrix} 30 - 26 + 0 \\\\ -10 + \\frac{104}{7} - \\frac{33}{7} \\\\ 0 - \\frac{52}{7} + \\frac{165}{21} \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ -10 + \\frac{71}{7} \\\\ \\frac{-156 + 165}{21} \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ \\frac{1}{7} \\\\ \\frac{3}{7} \\end{bmatrix}$$"
        }
      ],
      finalAnswer: "$$\\hat{\\beta}_0 = 4, \\quad \\hat{\\beta}_1 = \\frac{1}{7}, \\quad \\hat{\\beta}_2 = \\frac{3}{7} \\implies \\hat{Y} = 4 + \\frac{1}{7}X_1 + \\frac{3}{7}X_2$$",
      commonMistakes: [
        "Converting fractions like $2/7$ and $5/21$ to rounded decimals too early, which corrupts the final subtraction $-10 + 71/7 = 1/7$.",
        "Sign error on $C_{23} = -(72 - 60) = -12$."
      ],
      markingTip: "Keep exact fractions until the very last line — notice how $165/21 - 156/21 = 9/21$ simplifies cleanly to $3/7$!"
    },
    {
      id: "mr-w10",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "MR - Lecture 6.pdf (Example 1, pp. 2–5)",
      title: "Matrix-Based Standard Errors & Individual $t$-Tests in Multiple Regression",
      statement: "For $n = 4$ student observations with Study Hours ($X_1$) and Attendance ($X_2$) predicting Performance ($Y$): $(1,2,5.2)$, $(2,1,6.8)$, $(3,3,9.1)$, $(4,2,11.5)$, given $\\hat{\\boldsymbol{\\beta}} = [2.7,\\; 2.1,\\; 0.1]^T$, compute the residuals, $RSS$, residual variance $\\hat{\\sigma}^2$, $(\\mathbf{X}^T\\mathbf{X})^{-1}$ diagonal entries, $SE(\\hat{\\beta}_j)$, and individual $t$-tests at $\\alpha = 0.05$ ($t_{1, 0.025} = 12.706$).",
      prerequisites: [
        "$df_{\\text{res}} = n - p - 1 = 4 - 2 - 1 = 1$",
        "$\\hat{\\sigma}^2 = \\frac{RSS}{n - p - 1}$",
        "$SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 [(\\mathbf{X}^T\\mathbf{X})^{-1}]_{jj}}$, $t_j = \\frac{\\hat{\\beta}_j}{SE(\\hat{\\beta}_j)}$"
      ],
      steps: [
        {
          label: "Step 1: Compute fitted values $\\hat{Y}$, residuals $e_i$, $RSS$, and $\\hat{\\sigma}^2$",
          content: "Using $\\hat{Y} = 2.7 + 2.1X_1 + 0.1X_2$:\n- Obs 1: $\\hat{y}_1 = 2.7 + 2.1(1) + 0.1(2) = 5.0 \\implies e_1 = 5.2 - 5.0 = 0.2$\n- Obs 2: $\\hat{y}_2 = 2.7 + 2.1(2) + 0.1(1) = 7.0 \\implies e_2 = 6.8 - 7.0 = -0.2$\n- Obs 3: $\\hat{y}_3 = 2.7 + 2.1(3) + 0.1(3) = 9.3 \\implies e_3 = 9.1 - 9.3 = -0.2$\n- Obs 4: $\\hat{y}_4 = 2.7 + 2.1(4) + 0.1(2) = 11.3 \\implies e_4 = 11.5 - 11.3 = 0.2$\n$$RSS = (0.2)^2 + (-0.2)^2 + (-0.2)^2 + (0.2)^2 = 0.16$$\n$$df_{\\text{res}} = 4 - 2 - 1 = 1 \\implies \\hat{\\sigma}^2 = \\frac{0.16}{1} = 0.16$$"
        },
        {
          label: "Step 2: Compute $\\mathbf{X}^T\\mathbf{X}$ and $(\\mathbf{X}^T\\mathbf{X})^{-1}$",
          content: "$$\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 4 & 10 & 8 \\\\ 10 & 30 & 21 \\\\ 8 & 21 & 18 \\end{bmatrix}, \\qquad \\det(\\mathbf{X}^T\\mathbf{X}) = 36$$\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} 2.75 & -\\frac{1}{3} & -\\frac{5}{6} \\\\ -\\frac{1}{3} & \\frac{2}{9} & -\\frac{1}{9} \\\\ -\\frac{5}{6} & -\\frac{1}{9} & \\frac{5}{9} \\end{bmatrix}$$\nExtract the diagonal entries: $[(\\mathbf{X}^T\\mathbf{X})^{-1}]_{00} = 2.75$, $[(\\mathbf{X}^T\\mathbf{X})^{-1}]_{11} = \\frac{2}{9}$, $[(\\mathbf{X}^T\\mathbf{X})^{-1}]_{22} = \\frac{5}{9}$."
        },
        {
          label: "Step 3: Compute Coefficient Standard Errors $SE(\\hat{\\beta}_j)$",
          content: "$$SE(\\hat{\\beta}_0) = \\sqrt{0.16 \\times 2.75} = \\sqrt{0.44} \\approx 0.6633$$\n$$SE(\\hat{\\beta}_1) = \\sqrt{0.16 \\times \\frac{2}{9}} = \\frac{0.4\\sqrt{2}}{3} \\approx 0.1886$$\n$$SE(\\hat{\\beta}_2) = \\sqrt{0.16 \\times \\frac{5}{9}} = \\frac{0.4\\sqrt{5}}{3} \\approx 0.2981$$"
        },
        {
          label: "Step 4: Compute $t$-Statistics & Compare to $t_{\\text{crit}} = 12.706$",
          content: "$$t_0 = \\frac{2.7}{0.6633} = 4.070, \\qquad t_1 = \\frac{2.1}{0.1886} = 11.137, \\qquad t_2 = \\frac{0.1}{0.2981} = 0.335$$\nDecision rule at $\\alpha = 0.05$ ($df = 1$, $t_{\\text{crit}} = 12.706$): Reject $H_0: \\beta_j = 0$ if $|t_j| > 12.706$.\nAll three satisfy $|t_j| < 12.706 \\implies$ **Fail to reject $H_0$ for all coefficients.** Even though $X_1$ has a strong numeric slope ($2.1$), $df = 1$ makes $t_{\\text{crit}} = 12.706$ extremely stringent!"
        }
      ],
      finalAnswer: "$\\hat{\\sigma}^2 = 0.16$; $SE = (0.6633, 0.1886, 0.2981)$; $t = (4.070, 11.137, 0.335)$; all $< 12.706 \\implies$ none statistically significant at $\\alpha = 0.05$ due to $df = 1$.",
      commonMistakes: [
        "Using $\\hat{\\sigma} = 0.4$ instead of $\\hat{\\sigma}^2 = 0.16$ inside the square root $\\sqrt{\\hat{\\sigma}^2 [(\\mathbf{X}^T\\mathbf{X})^{-1}]_{jj}}$.",
        "Using $df = n - 2 = 2$ instead of $df = n - p - 1 = 1$."
      ],
      markingTip: "Always explain WHY none are significant despite $t_1 = 11.14$: because $n = 4, p = 2 \\implies df = 1$ yields a very large $t_{\\text{crit}} = 12.706$."
    },
    {
      id: "mr-w11",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "MR - Lecture 6.pdf (Section D Exercise, pp. 11–12)",
      title: "Full Manual Matrix Regression & $t$-Tests (Lecture 6 Section D Problem)",
      statement: "Given $n = 4$ observations $(X_1, X_2, Y) \\in \\{(1,1,5.0),\\; (2,1,6.1),\\; (3,2,8.0),\\; (4,3,9.5)\\}$: (1) Construct $\\mathbf{X}$ and $\\mathbf{Y}$; (2) Compute $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$; (3) Find $\\hat{\\boldsymbol{\\beta}}$; (4) Compute residuals and $RSS$; (5) Compute $SE(\\hat{\\beta}_j)$ and $t_j$; (6) Test significance at $\\alpha = 0.05$ ($t_{\\text{crit}} = 12.706$).",
      prerequisites: [
        "$\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$",
        "$df_{\\text{res}} = 4 - 2 - 1 = 1$, $t_{1, 0.025} = 12.706$"
      ],
      steps: [
        {
          label: "Step 1: Construct $\\mathbf{X}$, $\\mathbf{Y}$ and compute $\\mathbf{X}^T\\mathbf{X}$, $\\mathbf{X}^T\\mathbf{Y}$",
          content: "$$\\mathbf{X} = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 3 & 2 \\\\ 1 & 4 & 3 \\end{bmatrix}, \\quad \\mathbf{Y} = \\begin{bmatrix} 5.0 \\\\ 6.1 \\\\ 8.0 \\\\ 9.5 \\end{bmatrix}$$\n$$\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 4 & 10 & 7 \\\\ 10 & 30 & 21 \\\\ 7 & 21 & 15 \\end{bmatrix}, \\qquad \\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 28.6 \\\\ 79.2 \\\\ 55.6 \\end{bmatrix}$$"
        },
        {
          label: "Step 2: Invert $\\mathbf{X}^T\\mathbf{X}$ and compute $\\hat{\\boldsymbol{\\beta}}$",
          content: "$\\det(\\mathbf{X}^T\\mathbf{X}) = 4(450 - 441) - 10(150 - 147) + 7(210 - 210) = 36 - 30 + 0 = 6$.\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\frac{1}{6}\\begin{bmatrix} 9 & -3 & 0 \\\\ -3 & 11 & -14 \\\\ 0 & -14 & 20 \\end{bmatrix} = \\begin{bmatrix} \\frac{3}{2} & -\\frac{1}{2} & 0 \\\\ -\\frac{1}{2} & \\frac{11}{6} & -\\frac{7}{3} \\\\ 0 & -\\frac{7}{3} & \\frac{10}{3} \\end{bmatrix}$$\n$$\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} \\frac{3}{2}(28.6) - \\frac{1}{2}(79.2) \\\\ -\\frac{1}{2}(28.6) + \\frac{11}{6}(79.2) - \\frac{7}{3}(55.6) \\\\ -\\frac{7}{3}(79.2) + \\frac{10}{3}(55.6) \\end{bmatrix} = \\begin{bmatrix} 3.3 \\\\ \\frac{7}{6} \\\\ \\frac{8}{15} \\end{bmatrix} \\approx \\begin{bmatrix} 3.3000 \\\\ 1.1667 \\\\ 0.5333 \\end{bmatrix}$$"
        },
        {
          label: "Step 3: Compute fitted values, residuals, $RSS$, and $\\hat{\\sigma}^2$",
          content: "Using $\\hat{Y} = 3.3 + \\frac{7}{6}X_1 + \\frac{8}{15}X_2$:\n- Obs 1: $\\hat{y}_1 = 5.0$, $e_1 = 0$\n- Obs 2: $\\hat{y}_2 = 6.1667$, $e_2 = -\\frac{1}{15} \\approx -0.0667$\n- Obs 3: $\\hat{y}_3 = 7.8667$, $e_3 = +\\frac{2}{15} \\approx +0.1333$\n- Obs 4: $\\hat{y}_4 = 9.5667$, $e_4 = -\\frac{1}{15} \\approx -0.0667$\n$$RSS = 0 + \\left(-\\frac{1}{15}\\right)^2 + \\left(\\frac{2}{15}\\right)^2 + \\left(-\\frac{1}{15}\\right)^2 = \\frac{6}{225} = \\frac{2}{75} \\approx 0.02667$$\nWith $df = 4 - 2 - 1 = 1$, $\\hat{\\sigma}^2 = \\frac{2}{75} \\approx 0.02667$."
        },
        {
          label: "Step 4: Compute Standard Errors, $t$-Values & Decisions",
          content: "$$SE(\\hat{\\beta}_0) = \\sqrt{\\frac{2}{75} \\cdot \\frac{3}{2}} = \\sqrt{\\frac{1}{25}} = 0.2000 \\implies t_0 = \\frac{3.3}{0.2} = 16.500$$\n$$SE(\\hat{\\beta}_1) = \\sqrt{\\frac{2}{75} \\cdot \\frac{11}{6}} = \\sqrt{\\frac{11}{225}} \\approx 0.2211 \\implies t_1 = \\frac{1.1667}{0.2211} = 5.276$$\n$$SE(\\hat{\\beta}_2) = \\sqrt{\\frac{2}{75} \\cdot \\frac{10}{3}} = \\sqrt{\\frac{4}{45}} \\approx 0.2981 \\implies t_2 = \\frac{0.5333}{0.2981} = 1.789$$\nComparing against $t_{\\text{crit}} = 12.706$: **Intercept** ($16.500 > 12.706$) is statistically significant; **$X_1$** ($5.276 < 12.706$) and **$X_2$** ($1.789 < 12.706$) are NOT statistically significant at $\\alpha = 0.05$."
        }
      ],
      finalAnswer: "$\\hat{Y} = 3.3 + 1.1667X_1 + 0.5333X_2$; $RSS = \\hat{\\sigma}^2 = 0.0267$; $t_0 = 16.50$ (significant), $t_1 = 5.28$ (not significant), $t_2 = 1.79$ (not significant) vs $t_{\\text{crit}} = 12.706$.",
      commonMistakes: [
        "Miscomputing the $(2,2)$ cofactor of $\\mathbf{X}^T\\mathbf{X}$: $4(15) - 7(7) = 60 - 49 = 11$.",
        "Rounding $\\hat{\\beta}_1 = 1.17$ and $\\hat{\\beta}_2 = 0.53$ before calculating residuals, which distorts $RSS = 0.0267$."
      ],
      markingTip: "Look how cleanly exact fractions work here: $\\frac{2}{75} \\times \\frac{3}{2} = \\frac{1}{25} \\Rightarrow SE(\\hat{\\beta}_0) = 0.2$ exactly!"
    },
    {
      id: "mr-w12",
      kind: "proof",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "MR - Lecture 7.pdf (pp. 1–6) & MR - Assignment 3 Solution.pdf (Q3)",
      title: "Partial (Nested) $F$-Test & Overall MLR $F$-Test: Derivation & Worked Applications",
      statement: "(a) Show how the Partial $F$-statistic $F = \\frac{(RSS_R - RSS_F)/q}{RSS_F/(n - p - 1)}$ generalizes the Overall $F$-test $F = \\frac{SSR/p}{SSE/(n - p - 1)}$. (b) Perform the overall $F$-test for the Lecture 7 student performance model ($n=4, k=2, \\hat{Y} = 2.7 + 2.1X_1 + 0.1X_2$, $F_{\\text{crit}}(2,1) = 199.5$). (c) Interpret the Assignment 3 Q3 nested ANOVA comparing `z ~ x` ($RSS_R = 1.08571, df_R = 4$) vs `z ~ x + y` ($RSS_F = 0.85921, df_F = 3$).",
      prerequisites: [
        "Full model has $p$ predictors ($df_F = n - p - 1$); Restricted model drops $q$ predictors ($df_R = n - p + q - 1$)",
        "$SST = SSR + SSE$ and $F_{\\text{crit}} = F(1-\\alpha, df_1, df_2)$"
      ],
      steps: [
        {
          label: "Step 1: Derive the Partial $F$-test & show it reduces to the Overall $F$-test",
          content: "Imposing $q$ linear zero-restrictions ($H_0$) increases the residual sum of squares from $RSS_F$ to $RSS_R \\ge RSS_F$ while adding $df_R - df_F = q$ degrees of freedom. The average extra unexplained sum of squares per restriction is $\\frac{RSS_R - RSS_F}{q}$, and the unbiased full-model error variance is $MSE_F = \\frac{RSS_F}{n - p - 1}$. Taking their ratio gives:\n$$F = \\frac{(RSS_R - RSS_F)/q}{RSS_F / (n - p - 1)} \\sim F(q,\\, n - p - 1)$$\n**Special case (Overall $F$-test):** Testing $H_0: \\beta_1 = \\dots = \\beta_p = 0$ sets $q = p$, so the restricted model is intercept-only ($\\hat{y}_i = \\bar{y}$), giving $RSS_R = \\sum(y_i - \\bar{y})^2 = SST$ and $RSS_F = SSE$. Thus $RSS_R - RSS_F = SST - SSE = SSR$, recovering:\n$$F = \\frac{SSR / p}{SSE / (n - p - 1)} = \\frac{MSR}{MSE}$$"
        },
        {
          label: "Step 2: Worked Overall $F$-Test (Lecture 7 pp. 5–6)",
          content: "For $n=4, k=2$, $Y = (5.2, 6.8, 9.1, 11.5)$ with $\\bar{Y} = 8.15$ and $\\hat{Y} = (5.0, 7.0, 9.3, 11.3)$:\n- $SSE = 4(0.2)^2 = 0.16$\n- $SST = (5.2-8.15)^2 + (6.8-8.15)^2 + (9.1-8.15)^2 + (11.5-8.15)^2 = 22.65$\n- $SSR = SST - SSE = 22.65 - 0.16 = 22.49$\n$$MSR = \\frac{22.49}{2} = 11.245, \\qquad MSE = \\frac{0.16}{4 - 2 - 1} = 0.16$$\n$$F = \\frac{11.245}{0.16} = 70.28$$\nSince $F = 70.28 < F_{\\text{crit}}(2, 1) = 199.5$, we **fail to reject $H_0$**: the multiple regression model is NOT statistically significant at $\\alpha = 0.05$."
        },
        {
          label: "Step 3: Worked Nested Partial $F$-Test (Assignment 3 Q3)",
          content: "Testing whether adding $y$ to `model1 <- lm(z ~ x)` improves prediction ($q = 4 - 3 = 1$, $df_F = 3$):\n$$F = \\frac{(1.08571 - 0.85921) / 1}{0.85921 / 3} = \\frac{0.22650}{0.28640} = 0.7909$$\nThe R output reports $p = 0.4393 > 0.05 \\implies$ **Fail to reject $H_0$**: adding predictor $y$ does not significantly improve the model."
        }
      ],
      finalAnswer: "Partial $F = \\frac{(RSS_R - RSS_F)/q}{RSS_F/(n-p-1)}$ reduces to $MSR/MSE$ when $q = p$. Lecture 7 overall $F = 70.28 < 199.5$ (not significant). Assignment 3 nested $F = 0.7909$ ($p = 0.4393$, not significant).",
      commonMistakes: [
        "Using $df_R$ instead of $df_F = n - p - 1$ in the denominator of the partial $F$-test.",
        "Confusing $q$ (number of tested/dropped predictors) with $p$ (total predictors in the full model)."
      ],
      markingTip: "Always state both degrees of freedom $(df_1, df_2)$ explicitly next to $F_{\\text{crit}}$, e.g., $F_{0.95}(2, 1) = 199.5$."
    }
  ],
  mcqs: [
    // --- Lec 1: Probability & Distributions (mr-q1 to mr-q6) ---
    {
      id: "mr-q1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (pp. 3–4)",
      question: "In an AI robotics experiment measuring battery consumed ($Y$) after a robot moves a programmed distance ($X$), what type of variable is the number of objects detected by the robot's vision system ($0, 1, 2, \\dots$)?",
      options: [
        "Discrete variable",
        "Continuous variable",
        "Error term",
        "Constant parameter"
      ],
      answerIndex: 0,
      explanation: "A discrete variable takes separate, countable integer values ($0, 1, 2, \\dots$), whereas a continuous variable can take any real value within a range (such as movement time $2.35$ s)."
    },
    {
      id: "mr-q2",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (p. 6)",
      question: "Two events $A$ and $B$ have $P(A) = 0.4$ and $P(B) = 0.5$. If $A$ and $B$ are mutually exclusive, what is $P(A \\cup B)$?",
      options: [
        "$0.20$",
        "$0.70$",
        "$0.90$",
        "$0.10$"
      ],
      answerIndex: 2,
      explanation: "For mutually exclusive events, $P(A \\cap B) = 0$, so $P(A \\cup B) = P(A) + P(B) = 0.4 + 0.5 = 0.90$."
    },
    {
      id: "mr-q3",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (p. 9)",
      question: "If random variable $X$ has $E[X] = 5$ and $\\text{Var}(X) = 4$, what are $E[3X + 2]$ and $\\text{Var}(3X + 2)$?",
      options: [
        "$E = 17$, $\\text{Var} = 14$",
        "$E = 17$, $\\text{Var} = 36$",
        "$E = 15$, $\\text{Var} = 12$",
        "$E = 17$, $\\text{Var} = 38$"
      ],
      answerIndex: 1,
      explanation: "$E[3X + 2] = 3E[X] + 2 = 3(5) + 2 = 17$, and $\\text{Var}(3X + 2) = 3^2\\text{Var}(X) = 9(4) = 36$ (the additive constant $+2$ contributes zero variance)."
    },
    {
      id: "mr-q4",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (p. 10)",
      question: "Which discrete probability distribution has the property that its mean and variance are both equal to its parameter $\\lambda$?",
      options: [
        "Binomial distribution",
        "Geometric distribution",
        "Poisson distribution",
        "Uniform distribution"
      ],
      answerIndex: 2,
      explanation: "For a Poisson random variable with PMF $P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$, both $E[X] = \\lambda$ and $\\text{Var}(X) = \\lambda$."
    },
    {
      id: "mr-q5",
      lectureId: "lec-1",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (pp. 15–19)",
      question: "Which statement accurately compares Student's $t$-distribution and the Standard Normal $N(0,1)$ distribution?",
      options: [
        "The $t$-distribution is more peaked at the center and has thinner tails than $N(0,1)$.",
        "The $t$-distribution is less peaked at the center, has heavier tails, and approaches $N(0,1)$ as degrees of freedom $\\nu$ increase.",
        "The $t$-distribution is strictly right-skewed and defined only for $t > 0$.",
        "The mean of the $t$-distribution equals $\\nu$ for all $\\nu \\ge 1$."
      ],
      answerIndex: 1,
      explanation: "Student's $t$-distribution is symmetric around $0$, less peaked at the center with higher/heavier tails than $N(0,1)$, has mean $0$ for $\\nu > 1$, and converges to $N(0,1)$ as $\\nu \\to \\infty$."
    },
    {
      id: "mr-q6",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (pp. 8, 12)",
      question: "For a continuous random variable $X$ uniformly distributed on $[a, b]$, what is $P(X = c)$ for any single point $c \\in [a, b]$?",
      options: [
        "$\\frac{1}{b - a}$",
        "$\\frac{c - a}{b - a}$",
        "$0$",
        "$1$"
      ],
      answerIndex: 2,
      explanation: "For any continuous random variable, the probability at a single exact point is always zero: $P(X = c) = \\int_c^c f(x)\\,dx = 0$."
    },

    // --- Lec 2 / Assg 1 / Sec 2: SLR & LSE (mr-q7 to mr-q12) ---
    {
      id: "mr-q7",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 2.pdf (p. 15) & Assignment 1 Solution",
      question: "In the simple linear regression model $y = \\beta_0 + \\beta_1 x + \\varepsilon$, what does $\\varepsilon$ represent?",
      options: [
        "The slope of the line",
        "The prediction value",
        "The error or noise term",
        "The independent variable"
      ],
      answerIndex: 2,
      explanation: "$\\varepsilon$ is the random error component capturing randomness or unexplained variation around the true regression line."
    },
    {
      id: "mr-q8",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 2.pdf (p. 16), Section 2 & Assignment 1",
      question: "In a simple linear regression model, the slope $\\beta_1$ indicates:",
      options: [
        "The average change in $Y$ when $X$ increases by one unit",
        "The average value of $Y$",
        "The random error in prediction",
        "The intercept value when $X = 0$"
      ],
      answerIndex: 0,
      explanation: "The slope $\\beta_1$ measures the expected change in the dependent variable $Y$ produced by a one-unit increase in the independent variable $X$."
    },
    {
      id: "mr-q9",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 2.pdf (p. 16), Section 2 & Assignment 1",
      question: "A scatter plot is primarily used to:",
      options: [
        "Compare variances across groups",
        "Visualize the relationship between two variables",
        "Compute $t$-tests directly",
        "Calculate matrix inverses"
      ],
      answerIndex: 1,
      explanation: "A scatter diagram plots $(x_i, y_i)$ pairs to visually inspect direction (positive/negative), linearity, and strength of the relationship."
    },
    {
      id: "mr-q10",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 2.pdf (pp. 8–10)",
      question: "Given $\\bar{x} = 50$, $\\bar{y} = 5.95$, $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = 230$, and $\\sum (x_i - \\bar{x})^2 = 2000$, what are the OLS estimates $\\hat{\\beta}_1$ and $\\hat{\\beta}_0$?",
      options: [
        "$\\hat{\\beta}_1 = 0.115,\\; \\hat{\\beta}_0 = 0.20$",
        "$\\hat{\\beta}_1 = 8.696,\\; \\hat{\\beta}_0 = -428.8$",
        "$\\hat{\\beta}_1 = 0.115,\\; \\hat{\\beta}_0 = 5.95$",
        "$\\hat{\\beta}_1 = 0.20,\\; \\hat{\\beta}_0 = 0.115$"
      ],
      answerIndex: 0,
      explanation: "$\\hat{\\beta}_1 = \\frac{230}{2000} = 0.115$, and $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x} = 5.95 - 0.115(50) = 5.95 - 5.75 = 0.20$ (Lecture 2 Example 4)."
    },
    {
      id: "mr-q11",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 2.pdf (p. 16), Section 2 & Assignment 1",
      question: "Which function is used to fit a linear regression model in R?",
      options: [
        "`lm()`",
        "`mean()`",
        "`cor()`",
        "`regress()`"
      ],
      answerIndex: 0,
      explanation: "`lm(y ~ x, data = dataset)` (Linear Model) is the standard base R function for fitting simple and multiple linear regression models."
    },
    {
      id: "mr-q12",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 2.pdf (pp. 7–9)",
      question: "Which of the following statements is ALWAYS guaranteed by the first OLS normal equation $n\\hat{\\beta}_0 + \\hat{\\beta}_1\\sum x_i = \\sum y_i$?",
      options: [
        "The regression line passes through the origin $(0, 0)$.",
        "The regression line passes through $(\\bar{x}, \\bar{y})$ and the residuals sum to zero ($\\sum e_i = 0$).",
        "The coefficient of determination $R^2$ equals $1$.",
        "The slope $\\hat{\\beta}_1$ is strictly positive."
      ],
      answerIndex: 1,
      explanation: "Dividing the first normal equation by $n$ gives $\\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1\\bar{x}$, meaning the line passes through $(\\bar{x}, \\bar{y})$, and equivalently $\\sum(y_i - \\hat{y}_i) = 0$."
    },

    // --- Lec 3 / Assg 2 / Sec 3: Model Evaluation (mr-q13 to mr-q21) ---
    {
      id: "mr-q13",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 16) & Assignment 2 Q1",
      question: "The $R^2$ value of a regression model equals $1$. What does this indicate?",
      options: [
        "Poor fit",
        "Perfect fit (all data points lie exactly on the regression line)",
        "Negative correlation",
        "Model error is high"
      ],
      answerIndex: 1,
      explanation: "$R^2 = 1 \\implies SSE = 0$, meaning 100% of the variation in $Y$ is explained by the model and all points lie exactly on the fitted line."
    },
    {
      id: "mr-q14",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 16) & Assignment 2 Q2",
      question: "Which of the following statements about the Standard Error ($SE$) of regression is TRUE?",
      options: [
        "$SE$ measures how spread out the residuals are around the regression line.",
        "$SE$ must always be zero.",
        "A larger $SE$ means a better model.",
        "$SE$ and $R^2$ are completely unrelated."
      ],
      answerIndex: 0,
      explanation: "$SE = \\sqrt{\\frac{\\sum(y_i - \\hat{y}_i)^2}{n-2}}$ measures the typical spread of residuals (prediction errors) around the fitted line; smaller $SE$ indicates a better fit."
    },
    {
      id: "mr-q15",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 16) & Assignment 2 Q3",
      question: "If a cybersecurity regression model has $R^2 = 0.95$, this means:",
      options: [
        "95% of the variation in $Y$ is explained by $X$.",
        "5% of the variation in $Y$ is explained by $X$.",
        "The slope of the regression line is $0.95$.",
        "The intercept of the regression line is $0.95$."
      ],
      answerIndex: 0,
      explanation: "$R^2 = SSR/SST = 0.95$ means 95% of the total variability in the dependent variable $Y$ is explained by the predictor $X$."
    },
    {
      id: "mr-q16",
      lectureId: "lec-3",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 3.pdf (p. 11)",
      question: "When inspecting `plot(model, which = 1)` (Residuals vs Fitted), you notice the vertical spread of residuals steadily widens from left to right in a funnel shape. What assumption is violated?",
      options: [
        "Normality of $X$",
        "Homoscedasticity (constant error variance) — heteroscedasticity is present",
        "Zero mean of predictors",
        "Sample size requirement $n > 2$"
      ],
      answerIndex: 1,
      explanation: "A widening or narrowing funnel pattern in residuals indicates that $\\text{Var}(\\varepsilon_i)$ changes with $X$ or $\\hat{Y}$, which is heteroscedasticity (violation of homoscedasticity)."
    },
    {
      id: "mr-q17",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 16), Section 3 & Assignment 2 Q4",
      question: "A low Standard Error ($SE$) indicates that:",
      options: [
        "Predictions are close to actual observed values.",
        "The model necessarily overfits.",
        "The underlying data are non-linear.",
        "$R^2$ must be low."
      ],
      answerIndex: 0,
      explanation: "Because $SE = \\sqrt{SSE/(n-2)}$ measures average residual size, a small $SE$ means predicted values closely match actual observed values."
    },
    {
      id: "mr-q18",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 16–17) & Assignment 2 Q6",
      question: "The $t$-test for the slope coefficient $\\beta_1$ in simple linear regression helps to determine:",
      options: [
        "Whether $R^2 = 1$",
        "Whether $X$ has a statistically significant linear effect on $Y$",
        "Whether residuals are mutually independent",
        "The sample mean of $Y$"
      ],
      answerIndex: 1,
      explanation: "The slope $t$-test tests $H_0: \\beta_1 = 0$ vs $H_a: \\beta_1 \\neq 0$, determining whether $X$ significantly affects $Y$."
    },
    {
      id: "mr-q19",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 17) & Assignment 2 Q7",
      question: "In regression applied to robotics, a low $R^2$ means:",
      options: [
        "The robot's prediction model explains very little of the output variation.",
        "The robot perfectly predicts its target.",
        "The battery efficiency is 100%.",
        "The residuals are identically zero."
      ],
      answerIndex: 0,
      explanation: "A low $R^2$ means $SSR$ is small relative to $SST$, so the predictor explains only a small fraction of output variability."
    },
    {
      id: "mr-q20",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 15) & Assignment 2",
      question: "In R, which command extracts the Residual Standard Error ($SE$) from a fitted model object named `model`?",
      options: [
        "`summary(model)$r.squared`",
        "`summary(model)$sigma`",
        "`coef(model)$se`",
        "`anova(model)$error`"
      ],
      answerIndex: 1,
      explanation: "In R, `summary(model)$sigma` extracts the residual standard error ($SE$), whereas `summary(model)$r.squared` extracts $R^2$."
    },
    {
      id: "mr-q21",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "MR - Revision.pdf (Q3) & Assignment 2",
      question: "Model 1 (`y ~ x1`) has $R^2 = 0.75$ and $SE = 2.9$, while Model 2 (`y ~ x1 + x2`) has $R^2 = 0.80$ and $SE = 3.5$. According to the course evaluation criterion, which model is better?",
      options: [
        "Model 2, because higher $R^2$ always guarantees a better model.",
        "Model 1, because it has a lower $SE$ (predictions are closer to actual values).",
        "Both models are identical in accuracy.",
        "Neither model can be evaluated without computing $\\bar{x}$."
      ],
      answerIndex: 1,
      explanation: "Model 1 is preferred because its lower Standard Error ($2.9 < 3.5$) indicates tighter predictions around the actual values despite Model 2's slightly higher raw $R^2$."
    },

    // --- Ch 4 / Assg 3 / Sec 3: CIs, t-tests, ANOVA (mr-q22 to mr-q32) ---
    {
      id: "mr-q22",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 18), Section 3 & Assignment 3 Q1",
      question: "A 95% confidence interval for a regression slope means:",
      options: [
        "The slope coefficient is 95% accurate.",
        "95% of future sample slopes will fall inside this exact interval.",
        "We are 95% confident that the true population slope lies inside the interval.",
        "The regression model has 95% prediction accuracy."
      ],
      answerIndex: 2,
      explanation: "A 95% confidence interval gives a plausible range of values constructed so that we are 95% confident it captures the true unknown parameter $\\beta_1$."
    },
    {
      id: "mr-q23",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 18) & Assignment 3 Q2",
      question: "The $t$-test for a regression coefficient tests whether:",
      options: [
        "The coefficient equals $1$.",
        "The coefficient is significantly different from zero.",
        "The model is overfitted.",
        "The $F$-statistic equals $0$."
      ],
      answerIndex: 1,
      explanation: "The standard coefficient $t$-test evaluates $H_0: \\beta_j = 0$ versus $H_1: \\beta_j \\neq 0$."
    },
    {
      id: "mr-q24",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 18) & Assignment 3 Q3",
      question: "In regression ANOVA, the overall $F$-test evaluates:",
      options: [
        "Whether each individual coefficient is significant separately.",
        "Whether the regression model as a whole explains a significant portion of the variation in $Y$.",
        "Whether the residuals follow a normal distribution.",
        "Whether predictors are correlated with each other."
      ],
      answerIndex: 1,
      explanation: "The ANOVA $F$-test tests $H_0: \\beta_1 = \\dots = \\beta_k = 0$ to assess overall model efficiency compared to using $\\bar{Y}$ alone."
    },
    {
      id: "mr-q25",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 18) & Assignment 3 Q4",
      question: "If the calculated $F$-value ($F_{\\text{calculated}}$) is greater than $F_{\\text{critical}}$, what is the decision?",
      options: [
        "Fail to reject the null hypothesis $H_0$.",
        "Reject the null hypothesis $H_0$ (model is statistically significant).",
        "Conclude the model has no predictive power.",
        "Conclude the slope must be negative."
      ],
      answerIndex: 1,
      explanation: "When $F_{\\text{calculated}} > F_{\\text{critical}}$ (or $p < 0.05$), we reject $H_0$ and conclude the regression model significantly explains variation in $Y$."
    },
    {
      id: "mr-q26",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19) & Assignment 3 Q5",
      question: "In simple linear regression, the Total Sum of Squares ($SST$) is equal to:",
      options: [
        "$SSR - SSE$",
        "$SSR + SSE$",
        "$SSR / SSE$",
        "$SSE / SSR$"
      ],
      answerIndex: 1,
      explanation: "Total variation around the mean decomposes into explained variation plus unexplained variation: $SST = SSR + SSE$."
    },
    {
      id: "mr-q27",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19), Section 3 & Assignment 3 Q6",
      question: "If a 95% confidence interval for the slope $\\beta_1$ is $(0.5,\\, 1.2)$, which conclusion is correct?",
      options: [
        "The slope is not significant.",
        "The slope may be zero.",
        "The slope is significantly positive.",
        "The intercept is significant."
      ],
      answerIndex: 2,
      explanation: "Because $(0.5, 1.2)$ does not include $0$ and lies entirely above $0$, the slope is statistically significantly positive at the 5% level."
    },
    {
      id: "mr-q28",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19) & Assignment 3 Q7",
      question: "If $SSE$ is large relative to $SSR$, then the regression model:",
      options: [
        "Explains most of the variability in $Y$.",
        "Has poor explanatory power.",
        "Has a very high $R^2$.",
        "Must be statistically significant."
      ],
      answerIndex: 1,
      explanation: "Large $SSE$ relative to $SSR$ means most variation is unexplained, resulting in a low $R^2$ and low $F$-statistic (poor explanatory power)."
    },
    {
      id: "mr-q29",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19–20) & Assignment 3 Q8 & Q11",
      question: "A simple linear regression fitted to $n = 12$ observations has $SST = 200$ and $SSE = 50$. What are $R^2$ and the ANOVA $F$-statistic?",
      options: [
        "$R^2 = 0.25,\\; F = 3.33$",
        "$R^2 = 0.75,\\; F = 30.0$",
        "$R^2 = 0.75,\\; F = 3.0$",
        "$R^2 = 0.50,\\; F = 15.0$"
      ],
      answerIndex: 1,
      explanation: "$SSR = SST - SSE = 200 - 50 = 150$, so $R^2 = 150/200 = 0.75$. With $k = 1$ and $n - k - 1 = 10$, $MSR = 150/1 = 150$, $MSE = 50/10 = 5$, and $F = 150/5 = 30.0$."
    },
    {
      id: "mr-q30",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19) & Assignment 3 Q9",
      question: "If the calculated $F$-statistic is $0.85$ and $F_{\\text{critical}}$ is $3.96$ at $\\alpha = 0.05$, the conclusion is:",
      options: [
        "Reject $H_0$",
        "Fail to reject $H_0$",
        "The model is highly efficient",
        "At least one predictor is statistically significant"
      ],
      answerIndex: 1,
      explanation: "Since $F = 0.85 < F_{\\text{critical}} = 3.96$, we fail to reject $H_0$ — the model does not significantly explain variation in $Y$."
    },
    {
      id: "mr-q31",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19), Section 3 & Assignment 3 Q10",
      question: "When the 95% confidence interval for the intercept $\\beta_0$ includes $0$:",
      options: [
        "The entire regression model is invalid.",
        "The intercept is not significantly different from zero.",
        "The slope must also be insignificant.",
        "The ANOVA $F$-test will necessarily be insignificant."
      ],
      answerIndex: 1,
      explanation: "Including $0$ in the intercept CI simply means we cannot reject $H_0: \\beta_0 = 0$; the slope and overall model can still be highly significant (as in Example 1!)."
    },
    {
      id: "mr-q32",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 19), Section 3 & Assignment 3 Q8",
      question: "The $t$-statistic for testing $H_0: \\beta_k = 0$ is computed as:",
      options: [
        "$\\hat{\\beta}_k \\times SE(\\hat{\\beta}_k)$",
        "$SE(\\hat{\\beta}_k) / \\hat{\\beta}_k$",
        "$\\hat{\\beta}_k / SE(\\hat{\\beta}_k)$",
        "$\\hat{\\beta}_k + SE(\\hat{\\beta}_k)$"
      ],
      answerIndex: 2,
      explanation: "The $t$-statistic divides the estimated coefficient by its standard error: $t = \\frac{\\hat{\\beta}_k}{SE(\\hat{\\beta}_k)}$."
    },

    // --- Lec 5 & Lec 6: Multiple Regression & Matrix Inference (mr-q33 to mr-q39) ---
    {
      id: "mr-q33",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 5.pdf (pp. 4–5)",
      question: "In a multiple linear regression model with $n = 20$ observations and $p = 3$ predictors (plus intercept), what are the dimensions of the design matrix $\\mathbf{X}$ and the matrix $\\mathbf{X}^T\\mathbf{X}$?",
      options: [
        "$\\mathbf{X}$ is $20 \\times 3$, and $\\mathbf{X}^T\\mathbf{X}$ is $3 \\times 3$.",
        "$\\mathbf{X}$ is $20 \\times 4$, and $\\mathbf{X}^T\\mathbf{X}$ is $4 \\times 4$.",
        "$\\mathbf{X}$ is $4 \\times 20$, and $\\mathbf{X}^T\\mathbf{X}$ is $20 \\times 20$.",
        "$\\mathbf{X}$ is $20 \\times 4$, and $\\mathbf{X}^T\\mathbf{X}$ is $20 \\times 20$."
      ],
      answerIndex: 1,
      explanation: "Because $\\mathbf{X}$ includes a first column of $1$s for the intercept alongside $p = 3$ predictors, $\\mathbf{X}$ is $n \\times (p+1) = 20 \\times 4$, and $\\mathbf{X}^T\\mathbf{X}$ is $(p+1) \\times (p+1) = 4 \\times 4$."
    },
    {
      id: "mr-q34",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 5.pdf (pp. 4–5)",
      question: "In the cybersecurity MLR model $\\widehat{\\text{Risk}} = 2 + 0.30 X_1 + 0.09 X_2$ ($X_1$ = network traffic, $X_2$ = failed logins), what does $\\hat{\\beta}_1 = 0.30$ mean?",
      options: [
        "Increasing network traffic by 1 unit increases predicted cyber risk by $0.30$ units, holding failed login attempts constant.",
        "Increasing both $X_1$ and $X_2$ by 1 unit increases risk by $0.30$.",
        "Network traffic explains 30% of the variance in cyber risk.",
        "When $X_1 = 0$, the cyber risk score equals $0.30$."
      ],
      answerIndex: 0,
      explanation: "Each multiple regression coefficient $\\beta_j$ represents the expected change in $Y$ per 1-unit increase in $X_j$ while holding all other predictors fixed."
    },
    {
      id: "mr-q35",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 6.pdf (p. 10, Section A Q1)",
      question: "Which of the following is TRUE about multiple linear regression?",
      options: [
        "It models a response variable using one predictor only.",
        "It can include multiple predictors to explain variation in $Y$.",
        "It does not require any assumptions about residuals.",
        "It always guarantees statistical significance for all predictors."
      ],
      answerIndex: 1,
      explanation: "Multiple linear regression extends SLR to incorporate multiple predictors $X_1, \\dots, X_p$ simultaneously to explain and predict $Y$."
    },
    {
      id: "mr-q36",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "past",
      source: "MR - Lecture 6.pdf (p. 10, Section A Q2 & p. 3)",
      question: "In multiple linear regression with $n$ observations and $p$ predictors (excluding the intercept), what are the residual degrees of freedom and the formula for $SE(\\hat{\\beta}_j)$?",
      options: [
        "$df = n - 2$ and $SE(\\hat{\\beta}_j) = \\hat{\\sigma}^2 [(\\mathbf{X}^T\\mathbf{X})^{-1}]_{jj}$",
        "$df = n - p - 1$ and $SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 [(\\mathbf{X}^T\\mathbf{X})^{-1}]_{jj}}$",
        "$df = n - p$ and $SE(\\hat{\\beta}_j) = \\frac{\\hat{\\sigma}}{\\sqrt{n}}$",
        "$df = n - 1$ and $SE(\\hat{\\beta}_j) = \\sqrt{\\frac{RSS}{n - 1}}$"
      ],
      answerIndex: 1,
      explanation: "Estimating $p + 1$ parameters ($\\beta_0, \\beta_1, \\dots, \\beta_p$) leaves $df_{\\text{res}} = n - p - 1$, and $SE(\\hat{\\beta}_j)$ is the square root of $\\hat{\\sigma}^2$ times the $j$-th diagonal entry of $(\\mathbf{X}^T\\mathbf{X})^{-1}$."
    },
    {
      id: "mr-q37",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 6.pdf (p. 10, Section A Q4)",
      question: "Which function in R displays the regression coefficients, standard errors, $t$-values, and $p$-values for a fitted model?",
      options: [
        "`lm()`",
        "`summary()`",
        "`anova()`",
        "`predict()`"
      ],
      answerIndex: 1,
      explanation: "`summary(model)` outputs the full coefficient table (Estimate, Std. Error, t value, Pr(>|t|)), residual standard error, $R^2$, and overall $F$-statistic."
    },
    {
      id: "mr-q38",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 6.pdf (pp. 4–5)",
      question: "In an MLR with $n = 4$ and $p = 2$, $\\hat{\\sigma}^2 = 0.16$ and the diagonal entry $[(\\mathbf{X}^T\\mathbf{X})^{-1}]_{11} = \\frac{2}{9}$. What is $SE(\\hat{\\beta}_1)$?",
      options: [
        "$0.0356$",
        "$0.1886$",
        "$0.4000$",
        "$0.6633$"
      ],
      answerIndex: 1,
      explanation: "$SE(\\hat{\\beta}_1) = \\sqrt{0.16 \\times \\frac{2}{9}} = \\sqrt{0.03556} \\approx 0.1886$ (Lecture 6 Example 1)."
    },
    {
      id: "mr-q39",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "past",
      source: "MR - Lecture 6.pdf (p. 10, Section A Q3 & p. 11 Q5)",
      question: "Why does increasing the sample size $n$ improve the reliability of individual $t$-tests in multiple regression?",
      options: [
        "It decreases $df_{\\text{res}}$ and increases $t_{\\text{critical}}$.",
        "It increases $df_{\\text{res}} = n - p - 1$, lowers $t_{\\text{critical}}$, and reduces $SE(\\hat{\\beta}_j)$.",
        "It forces $RSS$ to become zero.",
        "It eliminates the need for an intercept $\\beta_0$."
      ],
      answerIndex: 1,
      explanation: "Larger $n$ increases residual degrees of freedom (lowering $t_{\\text{critical}}$) and shrinks coefficient standard errors, making it easier to detect genuine predictors."
    },

    // --- Lec 7: Joint F-Test & Prediction (mr-q40 to mr-q42) ---
    {
      id: "mr-q40",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 7.pdf (pp. 1, 4)",
      question: "In a full model with $n = 25$ observations and $p = 4$ predictors, you test $H_0: \\beta_3 = \\beta_4 = 0$ by comparing against a restricted model with only $X_1, X_2$. If $RSS_R = 50$ and $RSS_F = 40$, what is the partial $F$-statistic and its degrees of freedom?",
      options: [
        "$F = 2.50$ with $(df_1 = 2,\\; df_2 = 20)$",
        "$F = 5.00$ with $(df_1 = 2,\\; df_2 = 20)$",
        "$F = 2.50$ with $(df_1 = 4,\\; df_2 = 20)$",
        "$F = 2.75$ with $(df_1 = 2,\\; df_2 = 22)$"
      ],
      answerIndex: 0,
      explanation: "Here $q = 2$ and $n - p - 1 = 25 - 4 - 1 = 20$. Thus $F = \\frac{(50 - 40)/2}{40/20} = \\frac{5}{2} = 2.50$ with $(df_1 = 2, df_2 = 20)$."
    },
    {
      id: "mr-q41",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 7.pdf (p. 5)",
      question: "Using the fitted model $\\hat{Y} = 2.7 + 2.1X_1 + 0.1X_2$, what is the predicted student performance $\\hat{Y}_{\\text{new}}$ for $X_1 = 5$ study hours and $X_2 = 3$ attendance?",
      options: [
        "$13.2$",
        "$13.5$",
        "$10.8$",
        "$14.1$"
      ],
      answerIndex: 1,
      explanation: "$\\hat{Y}_{\\text{new}} = 2.7 + 2.1(5) + 0.1(3) = 2.7 + 10.5 + 0.3 = 13.5$."
    },
    {
      id: "mr-q42",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 7.pdf (pp. 4–6)",
      question: "Which R command correctly computes the critical value $F_{\\text{critical}}$ at $\\alpha = 0.05$ for testing $q = 2$ joint restrictions in a full model with $n = 15$ and $p = 3$ predictors?",
      options: [
        "`qf(0.975, 2, 11)`",
        "`qf(0.95, 2, 11)`",
        "`qf(0.95, 3, 12)`",
        "`qt(0.95, 11)`"
      ],
      answerIndex: 1,
      explanation: "The $F$-test is upper-tailed ($1 - \\alpha = 0.95$) with $df_1 = q = 2$ and $df_2 = n - p - 1 = 15 - 3 - 1 = 11$, so `qf(0.95, 2, 11)` is exact."
    }
  ],
  written: [
    {
      id: "mr-wr1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (pp. 3–8)",
      marks: 4,
      type: "short",
      question: "Distinguish between (a) Independent and Dependent variables, and (b) Discrete and Continuous random variables, stating the defining conditions of a discrete PMF versus a continuous PDF.",
      modelAnswer: "(a) Role in analysis:\n- **Independent Variable ($X$):** The predictor/input variable we control or observe to explain changes in $Y$ (e.g., training hours or distance programmed).\n- **Dependent Variable ($Y$):** The response/output variable we aim to predict (e.g., model accuracy or battery consumed).\n\n(b) Data type & distribution functions:\n- **Discrete variable:** Takes countable separate values (e.g., $0, 1, 2, \\dots$). Its PMF $f(x)$ satisfies: (1) $f(x) \\ge 0$, (2) $\\sum_x f(x) = 1$, and (3) $f(x) = P(X = x)$.\n- **Continuous variable:** Takes any value in an interval (e.g., response time). Its PDF $f(x)$ satisfies: (1) $f(x) \\ge 0$, (2) $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$, (3) $P(X = a) = 0$, and (4) $P(a < X < b) = \\int_a^b f(x)\\,dx$.",
      rubric: [
        "1 mark: Clear distinction between independent ($X$) and dependent ($Y$) variables with examples.",
        "1 mark: Clear distinction between discrete and continuous variables.",
        "2 marks: Exact mathematical conditions for both discrete PMF and continuous PDF (including $P(X=a)=0$)."
      ],
      commonTrap: "Writing $f(a) = P(X = a)$ for a continuous variable — for continuous RVs, $P(X=a) = 0$ and probability is an integral over an interval."
    },
    {
      id: "mr-wr2",
      lectureId: "lec-1",
      difficulty: "medium",
      origin: "predicted",
      source: "MR - Lecture 1.pdf (pp. 8–12)",
      marks: 5,
      type: "proof",
      question: "Prove that for any discrete random variable $X$ and constants $a, b$: (a) $E[aX + b] = aE[X] + b$, and (b) $\\text{Var}(aX + b) = a^2\\text{Var}(X)$. Then state the mean and variance of Poisson($\\lambda$), Uniform($a,b$), and Exponential($\\lambda$).",
      modelAnswer: "**(a) Expectation:**\n$$E[aX + b] = \\sum_x (ax + b)f(x) = a\\sum_x xf(x) + b\\sum_x f(x) = aE[X] + b(1) = aE[X] + b$$\n\n**(b) Variance:** Let $\\mu = E[X]$, so $E[aX + b] = a\\mu + b$.\n$$\\text{Var}(aX + b) = E\\big[((aX + b) - (a\\mu + b))^2\\big] = E\\big[a^2(X - \\mu)^2\\big] = a^2 E[(X - \\mu)^2] = a^2\\text{Var}(X)$$\n\n**(c) Distribution Moments:**\n- Poisson$(\\lambda)$: $E[X] = \\lambda$, $\\text{Var}(X) = \\lambda$.\n- Uniform$(a,b)$: $E[X] = \\frac{a+b}{2}$, $\\text{Var}(X) = \\frac{(b-a)^2}{12}$.\n- Exponential$(\\lambda)$: $E[X] = \\frac{1}{\\lambda}$, $\\text{Var}(X) = \\frac{1}{\\lambda^2}$.",
      rubric: [
        "1.5 marks: Complete proof of $E[aX + b] = aE[X] + b$ invoking $\\sum f(x) = 1$.",
        "2 marks: Complete proof of $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ showing cancellation of $b$ and factoring of $a^2$.",
        "1.5 marks: Correct mean and variance for Poisson, Uniform, and Exponential (0.5 each)."
      ],
      commonTrap: "Forgetting the denominator $12$ in $\\text{Var}(\\text{Uniform}(a,b)) = \\frac{(b-a)^2}{12}$ or inverting $\\lambda$ in Exponential."
    },
    {
      id: "mr-wr3",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 2.pdf (p. 15) & Assignment 1 Solution (Q1, Q3)",
      marks: 4,
      type: "short",
      question: "Define the Simple Linear Regression (SLR) model, state its three main assumptions mathematically, and interpret the meanings of $\\beta_0$, $\\beta_1$, and $R^2$.",
      modelAnswer: "**Definition:** Simple Linear Regression models the linear relationship between a single independent variable $X$ and a dependent response variable $Y$:\n$$y = \\beta_0 + \\beta_1 x + \\varepsilon$$\n\n**Main Assumptions:**\n1. **Linearity:** $E(Y \\mid X) = E(\\beta_0 + \\beta_1 x + \\varepsilon) = \\beta_0 + \\beta_1 x$.\n2. **Independence of Errors:** Error terms $\\varepsilon_i$ are independent/uncorrelated with one another.\n3. **Homoscedasticity (Constant Variance):** $\\text{Var}(Y \\mid X) = \\text{Var}(\\beta_0 + \\beta_1 x + \\varepsilon) = \\sigma^2$ is constant across all $X$.\n\n**Interpretations:**\n- $\\beta_0$ (Intercept): Expected value of $Y$ when $X = 0$.\n- $\\beta_1$ (Slope): Expected change in $Y$ for a 1-unit increase in $X$.\n- $R^2$ (Coefficient of Determination): Proportion of the total variance in $Y$ explained by $X$.",
      rubric: [
        "1 mark: Accurate model definition and formula including $\\varepsilon$.",
        "1.5 marks: All three assumptions (Linearity, Independence, Homoscedasticity) with formulas.",
        "1.5 marks: Clear interpretations of $\\beta_0$, $\\beta_1$, and $R^2$."
      ],
      commonTrap: "Omitting the error term $\\varepsilon$ or writing $E(Y|X)$ without stating constant variance $\\sigma^2$."
    },
    {
      id: "mr-wr4",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 2.pdf (pp. 8–9)",
      marks: 8,
      type: "proof",
      question: "Using the method of least squares, derive the normal equations for the Simple Linear Regression model $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$ ($i = 1, \\dots, n$) and prove the closed-form estimators $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$ and $\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2}$.",
      modelAnswer: "1. **Objective function:** Minimize $S(\\beta_0, \\beta_1) = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$.\n\n2. **First-order conditions:**\n$$\\frac{\\partial S}{\\partial \\beta_0} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = 0, \\qquad \\frac{\\partial S}{\\partial \\beta_1} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i)x_i = 0$$\n\n3. **Normal equations:** Divide by $-2$ and expand:\n$$\\text{(1)} \\quad n\\hat{\\beta}_0 + \\hat{\\beta}_1\\sum_{i=1}^n x_i = \\sum_{i=1}^n y_i$$\n$$\\text{(2)} \\quad \\hat{\\beta}_0\\sum_{i=1}^n x_i + \\hat{\\beta}_1\\sum_{i=1}^n x_i^2 = \\sum_{i=1}^n x_i y_i$$\n\n4. **Solve for $\\hat{\\beta}_0$:** Divide (1) by $n$: $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$.\n\n5. **Substitute into (2) to find $\\hat{\\beta}_1$:**\n$$(\\bar{y} - \\hat{\\beta}_1\\bar{x})n\\bar{x} + \\hat{\\beta}_1\\sum x_i^2 = \\sum x_i y_i \\implies \\hat{\\beta}_1\\left(\\sum x_i^2 - n\\bar{x}^2\\right) = \\sum x_i y_i - n\\bar{x}\\bar{y}$$\nUsing $\\sum(x_i - \\bar{x})^2 = \\sum x_i^2 - n\\bar{x}^2$ and $\\sum(x_i - \\bar{x})(y_i - \\bar{y}) = \\sum x_i y_i - n\\bar{x}\\bar{y}$:\n$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2}$$",
      rubric: [
        "1 mark: Correct least-squares criterion $S(\\beta_0, \\beta_1)$.",
        "2 marks: Correct partial derivatives with chain rule.",
        "2 marks: Correct simplification to the two Normal Equations.",
        "1 mark: Derivation of $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$.",
        "2 marks: Substitution and algebraic proof of $\\hat{\\beta}_1 = S_{xy}/S_{xx}$."
      ],
      commonTrap: "Forgetting the $n$ in $\\sum_{i=1}^n \\hat{\\beta}_0 = n\\hat{\\beta}_0$ or skipping the conversion from $\\sum x_i y_i - n\\bar{x}\\bar{y}$ to $\\sum(x_i - \\bar{x})(y_i - \\bar{y})$."
    },
    {
      id: "mr-wr5",
      lectureId: "rev",
      difficulty: "medium",
      origin: "past",
      source: "MR - Revision.pdf (Q1 & Q4) & Lectures 2–3",
      marks: 6,
      type: "numerical",
      question: "A cybersecurity system records distance from a monitored server $X = [1, 2, 3, 4, 5]$ and attack detection & response time $Y = [2, 3, 5, 7, 9]$. (a) Estimate the OLS regression line and interpret its slope. (b) Compare it with the visually estimated line $\\hat{Y} = 1.2 + 1.6X$ using $R^2$ and $SE$.",
      modelAnswer: "**(a) OLS Estimation:**\n$\\bar{x} = 3$, $\\bar{y} = 5.2$, $S_{xx} = 10$, $S_{xy} = 18$.\n$$\\hat{\\beta}_1 = \\frac{18}{10} = 1.8, \\qquad \\hat{\\beta}_0 = 5.2 - 1.8(3) = -0.2 \\implies \\hat{y} = -0.2 + 1.8x$$\n**Interpretation:** For every 1-unit increase in distance from the monitored server, the predicted detection & response time increases by $1.8$ units on average.\n\n**(b) Model Comparison ($SST = 32.8$):**\n- **Model 1 ($\\hat{y} = -0.2 + 1.8x$):** $\\hat{y} = (1.6, 3.4, 5.2, 7.0, 8.8)$, $SSR = 32.4$, $SSE = 0.40$.\n$$R_1^2 = \\frac{32.4}{32.8} = 98.8\\%, \\qquad SE_1 = \\sqrt{\\frac{0.40}{3}} = 0.365$$\n- **Model 2 ($\\hat{y} = 1.2 + 1.6x$):** $\\hat{y} = (2.8, 4.4, 6.0, 7.6, 9.2)$, $SSR = 28.8$, $SSE = 4.00$.\n$$R_2^2 = \\frac{28.8}{32.8} = 87.8\\%, \\qquad SE_2 = \\sqrt{\\frac{4.00}{3}} = 1.155$$\n**Conclusion:** Model 1 fits much more accurately (higher $R^2$ and substantially smaller $SE$).",
      rubric: [
        "2 marks: Correct $\\bar{x}, \\bar{y}, S_{xx}, S_{xy}$, $\\hat{\\beta}_1 = 1.8$, $\\hat{\\beta}_0 = -0.2$, and slope interpretation.",
        "2 marks: Correct $SST = 32.8$, $SSR_1 = 32.4$ ($R_1^2 = 98.8\\%$), and $SSR_2 = 28.8$ ($R_2^2 = 87.8\\%$).",
        "2 marks: Correct $SE_1 = 0.365$, $SE_2 = 1.155$, and clear conclusion favoring Model 1."
      ],
      commonTrap: "Dividing $SSE$ by $n = 5$ instead of $n - 2 = 3$ when computing $SE$."
    },
    {
      id: "mr-wr6",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "MR - Assignment 1 Solution.pdf (Practice Q1 & Q2) & Revision Q2",
      marks: 4,
      type: "numerical",
      question: "(a) Given failed login attempts $X = [20, 40, 60, 80]$ and Cyber Risk Score $Y = [3, 6, 9, 12]$, compute the OLS slope and intercept and interpret them in cybersecurity context. (b) Write an R script for $x = (1,2,3,4,5)$ and $y = (2,4,6,8,10)$ to display both variables, plot a scatter diagram, fit the SLR model, display coefficients, and print the model summary.",
      modelAnswer: "**(a) OLS Calculation:**\n$\\bar{x} = 50$, $\\bar{y} = 7.5$. $S_{xx} = (-30)^2 + (-10)^2 + 10^2 + 30^2 = 2000$.\n$S_{xy} = (-30)(-4.5) + (-10)(-1.5) + (10)(1.5) + (30)(4.5) = 300$.\n$$\\hat{\\beta}_1 = \\frac{300}{2000} = 0.15, \\qquad \\hat{\\beta}_0 = 7.5 - 0.15(50) = 0 \\implies \\hat{y} = 0.15x$$\n- Intercept ($\\hat{\\beta}_0 = 0$): With 0 failed login attempts, the predicted Cyber Risk Score is 0.\n- Slope ($\\hat{\\beta}_1 = 0.15$): Each additional failed login attempt increases the predicted Cyber Risk Score by $0.15$ units.\n\n**(b) R Program:**\n```r\nx <- c(1, 2, 3, 4, 5)\ny <- c(2, 4, 6, 8, 10)\nx; y\nplot(x, y)\nmodel <- lm(y ~ x)\ncoef(model)\nsummary(model)\n```",
      rubric: [
        "2 marks: Correct $\\hat{\\beta}_1 = 0.15$, $\\hat{\\beta}_0 = 0$, and contextual cybersecurity interpretation.",
        "2 marks: Valid R code with `c()`, `plot(x, y)`, `lm(y ~ x)`, `coef(model)`, and `summary(model)`."
      ],
      commonTrap: "Writing `lm(x ~ y)` instead of `lm(y ~ x)`, or forgetting to save the `lm()` output into `model` before calling `summary(model)`."
    },
    {
      id: "mr-wr7",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 17), Section 3 & Assignment 2",
      marks: 4,
      type: "short",
      question: "A cybersecurity monitoring regression outputs: Intercept = $5.1$, `network_traffic` = $2.3$, $R^2 = 0.94$, Standard Error = $0.8$. (a) Interpret the slope, $R^2$, and $SE$ (and state if the model is accurate). (b) Write R commands to extract $R^2$ and $SE$ from an object named `model`.",
      modelAnswer: "**(a) Interpretation:**\n- **Slope ($2.3$):** For every 1-unit increase in network traffic, the predicted cybersecurity risk score increases by $2.3$ units on average.\n- **$R^2 = 0.94$:** 94% of the total variation in the cybersecurity risk score is explained by network traffic, indicating a very strong fit.\n- **$SE = 0.8$ & Accuracy:** Yes, the model is accurate. A small $SE = 0.8$ indicates low prediction uncertainty — predicted values are close to actual observed values (on average differing by about $0.8$ units).\n\n**(b) R Extraction Code:**\n```r\nr_squared <- summary(model)$r.squared\nse <- summary(model)$sigma\n```",
      rubric: [
        "1 mark: Accurate slope interpretation.",
        "1 mark: Accurate $R^2 = 94\\%$ variation interpretation.",
        "1 mark: Accurate $SE$ / prediction uncertainty & accuracy conclusion.",
        "1 mark: Exact R commands `summary(model)$r.squared` and `summary(model)$sigma`."
      ],
      commonTrap: "Writing `summary(model)$se` instead of `summary(model)$sigma`."
    },
    {
      id: "mr-wr8",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "MR - Lecture 3.pdf (p. 18), Assignment 2 & MR - Revision.pdf (Q3)",
      marks: 5,
      type: "compare",
      question: "Write an R program that fits and compares `model1 <- lm(y ~ x1)` and `model2 <- lm(y ~ x1 + x2)`. If $R^2(\\text{model1}) = 0.75$ and $R^2(\\text{model2}) = 0.80$, while $SE(\\text{model1}) = 2.9$ and $SE(\\text{model2}) = 3.5$, which model is better? Explain your reasoning clearly.",
      modelAnswer: "**R Program:**\n```r\nmodel1 <- lm(y ~ x1)\nmodel2 <- lm(y ~ x1 + x2)\nsummary(model1)\nsummary(model2)\nanova(model1, model2)\n```\n\n**Model Choice & Reasoning:**\n**Model 1 is better.** Although Model 2 has a slightly higher raw $R^2$ ($0.80$ vs $0.75$), adding an extra predictor $x_2$ always tends to increase raw $R^2$ mechanically while costing a residual degree of freedom. Model 1 has a noticeably lower Standard Error ($2.9 < 3.5$), meaning its predictions are closer to the actual observed values with lower prediction error. Formally, `anova(model1, model2)` tests whether adding $x_2$ yields a statistically significant reduction in RSS.",
      rubric: [
        "2 marks: Correct R script fitting both models and comparing them with `anova(model1, model2)`.",
        "1 mark: Explicitly choosing Model 1.",
        "2 marks: Explaining why lower $SE$ ($2.9 < 3.5$) outweighs the small raw $R^2$ gain (closer predictions + df penalty)."
      ],
      commonTrap: "Blindly picking Model 2 just because $0.80 > 0.75$ without considering the worse $SE = 3.5$."
    },
    {
      id: "mr-wr9",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "past",
      source: "MR - Section 2.pdf (Q1)",
      marks: 6,
      type: "numerical",
      question: "A cybersecurity analyst recorded suspicious login attempts $X = [10, 20, 30, 40, 50]$ and security risk score $Y = [20, 30, 35, 50, 55]$. Calculate: (a) the OLS regression line $\\hat{y}$, (b) $R^2$, (c) the Residual Standard Error $SE$, and (d) $SE(\\hat{\\beta}_1)$ and $SE(\\hat{\\beta}_0)$.",
      modelAnswer: "**(a) OLS Regression Line:**\n$\\bar{x} = 30$, $\\bar{y} = 38$, $S_{xx} = 1000$, $S_{xy} = 900$.\n$$\\hat{\\beta}_1 = \\frac{900}{1000} = 0.9, \\qquad \\hat{\\beta}_0 = 38 - 0.9(30) = 11 \\implies \\hat{y} = 11 + 0.9x$$\n\n**(b) Coefficient of Determination ($R^2$):**\nPredicted values $\\hat{y} = (20, 29, 38, 47, 56)$.\n$SSR = (20-38)^2 + (29-38)^2 + 0 + (47-38)^2 + (56-38)^2 = 810$.\n$SST = (-18)^2 + (-8)^2 + (-3)^2 + 12^2 + 17^2 = 830$.\n$$R^2 = \\frac{810}{830} = 0.9759 \\;(97.59\\%)$$\n\n**(c) Residual Standard Error ($SE$):**\n$SSE = 0^2 + 1^2 + (-3)^2 + 3^2 + (-1)^2 = 20$ (check: $810 + 20 = 830 = SST$).\n$$SE = \\sqrt{\\frac{20}{5 - 2}} = \\sqrt{\\frac{20}{3}} \\approx 2.582$$\n\n**(d) Coefficient Standard Errors:**\n$$SE(\\hat{\\beta}_1) = \\frac{2.582}{\\sqrt{1000}} \\approx 0.0816, \\qquad SE(\\hat{\\beta}_0) = 2.582\\sqrt{\\frac{1}{5} + \\frac{30^2}{1000}} = 2.582\\sqrt{1.1} \\approx 2.708$$",
      rubric: [
        "1.5 marks: Correct $\\hat{\\beta}_1 = 0.9$ and $\\hat{\\beta}_0 = 11$.",
        "1.5 marks: Correct $SSR = 810$, $SST = 830$, and $R^2 = 97.59\\%$.",
        "1.5 marks: Correct $SSE = 20$ and $SE = 2.582$.",
        "1.5 marks: Correct $SE(\\hat{\\beta}_1) = 0.0816$ and $SE(\\hat{\\beta}_0) = 2.708$."
      ],
      commonTrap: "Forgetting to square $\\bar{x} = 30$ (i.e., $900/1000 = 0.9$) inside the formula for $SE(\\hat{\\beta}_0)$."
    },
    {
      id: "mr-wr10",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "Chapter 4 modern regression.pdf (p. 20) & Assignment 3 Solution (Q5, Q7)",
      marks: 5,
      type: "compare",
      question: "(a) Explain the difference between a confidence interval for a regression coefficient and a $t$-test for that coefficient, and state when a researcher prefers each. (b) Define $SSR$, $SSE$, and $SST$, state their relationship, and show how they produce the ANOVA $F$-statistic.",
      modelAnswer: "**(a) Confidence Interval vs $t$-Test:**\n- A **confidence interval** ($\\hat{\\beta}_k \\pm t_{(n-p),\\alpha/2}SE(\\hat{\\beta}_k)$) gives a range of plausible values for the true coefficient, communicating both the **magnitude** and **precision** (uncertainty) of the effect.\n- A **$t$-test** ($t = \\hat{\\beta}_k / SE(\\hat{\\beta}_k)$) tests whether the coefficient differs significantly from a specific null value (usually $0$).\n- **Preference:** Prefer a **CI** when evaluating effect size and estimation precision; prefer a **$t$-test** when making a formal hypothesis decision on predictor significance. (They agree: $0 \\notin 95\\%\\,CI \\iff |t| > t_{\\text{crit}}$ at $\\alpha = 0.05$.)\n\n**(b) Sums of Squares & $F$-Statistic:**\n- $SST = \\sum(y_i - \\bar{y})^2$: total variation around the mean.\n- $SSR = \\sum(\\hat{y}_i - \\bar{y})^2$: variation explained by regression.\n- $SSE = \\sum(y_i - \\hat{y}_i)^2$: unexplained (residual) variation.\n- Relationship: $SST = SSR + SSE$.\n- Dividing by degrees of freedom ($k$ and $n - k - 1$) yields Mean Squares $MSR = SSR/k$ and $MSE = SSE/(n - k - 1)$, giving:\n$$F = \\frac{MSR}{MSE} = \\frac{SSR / k}{SSE / (n - k - 1)}$$",
      rubric: [
        "2.5 marks: Clear contrast between CI and $t$-test plus when each is preferred.",
        "1.5 marks: Exact definitions and formulas of $SSR, SSE, SST$ and $SST = SSR + SSE$.",
        "1 mark: Exact $F$-statistic formula with proper degrees of freedom $k$ and $n - k - 1$."
      ],
      commonTrap: "Mixing up $SSR = \\sum(\\hat{y}_i - \\bar{y})^2$ and $SSE = \\sum(y_i - \\hat{y}_i)^2$."
    },
    {
      id: "mr-wr11",
      lectureId: "lec-4",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 3.pdf (p. 1) & Chapter 4 modern regression.pdf (pp. 7–8)",
      marks: 7,
      type: "proof",
      question: "Prove algebraically that for an OLS simple linear regression line $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$, the Total Sum of Squares decomposes as $SST = SSR + SSE$, and deduce that $R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$.",
      modelAnswer: "Start with the total deviation $y_i - \\bar{y}$ and add and subtract $\\hat{y}_i$:\n$$y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$$\nSquare both sides and sum over $i = 1, \\dots, n$:\n$$\\sum_{i=1}^n (y_i - \\bar{y})^2 = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2 + \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2 + 2\\sum_{i=1}^n (y_i - \\hat{y}_i)(\\hat{y}_i - \\bar{y})$$\n$$SST = SSE + SSR + 2\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y})$$\nNow evaluate the cross-term using $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$:\n$$\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y}) = (\\hat{\\beta}_0 - \\bar{y})\\sum_{i=1}^n e_i + \\hat{\\beta}_1\\sum_{i=1}^n x_i e_i$$\nBy the two OLS normal equations, $\\sum_{i=1}^n e_i = 0$ and $\\sum_{i=1}^n x_i e_i = 0$. Therefore the cross-term vanishes identically, leaving:\n$$SST = SSR + SSE$$\nDividing by $SST > 0$ gives $1 = \\frac{SSR}{SST} + \\frac{SSE}{SST}$, so:\n$$R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$$",
      rubric: [
        "1 mark: Decomposition $y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$.",
        "2 marks: Squaring and summing to identify $SST$, $SSE$, $SSR$, and the cross-product term.",
        "3 marks: Explicit proof that $\\sum e_i(\\hat{y}_i - \\bar{y}) = 0$ using BOTH normal equations ($\\sum e_i = 0$ and $\\sum x_i e_i = 0$).",
        "1 mark: Deduction of $R^2 = 1 - SSE/SST$."
      ],
      commonTrap: "Asserting the cross-term equals zero without proving it via $\\sum e_i = 0$ and $\\sum x_i e_i = 0$."
    },
    {
      id: "mr-wr12",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "MR - Section 3.pdf (Q1)",
      marks: 6,
      type: "numerical",
      question: "For $X = [1, 2, 3, 4, 5]$ and cyberattack risk $Y = [2, 4.1, 6.2, 7.8, 9.9]$, the OLS regression line is $\\hat{y} = 0.15 + 1.95x$ with $S_{xx} = 10$ and $SSE = 0.075$. Compute: (a) $SE$, $SE(\\hat{\\beta}_1)$, and $SE(\\hat{\\beta}_0)$; (b) the $t$-test for $\\beta_1$; and (c) 95% confidence intervals for $\\beta_0$ and $\\beta_1$ (given $t_{3, 0.025} = 3.182$).",
      modelAnswer: "**(a) Standard Errors ($n = 5, \\bar{x} = 3, df = 3$):**\n$$SE = \\sqrt{\\frac{0.075}{5 - 2}} = \\sqrt{0.025} \\approx 0.1581$$\n$$SE(\\hat{\\beta}_1) = \\frac{0.1581}{\\sqrt{10}} = 0.0500$$\n$$SE(\\hat{\\beta}_0) = 0.1581\\sqrt{\\frac{1}{5} + \\frac{3^2}{10}} = 0.1581\\sqrt{1.1} \\approx 0.1658$$\n\n**(b) $t$-Test for $\\beta_1$ ($H_0: \\beta_1 = 0$ vs $H_a: \\beta_1 \\neq 0$):**\n$$t_1 = \\frac{1.95}{0.0500} = 39.00$$\nSince $|t_1| = 39.00 > 3.182$, **reject $H_0$**: suspicious login attempts have a highly significant positive effect on cyberattack risk.\n\n**(c) 95% Confidence Intervals:**\n- For $\\beta_0$: $0.15 \\pm 3.182(0.1658) = 0.15 \\pm 0.528 = (-0.38,\\, 0.68)$ (includes $0 \\implies$ intercept not significant).\n- For $\\beta_1$: $1.95 \\pm 3.182(0.0500) = 1.95 \\pm 0.159 = (1.79,\\, 2.11)$ (excludes $0 \\implies$ significantly positive).",
      rubric: [
        "2 marks: Correct $SE = 0.1581$, $SE(\\hat{\\beta}_1) = 0.0500$, and $SE(\\hat{\\beta}_0) = 0.1658$.",
        "2 marks: Correct $t_1 = 39.00$, comparison with $3.182$, and decision to reject $H_0$.",
        "2 marks: Correct 95% CIs for both $\\beta_0$ and $\\beta_1$ with zero-inclusion interpretations."
      ],
      commonTrap: "Forgetting to interpret whether $0$ falls inside each confidence interval."
    },
    {
      id: "mr-wr13",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "MR - Lecture 5.pdf (pp. 3–4)",
      marks: 8,
      type: "proof",
      question: "Express the Multiple Linear Regression model with $n$ observations and $k$ predictors in matrix form $\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ (explicitly stating the dimensions of every matrix/vector). Then derive the matrix normal equations $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$ and the OLS estimator $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$.",
      modelAnswer: "**1. Matrix Representation & Dimensions:**\n$$\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$$\n- $\\mathbf{Y}$: $n \\times 1$ response vector.\n- $\\mathbf{X}$: $n \\times (k+1)$ design matrix (column 1 is all $1$s for $\\beta_0$, followed by $k$ predictor columns).\n- $\\boldsymbol{\\beta}$: $(k+1) \\times 1$ parameter vector $[\\beta_0, \\beta_1, \\dots, \\beta_k]^T$.\n- $\\boldsymbol{\\varepsilon}$: $n \\times 1$ random error vector.\n\n**2. Matrix Least-Squares Objective:**\n$$S(\\boldsymbol{\\beta}) = \\boldsymbol{\\varepsilon}^T\\boldsymbol{\\varepsilon} = (\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta})^T(\\mathbf{Y} - \\mathbf{X}\\boldsymbol{\\beta})$$\n$$= \\mathbf{Y}^T\\mathbf{Y} - \\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta} - \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y} + \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{X}\\boldsymbol{\\beta}$$\nSince $\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta}$ is a scalar, $\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta} = (\\mathbf{Y}^T\\mathbf{X}\\boldsymbol{\\beta})^T = \\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y}$, so:\n$$S(\\boldsymbol{\\beta}) = \\mathbf{Y}^T\\mathbf{Y} - 2\\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y} + \\boldsymbol{\\beta}^T(\\mathbf{X}^T\\mathbf{X})\\boldsymbol{\\beta}$$\n\n**3. Differentiation & Solution:**\nSetting the gradient to zero (noting $\\mathbf{X}^T\\mathbf{X}$ is symmetric):\n$$\\frac{\\partial S}{\\partial \\boldsymbol{\\beta}}\\bigg|_{\\hat{\\boldsymbol{\\beta}}} = -2\\mathbf{X}^T\\mathbf{Y} + 2(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{0} \\implies (\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$$\nAssuming $\\mathbf{X}^T\\mathbf{X}$ is invertible ($\\det(\\mathbf{X}^T\\mathbf{X}) \\neq 0$), left-multiply by $(\\mathbf{X}^T\\mathbf{X})^{-1}$:\n$$\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$$",
      rubric: [
        "2 marks: Correct matrix form and dimensions of $\\mathbf{Y}, \\mathbf{X}, \\boldsymbol{\\beta}, \\boldsymbol{\\varepsilon}$ (including column of $1$s).",
        "2 marks: Correct expansion of $S(\\boldsymbol{\\beta})$ and justification of combining $-2\\boldsymbol{\\beta}^T\\mathbf{X}^T\\mathbf{Y}$.",
        "2 marks: Correct matrix gradient yielding normal equations $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$.",
        "2 marks: Invertibility condition and final estimator $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$."
      ],
      commonTrap: "Forgetting the column of $1$s so $\\mathbf{X}$ is wrongly stated as $n \\times k$ instead of $n \\times (k+1)$."
    },
    {
      id: "mr-wr14",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "past",
      source: "MR - Lecture 5.pdf (p. 16) & MR - Section 4.pdf (Q1)",
      marks: 6,
      type: "numerical",
      question: "Using matrix algebra, find the multiple linear regression model $\\hat{Y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_1 + \\hat{\\beta}_2 X_2$ for the 3-mission dataset: Mission 1 $(X_1=1, X_2=1, Y=6)$, Mission 2 $(X_1=2, X_2=1, Y=8)$, Mission 3 $(X_1=3, X_2=2, Y=13)$. Interpret $\\hat{\\beta}_1$ and $\\hat{\\beta}_2$.",
      modelAnswer: "**Step 1: Construct $\\mathbf{X}$ and $\\mathbf{Y}$:**\n$$\\mathbf{X} = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 3 & 2 \\end{bmatrix}, \\qquad \\mathbf{Y} = \\begin{bmatrix} 6 \\\\ 8 \\\\ 13 \\end{bmatrix}$$\n\n**Step 2: Compute $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$:**\n$$\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 3 & 6 & 4 \\\\ 6 & 14 & 9 \\\\ 4 & 9 & 6 \\end{bmatrix}, \\qquad \\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 27 \\\\ 61 \\\\ 40 \\end{bmatrix}$$\n\n**Step 3: Invert $\\mathbf{X}^T\\mathbf{X}$ ($\\det = 1$) and compute $\\hat{\\boldsymbol{\\beta}}$:**\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} 3 & 0 & -2 \\\\ 0 & 2 & -3 \\\\ -2 & -3 & 6 \\end{bmatrix} \\implies \\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} 3 & 0 & -2 \\\\ 0 & 2 & -3 \\\\ -2 & -3 & 6 \\end{bmatrix}\\begin{bmatrix} 27 \\\\ 61 \\\\ 40 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}$$\n\n**Fitted Model:** $\\hat{Y} = 1 + 2X_1 + 3X_2$.\n**Interpretation:** Holding $X_2$ constant, a 1-unit increase in $X_1$ increases predicted $Y$ by $2$ units; holding $X_1$ constant, a 1-unit increase in $X_2$ increases predicted $Y$ by $3$ units.",
      rubric: [
        "1 mark: Correct design matrix $\\mathbf{X}$ (with column of $1$s) and vector $\\mathbf{Y}$.",
        "2 marks: Correct $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$.",
        "2 marks: Correct $(\\mathbf{X}^T\\mathbf{X})^{-1}$ (or normal equations solution) yielding $\\hat{\\boldsymbol{\\beta}} = [1, 2, 3]^T$.",
        "1 mark: *Ceteris paribus* interpretation of $\\hat{\\beta}_1$ and $\\hat{\\beta}_2$."
      ],
      commonTrap: "Forgetting 'holding other predictors constant' when interpreting multiple regression slopes."
    },
    {
      id: "mr-wr15",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "past",
      source: "MR - Lecture 5.pdf (p. 16 Q6) & MR - Section 4.pdf (Q2)",
      marks: 6,
      type: "numerical",
      question: "Given $\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 4 & 10 & 6 \\\\ 10 & 30 & 18 \\\\ 6 & 18 & 15 \\end{bmatrix}$ and $\\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 20 \\\\ 52 \\\\ 33 \\end{bmatrix}$, compute $(\\mathbf{X}^T\\mathbf{X})^{-1}$ and $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$, and write the final regression equation.",
      modelAnswer: "**Step 1: Determinant:**\n$$\\det(\\mathbf{X}^T\\mathbf{X}) = 4(450-324) - 10(150-108) + 6(180-180) = 504 - 420 + 0 = 84$$\n\n**Step 2: Adjugate & Inverse:**\n$$\\text{adj}(\\mathbf{X}^T\\mathbf{X}) = \\begin{bmatrix} 126 & -42 & 0 \\\\ -42 & 24 & -12 \\\\ 0 & -12 & 20 \\end{bmatrix} \\implies (\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} \\frac{3}{2} & -\\frac{1}{2} & 0 \\\\ -\\frac{1}{2} & \\frac{2}{7} & -\\frac{1}{7} \\\\ 0 & -\\frac{1}{7} & \\frac{5}{21} \\end{bmatrix}$$\n\n**Step 3: Multiply by $\\mathbf{X}^T\\mathbf{Y}$:**\n$$\\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} \\frac{3}{2}(20) - \\frac{1}{2}(52) \\\\ -\\frac{1}{2}(20) + \\frac{2}{7}(52) - \\frac{1}{7}(33) \\\\ -\\frac{1}{7}(52) + \\frac{5}{21}(33) \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ \\frac{1}{7} \\\\ \\frac{3}{7} \\end{bmatrix}$$\n**Final Model:** $\\hat{Y} = 4 + \\frac{1}{7}X_1 + \\frac{3}{7}X_2$.",
      rubric: [
        "1.5 marks: Correct determinant $\\det = 84$.",
        "2.5 marks: Correct adjugate and inverse matrix $(\\mathbf{X}^T\\mathbf{X})^{-1}$.",
        "2 marks: Exact vector $\\hat{\\boldsymbol{\\beta}} = [4, 1/7, 3/7]^T$ and final equation."
      ],
      commonTrap: "Sign errors in the off-diagonal cofactors $C_{12} = -42$ and $C_{23} = -12$."
    },
    {
      id: "mr-wr16",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "past",
      source: "MR - Lecture 6.pdf (pp. 7–8, 11)",
      marks: 5,
      type: "short",
      question: "(a) Explain why increasing sample size $n$ improves the reliability of individual $t$-tests in multiple regression. (b) Write the R matrix code that manually computes $\\hat{\\boldsymbol{\\beta}}$, residuals, $RSS$, $\\hat{\\sigma}^2$, $SE(\\hat{\\beta}_j)$, and $t$-statistics given vectors `Y`, `X1`, `X2`.",
      modelAnswer: "**(a) Impact of Increasing Sample Size $n$:**\n1. Increasing $n$ increases residual degrees of freedom $df_{\\text{res}} = n - p - 1$, which lowers the critical value $t_{\\text{critical}}$ (making it easier to detect real significance).\n2. A larger sample size shrinks the diagonal entries of $(\\mathbf{X}^T\\mathbf{X})^{-1}$ and reduces $SE(\\hat{\\beta}_j)$, producing more precise parameter estimates and larger $|t_j|$ for true effects.\n\n**(b) Manual Matrix R Code:**\n```r\nX <- cbind(1, X1, X2)\nY_vec <- as.matrix(Y)\ninv_XtX <- solve(t(X) %*% X)\nbeta_hat <- inv_XtX %*% t(X) %*% Y_vec\nresid <- Y_vec - X %*% beta_hat\nRSS <- sum(resid^2)\ndf_res <- length(Y) - 2 - 1\nsigma2_hat <- RSS / df_res\nSE_beta <- sqrt(diag(sigma2_hat * inv_XtX))\nt_stats <- as.numeric(beta_hat) / SE_beta\n```",
      rubric: [
        "2 marks: Both mechanisms explained (higher $df_{\\text{res}} \\Rightarrow$ lower $t_{\\text{crit}}$, and smaller $SE(\\hat{\\beta}_j)$).",
        "3 marks: Accurate R matrix code using `cbind(1, ...)`, `t(X) %*% X`, `solve()`, `RSS / df_res`, `sqrt(diag(...))`, and `t_stats`."
      ],
      commonTrap: "Using `*` instead of `%*%` for matrix multiplication or forgetting `diag()` when extracting coefficient standard errors."
    },
    {
      id: "mr-wr17",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "past",
      source: "MR - Lecture 6.pdf (Section D, pp. 11–12)",
      marks: 8,
      type: "numerical",
      question: "For $n = 4$ observations $(X_1, X_2, Y) \\in \\{(1,1,5.0), (2,1,6.1), (3,2,8.0), (4,3,9.5)\\}$, manually compute: (1) $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$, (2) $\\hat{\\boldsymbol{\\beta}}$, (3) residuals and $RSS$, (4) $\\hat{\\sigma}^2$, $SE(\\hat{\\beta}_j)$, and $t_j$, and (5) test each coefficient at $\\alpha = 0.05$ ($t_{\\text{crit}} = 12.706$).",
      modelAnswer: "**(1) Matrices:**\n$$\\mathbf{X}^T\\mathbf{X} = \\begin{bmatrix} 4 & 10 & 7 \\\\ 10 & 30 & 21 \\\\ 7 & 21 & 15 \\end{bmatrix}, \\qquad \\mathbf{X}^T\\mathbf{Y} = \\begin{bmatrix} 28.6 \\\\ 79.2 \\\\ 55.6 \\end{bmatrix}, \\qquad \\det = 6$$\n\n**(2) Inverse & $\\hat{\\boldsymbol{\\beta}}$:**\n$$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{bmatrix} \\frac{3}{2} & -\\frac{1}{2} & 0 \\\\ -\\frac{1}{2} & \\frac{11}{6} & -\\frac{7}{3} \\\\ 0 & -\\frac{7}{3} & \\frac{10}{3} \\end{bmatrix} \\implies \\hat{\\boldsymbol{\\beta}} = \\begin{bmatrix} 3.3 \\\\ \\frac{7}{6} \\\\ \\frac{8}{15} \\end{bmatrix} \\approx \\begin{bmatrix} 3.3000 \\\\ 1.1667 \\\\ 0.5333 \\end{bmatrix}$$\n\n**(3) Residuals & $RSS$:**\n$\\hat{Y} = (5.000, 6.167, 7.867, 9.567)$, $e = (0, -\\frac{1}{15}, \\frac{2}{15}, -\\frac{1}{15})$, so $RSS = \\frac{6}{225} = \\frac{2}{75} \\approx 0.0267$.\n\n**(4) $\\hat{\\sigma}^2$, $SE$, and $t$-values ($df = 4 - 2 - 1 = 1$):**\n$\\hat{\\sigma}^2 = 0.0267$.\n- $SE(\\hat{\\beta}_0) = \\sqrt{\\frac{2}{75}\\cdot\\frac{3}{2}} = 0.2000 \\implies t_0 = 16.500$.\n- $SE(\\hat{\\beta}_1) = \\sqrt{\\frac{2}{75}\\cdot\\frac{11}{6}} = 0.2211 \\implies t_1 = 5.276$.\n- $SE(\\hat{\\beta}_2) = \\sqrt{\\frac{2}{75}\\cdot\\frac{10}{3}} = 0.2981 \\implies t_2 = 1.789$.\n\n**(5) Decisions ($t_{\\text{crit}} = 12.706$):**\nIntercept is significant ($16.500 > 12.706$); $X_1$ ($5.276 < 12.706$) and $X_2$ ($1.789 < 12.706$) are NOT significant at $\\alpha = 0.05$.",
      rubric: [
        "1.5 marks: Correct $\\mathbf{X}^T\\mathbf{X}$ and $\\mathbf{X}^T\\mathbf{Y}$.",
        "2 marks: Correct $(\\mathbf{X}^T\\mathbf{X})^{-1}$ and $\\hat{\\boldsymbol{\\beta}} = [3.3, 1.1667, 0.5333]^T$.",
        "1.5 marks: Correct residuals and $RSS = 0.0267$.",
        "2 marks: Correct $\\hat{\\sigma}^2$, $SE(\\hat{\\beta}_j)$, and $t$-statistics.",
        "1 mark: Correct significance conclusions vs $t_{\\text{crit}} = 12.706$."
      ],
      commonTrap: "Computing $\\hat{\\sigma}^2$ with $df = 2$ instead of $n - p - 1 = 1$, or forgetting the square root in $SE(\\hat{\\beta}_j)$."
    },
    {
      id: "mr-wr18",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "past",
      source: "MR - Lecture 7.pdf (pp. 1–6)",
      marks: 7,
      type: "numerical",
      question: "(a) State the null hypothesis, restricted model, and Partial $F$-statistic formula (with degrees of freedom) for testing $H_0: \\beta_2 = \\beta_3 = 0$ in $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\varepsilon$. (b) Perform the overall $F$-test for the $n = 4, k = 2$ model $\\hat{Y} = 2.7 + 2.1X_1 + 0.1X_2$ given $SST = 22.65$, $SSR = 22.49$, $SSE = 0.16$, and $F_{\\text{crit}}(2, 1) = 199.5$, and state your decision.",
      modelAnswer: "**(a) Joint (Partial) $F$-Test:**\n- $H_0: \\beta_2 = \\beta_3 = 0$ vs $H_1:$ at least one of $\\beta_2, \\beta_3 \\neq 0$.\n- Restricted model: $Y = \\beta_0 + \\beta_1 X_1 + \\varepsilon$ (here $q = 2$ restrictions, $p = 3$ full predictors).\n- Test statistic:\n$$F = \\frac{(RSS_R - RSS_F) / q}{RSS_F / (n - p - 1)}, \\qquad df_1 = q = 2, \\quad df_2 = n - p - 1 = n - 4$$\nReject $H_0$ if $F > F(1-\\alpha, q, n-p-1)$ or $p < \\alpha$.\n\n**(b) Overall $F$-Test ($n = 4, k = 2$):**\n- $H_0: \\beta_1 = \\beta_2 = 0$ vs $H_1:$ at least one $\\beta_j \\neq 0$.\n- $MSR = \\frac{SSR}{k} = \\frac{22.49}{2} = 11.245$.\n- $MSE = \\frac{SSE}{n - k - 1} = \\frac{0.16}{4 - 2 - 1} = 0.16$.\n$$F = \\frac{MSR}{MSE} = \\frac{11.245}{0.16} = 70.28$$\n- **Decision:** Since $F = 70.28 < F_{\\text{crit}}(2, 1) = 199.5$, we **fail to reject $H_0$**. The multiple regression model is not statistically significant at the 5% level (due to having only $df_2 = 1$).",
      rubric: [
        "3 marks: Hypotheses, restricted model, exact partial $F$-formula, and both degrees of freedom $q$ and $n - p - 1$.",
        "2.5 marks: Correct $MSR = 11.245$, $MSE = 0.16$, and $F = 70.28$.",
        "1.5 marks: Correct comparison $70.28 < 199.5$ and conclusion to fail to reject $H_0$."
      ],
      commonTrap: "Dividing $SSR$ by $1$ instead of $k = 2$, or rejecting $H_0$ because $70.28$ looks 'large' without comparing to $F_{\\text{crit}}(2,1) = 199.5$."
    }
  ],
  flashcards: [
    {
      id: "mr-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Independent vs Mutually Exclusive Events",
      back: "Independent: $P(A \\cap B) = P(A)P(B)$ (so $P(B|A) = P(B)$). Mutually Exclusive: $P(A \\cap B) = 0$ (so $P(A \\cup B) = P(A) + P(B)$).",
      hint: "Product vs Zero intersection"
    },
    {
      id: "mr-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Discrete PMF vs Continuous PDF Conditions",
      back: "Discrete: $f(x) \\ge 0$, $\\sum f(x) = 1$, $P(X=x)=f(x)$. Continuous: $f(x) \\ge 0$, $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$, $P(X=a)=0$, $P(a<X<b)=\\int_a^b f(x)\\,dx$.",
      hint: "Sum vs Integral; point probability is 0 for continuous"
    },
    {
      id: "mr-f3",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Expectation & Variance Linear Transformation Laws",
      back: "$E[aX + b] = aE[X] + b$; $\\text{Var}(X) = E[X^2] - \\mu^2$; $\\text{Var}(aX + b) = a^2\\text{Var}(X)$.",
      hint: "Square $a$, drop $b$ inside Var"
    },
    {
      id: "mr-f4",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Poisson($\\lambda$) PMF, Mean & Variance",
      back: "$P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$ ($x=0,1,2,\\dots$); $E[X] = \\lambda$ and $\\text{Var}(X) = \\lambda$.",
      hint: "Mean equals Variance"
    },
    {
      id: "mr-f5",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Geometric($p$) PMF, Survival Function, Mean & Variance",
      back: "$P(X=x) = (1-p)^{x-1}p$ ($x=1,2,\\dots$), $P(X>x) = (1-p)^x$, $E[X] = \\frac{1}{p}$, $\\text{Var}(X) = \\frac{1-p}{p^2}$.",
      hint: "Number of trials until the FIRST success"
    },
    {
      id: "mr-f6",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Uniform$(a,b)$ & Exponential$(\\lambda)$ Mean and Variance",
      back: "Uniform: $E = \\frac{a+b}{2}$, $\\text{Var} = \\frac{(b-a)^2}{12}$. Exponential: $f(x)=\\lambda e^{-\\lambda x}$ ($x>0$), $E = \\frac{1}{\\lambda}$, $\\text{Var} = \\frac{1}{\\lambda^2}$.",
      hint: "Divide by $12$ for Uniform; reciprocal $\\lambda$ for Exponential"
    },
    {
      id: "mr-f7",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Normal Standardization & Empirical Rule",
      back: "$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0,1)$. Empirical Rule (Lecture 1): $68.25\\%$ within $\\mu\\pm\\sigma$, $95\\%$ within $\\mu\\pm 2\\sigma$, $99\\%$ within $\\mu\\pm 3\\sigma$.",
      hint: "Subtract mean, divide by SD"
    },
    {
      id: "mr-f8",
      lectureId: "lec-1",
      difficulty: "medium",
      front: "Properties of Student's $t$-Distribution",
      back: "Symmetric around $0$, less peaked at center and heavier tails than $N(0,1)$, mean $= 0$ for $\\nu > 1$ (undefined for $\\nu=1$), approaches $N(0,1)$ as $\\nu \\to \\infty$.",
      hint: "Heavier tails, converges to $Z$"
    },
    {
      id: "mr-f9",
      lectureId: "lec-1",
      difficulty: "hard",
      front: "Definition & Mean of the $F(r_1, r_2)$ Distribution",
      back: "If $U \\sim \\chi^2(r_1)$ and $V \\sim \\chi^2(r_2)$ are independent, $F = \\frac{U/r_1}{V/r_2} \\sim F(r_1, r_2)$. Mean $= \\frac{r_2}{r_2 - 2}$ (for $r_2 > 2$).",
      hint: "Ratio of two scaled independent chi-squares"
    },
    {
      id: "mr-f10",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Simple Linear Regression Model & Three Core Assumptions",
      back: "$y = \\beta_0 + \\beta_1 x + \\varepsilon$. Assumptions: (1) Linearity $E(Y|X)=\\beta_0+\\beta_1 x$, (2) Independence of errors $\\varepsilon_i$, (3) Homoscedasticity $\\text{Var}(Y|X)=\\sigma^2$.",
      hint: "L-I-H"
    },
    {
      id: "mr-f11",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "SLR Least-Squares Normal Equations",
      back: "(1) $n\\hat{\\beta}_0 + \\hat{\\beta}_1\\sum x_i = \\sum y_i$; (2) $\\hat{\\beta}_0\\sum x_i + \\hat{\\beta}_1\\sum x_i^2 = \\sum x_i y_i$.",
      hint: "Obtained from $\\frac{\\partial S}{\\partial \\beta_0} = 0$ and $\\frac{\\partial S}{\\partial \\beta_1} = 0$"
    },
    {
      id: "mr-f12",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Closed-Form OLS Estimators $\\hat{\\beta}_1$ and $\\hat{\\beta}_0$",
      back: "$\\hat{\\beta}_1 = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^2} = \\frac{S_{xy}}{S_{xx}}$, and $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$.",
      hint: "Slope = $S_{xy}/S_{xx}$; line passes through $(\\bar{x}, \\bar{y})$"
    },
    {
      id: "mr-f13",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "Proof Trick: Why is $\\text{Var}(Y \\mid X = x) = \\sigma^2$?",
      back: "For fixed $x$, $\\beta_0 + \\beta_1 x$ is a constant, so $\\text{Var}(\\beta_0 + \\beta_1 x + \\varepsilon) = \\text{Var}(\\varepsilon) = \\sigma^2$, independent of $x$.",
      hint: "Constants vanish inside $\\text{Var}(\\cdot)$"
    },
    {
      id: "mr-f14",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Three Sums of Squares ($SST, SSR, SSE$) & Identity",
      back: "$SST = \\sum(y_i - \\bar{y})^2$ (total), $SSR = \\sum(\\hat{y}_i - \\bar{y})^2$ (explained), $SSE = \\sum(y_i - \\hat{y}_i)^2$ (unexplained). Identity: $SST = SSR + SSE$.",
      hint: "Total = Regression + Error"
    },
    {
      id: "mr-f15",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Coefficient of Determination ($R^2$) Formula & Range",
      back: "$R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}$, with $0 \\le R^2 \\le 1$. Measures proportion of variance in $Y$ explained by $X$.",
      hint: "$R^2=1$ perfect fit; $R^2=0$ no fit"
    },
    {
      id: "mr-f16",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Residual Standard Error ($SE$) in SLR",
      back: "$SE = \\sqrt{\\frac{\\sum(y_i - \\hat{y}_i)^2}{n - 2}} = \\sqrt{\\frac{SSE}{n - 2}}$. Uses $df = n - 2$ because two parameters ($\\hat{\\beta}_0, \\hat{\\beta}_1$) are estimated.",
      hint: "Smaller $SE$ = predictions closer to actual values"
    },
    {
      id: "mr-f17",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "Standard Errors of Slope $SE(\\hat{\\beta}_1)$ and Intercept $SE(\\hat{\\beta}_0)$ in SLR",
      back: "$SE(\\hat{\\beta}_1) = \\frac{SE}{\\sqrt{\\sum(x_i - \\bar{x})^2}}$, and $SE(\\hat{\\beta}_0) = SE\\sqrt{\\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2}}$.",
      hint: "Both scale directly with $SE$"
    },
    {
      id: "mr-f18",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "SLR $t$-Test for Slope Coefficient",
      back: "$H_0: \\beta_1 = 0$ vs $H_a: \\beta_1 \\neq 0$. Statistic: $t = \\frac{\\hat{\\beta}_1}{SE(\\hat{\\beta}_1)}$ ($df = n - 2$). Reject $H_0$ if $|t| > t_{(n-2),\\alpha/2}$ or $p < 0.05$.",
      hint: "Estimate divided by its SE"
    },
    {
      id: "mr-f19",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Diagnosing Residual Plots (`plot(model, which = 1)`)",
      back: "Random scatter around $0$ = good model; Curved pattern = non-linearity (missing terms); Funnel/increasing spread = heteroscedasticity.",
      hint: "Random = good; Curve = nonlinear; Funnel = non-constant variance"
    },
    {
      id: "mr-f20",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "Revision Trap: Model 1 ($R^2=0.75, SE=2.9$) vs Model 2 ($R^2=0.80, SE=3.5$)",
      back: "Model 1 is better because it has a lower $SE$ ($2.9 < 3.5$), meaning predictions are closer to actual values. Compare formally via `anova(model1, model2)`.",
      hint: "Don't trust raw $R^2$ alone when $SE$ increases"
    },
    {
      id: "mr-f21",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Confidence Interval Formula for a Regression Coefficient",
      back: "$CI = \\hat{\\beta}_k \\pm t_{(n-p),\\alpha/2} \\cdot SE(\\hat{\\beta}_k)$, where $\\alpha = 1 - \\text{confidence level}$ and $p$ is total parameters including intercept ($p=2$ in SLR).",
      hint: "Estimate $\\pm$ critical $t$ $\\times$ SE"
    },
    {
      id: "mr-f22",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "Zero-Inclusion Rule for Confidence Intervals",
      back: "If $0$ is NOT inside the $(1-\\alpha)$ CI, the coefficient is statistically significant at level $\\alpha$. If $0$ IS inside the CI, it is not significantly different from zero.",
      hint: "No zero = significant"
    },
    {
      id: "mr-f23",
      lectureId: "lec-4",
      difficulty: "hard",
      front: "Key Proof Step in $SST = SSR + SSE$",
      back: "Write $y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$, square, sum, and show $\\sum e_i(\\hat{y}_i - \\bar{y}) = (\\hat{\\beta}_0 - \\bar{y})\\sum e_i + \\hat{\\beta}_1\\sum x_i e_i = 0$ via both OLS normal equations.",
      hint: "Cross-term vanishes because $\\sum e_i = 0$ and $\\sum x_i e_i = 0$"
    },
    {
      id: "mr-f24",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Overall ANOVA $F$-Statistic & Decision Rule",
      back: "$F = \\frac{MSR}{MSE} = \\frac{SSR/k}{SSE/(n - k - 1)}$, compared against $F_{\\text{crit}} = F(1-\\alpha, k, n-k-1)$. Reject $H_0: \\beta_1 = \\dots = \\beta_k = 0$ if $F > F_{\\text{crit}}$ (or $p < 0.05$).",
      hint: "Explained MS divided by Unexplained MS"
    },
    {
      id: "mr-f25",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "CI vs $t$-Test: When to Prefer Each?",
      back: "Prefer **CI** to understand effect **magnitude and precision (uncertainty)**; prefer **$t$-test** for formal hypothesis testing / deciding statistical significance against $0$.",
      hint: "Size & uncertainty (CI) vs binary significance (t-test)"
    },
    {
      id: "mr-f26",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "Multiple Linear Regression Matrix Form & Dimensions",
      back: "$\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$, where $\\mathbf{Y}$ is $n\\times 1$, $\\mathbf{X}$ is $n\\times(p+1)$ (first column = all $1$s), $\\boldsymbol{\\beta}$ is $(p+1)\\times 1$, $\\boldsymbol{\\varepsilon}$ is $n\\times 1$.",
      hint: "First column of $\\mathbf{X}$ is always $1$s"
    },
    {
      id: "mr-f27",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Matrix Normal Equations & OLS Estimator in MLR",
      back: "Normal equations: $(\\mathbf{X}^T\\mathbf{X})\\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^T\\mathbf{Y}$. When $\\det(\\mathbf{X}^T\\mathbf{X}) \\neq 0$: $\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{Y}$.",
      hint: "Derived from $\\frac{\\partial}{\\partial\\boldsymbol{\\beta}}(\\mathbf{Y}-\\mathbf{X}\\boldsymbol{\\beta})^T(\\mathbf{Y}-\\mathbf{X}\\boldsymbol{\\beta}) = \\mathbf{0}$"
    },
    {
      id: "mr-f28",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "Interpreting $\\beta_j$ in Multiple Regression",
      back: "$\\beta_j$ is the expected change in $Y$ for a 1-unit increase in predictor $X_j$, **holding all other predictors constant** (*ceteris paribus*).",
      hint: "Always include 'holding other predictors fixed'"
    },
    {
      id: "mr-f29",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Residual Variance $\\hat{\\sigma}^2$ and Residual $df$ in MLR",
      back: "$df_{\\text{res}} = n - p - 1$ (where $p$ = number of predictors excluding intercept), and $\\hat{\\sigma}^2 = \\frac{\\sum_{i=1}^n e_i^2}{n - p - 1} = \\frac{RSS}{n - p - 1}$.",
      hint: "Subtract $p$ slopes AND $1$ intercept"
    },
    {
      id: "mr-f30",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "Matrix Formula for Coefficient Standard Error in MLR",
      back: "$SE(\\hat{\\beta}_j) = \\sqrt{\\hat{\\sigma}^2 \\left[(\\mathbf{X}^T\\mathbf{X})^{-1}\\right]_{jj}}$, using the $j$-th diagonal element of $(\\mathbf{X}^T\\mathbf{X})^{-1}$.",
      hint: "Square root of $\\hat{\\sigma}^2$ times diagonal entry"
    },
    {
      id: "mr-f31",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Why Does Larger Sample Size $n$ Improve MLR $t$-Tests?",
      back: "Larger $n$ increases $df_{\\text{res}} = n - p - 1$ (lowering $t_{\\text{critical}}$) AND shrinks $SE(\\hat{\\beta}_j)$ (increasing $|t_j|$), making genuine predictors easier to detect.",
      hint: "Higher df $\\to$ lower $t_{\\text{crit}}$ and smaller SE"
    },
    {
      id: "mr-f32",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "Partial (Nested / Joint) $F$-Test Formula & Degrees of Freedom",
      back: "To test $q$ predictors jointly ($H_0$ drops $q$ variables from a $p$-predictor full model): $F = \\frac{(RSS_R - RSS_F)/q}{RSS_F/(n - p - 1)}$ with $df_1 = q$ and $df_2 = n - p - 1$.",
      hint: "Always divide by FULL model MSE in denominator"
    },
    {
      id: "mr-f33",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "Prediction Formula in Multiple Linear Regression",
      back: "$\\hat{Y}_{\\text{new}} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_{1,\\text{new}} + \\hat{\\beta}_2 X_{2,\\text{new}} + \\dots + \\hat{\\beta}_p X_{p,\\text{new}}$.",
      hint: "Plug new predictor values into the fitted equation"
    },
    {
      id: "mr-f34",
      lectureId: "rev",
      difficulty: "medium",
      front: "Key R Functions: `confint`, `anova`, `qt`, `qf`, `solve`",
      back: "`confint(m, level=0.95)` = CIs; `anova(m1, m2)` = nested F-test; `qt(1-a/2, df)` = two-sided $t_{\\text{crit}}$; `qf(1-a, df1, df2)` = upper-tail $F_{\\text{crit}}$; `solve(t(X) %*% X)` = $(\\mathbf{X}^T\\mathbf{X})^{-1}$.",
      hint: "Two-sided `qt` uses `1 - alpha/2`; upper-tail `qf` uses `1 - alpha`"
    }
  ],
  mockExam: {
    title: "Modern Regression — Full Mock Final Exam",
    durationMinutes: 120,
    totalMarks: 60,
    instructions: "Answer all sections. State statistical assumptions explicitly, verify normal equation / residual checks, and show every algebraic or matrix step in proofs and numerical derivations. Each MCQ carries 1 mark; written questions carry the indicated marks.",
    sections: [
      {
        name: "Section A: Concepts & Objective (Easy)",
        difficulty: "easy",
        marks: 18,
        mcqIds: ["mr-q1", "mr-q4", "mr-q6", "mr-q7", "mr-q8", "mr-q11", "mr-q13", "mr-q17", "mr-q20", "mr-q22"],
        writtenIds: ["mr-wr3", "mr-wr7"]
      },
      {
        name: "Section B: Applied Regression & Diagnostics (Medium)",
        difficulty: "medium",
        marks: 20,
        mcqIds: ["mr-q3", "mr-q10", "mr-q15", "mr-q18", "mr-q21", "mr-q24", "mr-q31", "mr-q34", "mr-q38"],
        writtenIds: ["mr-wr8", "mr-wr12"]
      },
      {
        name: "Section C: Formal Proofs, Derivations & Calculations (Hard)",
        difficulty: "hard",
        marks: 22,
        mcqIds: ["mr-q5", "mr-q12", "mr-q16", "mr-q29", "mr-q33", "mr-q36", "mr-q40"],
        writtenIds: ["mr-wr13", "mr-wr18"]
      }
    ]
  }
};
