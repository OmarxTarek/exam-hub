window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["machine-learning"] = {
  id: "machine-learning",
  code: "ML",
  name: "Machine Learning",
  examDate: "2027-01-04",
  accent: "#0F766E",
  examFormat: "MCQ + Written + Numerical Calculations",
  hasProofs: true,
  overview:
    "Comprehensive exam preparation module for Horus University Faculty of Artificial Intelligence Machine Learning (Lectures 01–07). Covers ML foundations (Mitchell's E-T-P framework, learning paradigms, challenges, validation, and No Free Lunch), End-to-End ML project engineering (California Housing, RMSE/MAE, histograms, imputation, scaling, pipelines, Grid/Randomized Search, Random Forests, confidence intervals, deployment, and model rot), Classification (MNIST, SGDClassifier, accuracy paradox, confusion matrix, Precision/Recall/F1, ROC/AUC vs. PR curves, OvA/OvO, augmentation, multilabel/multioutput), Training Models (Linear Regression, Batch/Stochastic/Mini-Batch Gradient Descent, Polynomial Regression, learning curves, Bias-Variance tradeoff, early stopping, Logistic Regression, Sigmoid & Log Loss), and Support Vector Machines (hard/soft margin, C, mandatory scaling, Polynomial & Gaussian RBF kernels, gamma, SVR with epsilon-insensitivity, and scalability).",
  sources: [
    "ML - Lecture 01.pdf",
    "ML - Lecture 02.pdf",
    "ML - Lecture 03.pdf",
    "ML - Lecture 04.pdf",
    "ML - Lecture 05.pdf",
    "ML - Lecture 06.pdf",
    "ML - Lecture 07.pdf",
    "ML - MCQs Lecture 1-2.pdf",
    "ML - MCQs Lecture 3-4.pdf",
    "ML - MCQs Lecture 5.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Introduction to Machine Learning",
      source: "ML - Lecture 01.pdf",
      weight: "Core",
      summary:
        "Defines AI vs. ML and Tom Mitchell's formal (E, T, P) learning framework, applies (T, P, E) to four real-world systems (disease diagnosis, customer churn, fraud detection, autonomous navigation), introduces core ML jargon (training set, instance, label, feature = attribute + value, predictors), and surveys industry applications across Facebook, Google, Amazon, and athletics."
    },
    {
      id: "lec-2",
      number: 2,
      title: "ML Types, Main Challenges, Validation & No Free Lunch",
      source: "ML - Lecture 02.pdf",
      weight: "Core",
      summary:
        "Classifies ML by supervision (Supervised, Unsupervised, Semi-Supervised, Self-Supervised, Reinforcement Learning), details RL components and Exploration vs. Exploitation, analyzes Bad Data vs. Bad Model (underfitting/overfitting and feature engineering), introduces Dev/Validation sets, Cross-Validation (K-Fold, Stratified K-Fold, LOOCV), Data Mismatch (Train-Dev), and the No Free Lunch Theorem."
    },
    {
      id: "lec-3",
      number: 3,
      title: "Chapter 02: End-to-End ML Project — Framing, EDA & Data Preparation",
      source: "ML - Lecture 03.pdf",
      weight: "High",
      summary:
        "Walks through the California Housing Prices workflow: problem framing (multiple vs. multivariate regression), performance measures (RMSE vs. MAE), dataset inspection (info(), histograms, skewness, unimodal/bimodal shapes, capped values), stratified test splitting via pd.cut(), Pearson correlation, missing-value handling (imputation), categorical encoding, feature scaling (Min-Max vs. Standardization), multimodal risks, and Scikit-Learn Pipelines."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Chapter 02 (Cont.): Model Training, Hyperparameter Tuning, Evaluation & Deployment",
      source: "ML - Lecture 04.pdf",
      weight: "High",
      summary:
        "Covers training Linear Regression, Decision Trees, and Random Forests; k-fold cross-validation; hyperparameter optimization with GridSearchCV (including pipeline memory caching) and RandomizedSearchCV; continuous, discrete, and categorical sampling distributions; Random Forest feature importance and error analysis; 95% confidence intervals on the test set; REST API deployment; and monitoring against sudden failure and gradual model rot."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Chapter 03: Classification & Performance Measures",
      source: "ML - Lecture 05.pdf",
      weight: "Core",
      summary:
        "Explores classification using MNIST (70,000 images, 28x28 = 784 features) and binary SGDClassifier; exposes the accuracy paradox on imbalanced cyber-attack data; formalizes Confusion Matrix, Precision, Recall (Sensitivity/TPR), F1 harmonic mean vs. arithmetic mean, Specificity (TNR), FPR (Fall-out), ROC/AUC vs. Precision-Recall curves, Multiclass strategies (OvA vs. OvO), Data Augmentation (image, audio, text), and Multilabel vs. Multioutput classification."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Chapter 04: Training Models — Linear, Gradient Descent, Polynomial & Logistic Regression",
      source: "ML - Lecture 06.pdf",
      weight: "Core",
      summary:
        "Develops Linear Regression via Least Squares and MSE; distinguishes Loss Functions from Performance Measures; compares Batch GD, Stochastic GD (simulated annealing & learning schedule), and Mini-Batch GD; covers feature scaling effects and stopping criteria; fits Polynomial Regression; diagnoses overfitting/underfitting via cross-validation, Learning Curves, Bias-Variance-Irreducible Error decomposition, and Early Stopping; and introduces Logistic Regression with Sigmoid and Log Loss."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Chapter 05: Support Vector Machines (SVM)",
      source: "ML - Lecture 07.pdf",
      weight: "Core",
      summary:
        "Presents SVM as maximum-margin ('widest street') learning governed by Support Vectors; contrasts Hard Margin vs. Soft Margin with slack penalty hyperparameter C; enforces StandardScaler pipelines; introduces nonlinear boundaries via Polynomial Features and the Kernel Trick (Polynomial kernel with degree/coef0, Gaussian RBF kernel with gamma); compares LinearSVC, SVC, and SGDClassifier(loss='hinge'); and covers epsilon-insensitive SVR, GridSearchCV tuning, and multiclass probabilities."
    }
  ],
  roadmap: [
    // ==================== EASY (7 items) ====================
    {
      id: "ml-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Tom Mitchell's (E, T, P) Definition & Core ML Jargon",
      frequency: "Lec 1 & MCQs 1-2 (Q1–Q5)",
      keyPoints: [
        "Traditional programming takes Rules + Data -> Answers; Machine Learning takes Data + Answers -> Learned Rules.",
        "Tom Mitchell (1997): A computer program learns from Experience ($E$) with respect to Task ($T$) and Performance measure ($P$) if its performance on $T$, measured by $P$, improves with $E$.",
        "Four lecture $(T, P, E)$ examples: Disease Diagnosis (accuracy on confirmed medical images), Customer Churn (precision/recall on interaction history), Fraud Detection (ratio of detected frauds on labeled transactions), Autonomous Navigation (successful trips without human intervention over miles driven).",
        "Core jargon: Training set (examples used to learn), Training instance/sample (one row), Label/target (desired output, e.g., spam or MPG), Feature = attribute + value (e.g., Mileage = 15,000), Predictors (set of input features)."
      ],
      examTrap:
        "Students often swap Task ($T$) and Performance ($P$). Remember: $T$ is the verb/action ('diagnosing diseases'), $P$ is the measurable metric ('percentage of correct diagnoses'), and $E$ is the historical dataset.",
      memoryHook: "T = To-do (Task), P = Percentage/Score (Performance), E = Examples (Experience)."
    },
    {
      id: "ml-r2",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "comparison",
      title: "Machine Learning Paradigms by Supervision",
      frequency: "Lec 2 & MCQs 1-2 (Q6–Q9)",
      keyPoints: [
        "Supervised Learning trains on labeled data $(X, y)$ and splits into Classification (discrete categories: spam, loan approval, facial recognition) and Regression (continuous numeric targets: house price, salary, MPG, temperature).",
        "Unsupervised Learning finds structure in unlabeled data $X$ without target labels.",
        "Semi-Supervised Learning mixes a small labeled set with a large unlabeled set; Self-Supervised Learning generates its own labels from input data.",
        "Critical exception: Logistic Regression has 'Regression' in its name but is used for Classification because it outputs class probabilities thresholded into discrete classes."
      ],
      comparisonTable: {
        headers: ["Paradigm", "Training Data", "Feedback / Goal", "Key Examples"],
        rows: [
          ["Supervised — Classification", "Labeled $(X, y)$, discrete $y$", "Predict class/category", "Spam filter, facial recognition, tumor benign/malignant, Logistic Regression"],
          ["Supervised — Regression", "Labeled $(X, y)$, continuous $y$", "Predict numeric quantity", "House pricing, stock/sales forecasting, salary, MPG"],
          ["Unsupervised", "Unlabeled $X$ only", "Discover hidden patterns/clusters", "Customer clustering, dimensionality reduction"],
          ["Semi- / Self-Supervised", "Mixed labeled+unlabeled / auto-generated labels", "Leverage abundant unlabeled data", "Large-scale vision/NLP pretraining"],
          ["Reinforcement Learning", "Environment interaction (no static labels)", "Maximize cumulative reward via policy", "Robotic locomotion (walking), game playing"]
        ]
      },
      examTrap:
        "Never classify Logistic Regression as a continuous regression forecasting model in MCQs — it is fundamentally a binary classification algorithm.",
      memoryHook: "Classification = Category (discrete); Regression = Real number (continuous); Logistic = Label probability."
    },
    {
      id: "ml-r3",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "theory",
      title: "Reinforcement Learning Components & Exploration vs. Exploitation",
      frequency: "Lec 2 & MCQs 1-2 (Q10–Q11)",
      keyPoints: [
        "Six key RL components: Agent (learner/decision-maker), Environment (space of interaction), State (current situation, e.g., robot position/speed/terrain), Actions (choices in the action space), Reward (positive reinforcement or negative penalty), and Policy (strategy mapping states to actions).",
        "Interaction loop: Observe state -> Take action -> Environment transitions to new state + emits reward -> Agent updates policy to maximize cumulative reward.",
        "Core RL tradeoff: Exploration (trying new actions to discover better long-term strategies) vs. Exploitation (using known actions that already yield good rewards).",
        "Robotic locomotion challenges: ensuring physical stability, high-dimensional movement spaces, and sim-to-real transfer."
      ],
      examTrap:
        "Don't confuse Policy with Reward: Reward is immediate feedback from the Environment, whereas Policy is the Agent's learned decision strategy.",
      memoryHook: "A-E-S-A-R-P: Agent in Environment sees State, picks Action via Policy, earns Reward."
    },
    {
      id: "ml-r4",
      difficulty: "easy",
      lectureId: "lec-3",
      type: "theory",
      title: "End-to-End ML Workflow, Data Inspection & Histogram Shapes",
      frequency: "Lec 3 & MCQs 3-4 (Q1–Q9)",
      keyPoints: [
        "Always experiment with real-world open datasets (Kaggle, OpenML, UCI, PapersWithCode, AWS, TensorFlow), not only artificial data.",
        "Project workflow order: (1) Look at the big picture, (2) Frame the problem, (3) Get the data, (4) Discover & visualize, (5) Prepare the data.",
        "Multiple regression uses multiple input features to predict 1 target; Multivariate regression predicts more than 1 dependent target variable.",
        "Quick inspection: info() reveals row count (20,640 districts), non-null counts (total_bedrooms has 20,433 -> 207 missing), and data types (ocean_proximity is text). Create a Test Set early to avoid data snooping bias; use pd.cut() to bin continuous median_income into 5 strata.",
        "Histogram shape: Unimodal (1 peak, mode) vs. Bimodal (2 peaks, e.g., mixed male/female heights). Symmetric = mirror halves (skewness = 0). Skewed Left = left tail is longer. Skewed Right (Positive Skew) = right tail is longer, with Mean and Median > Mode (scipy.stats.skew())."
      ],
      examTrap:
        "Skew direction follows the LONGER TAIL, not the peak! A longer right tail means positively skewed (skewed right), even though the mound sits on the left.",
      memoryHook: "Follow the tail, not the whale: Right tail = Skewed Right = Positive Skew."
    },
    {
      id: "ml-r5",
      difficulty: "easy",
      lectureId: "lec-5",
      type: "theory",
      title: "MNIST, Binary SGDClassifier & Confusion Matrix Anatomy",
      frequency: "Lec 5 & MCQs 5 (Q1–Q5)",
      keyPoints: [
        "MNIST ('Hello World' of ML): 70,000 handwritten digit images (60,000 train + 10,000 test), each $28 \\times 28 = 784$ pixel intensity features from $0$ (white) to $255$ (black), pre-shuffled so CV folds contain all digits and order-sensitive algorithms perform well.",
        "SGDClassifier handles very large datasets efficiently by processing one instance at a time (ideal for online learning); set random_state for reproducibility.",
        "Confusion Matrix entries: $TP$ (actual positive predicted positive — e.g., cyber attack caught), $TN$ (actual negative predicted negative), $FP$ (actual negative wrongly predicted positive — false alarm), $FN$ (actual positive wrongly predicted negative — missed attack / data lost).",
        "Accuracy $= \\frac{TP + TN}{TP + FP + FN + TN}$ misleads on imbalanced datasets: with 4 attacks and 96 non-attacks, a dumb all-negative classifier achieves $96\\%$ accuracy while catching $0$ attacks."
      ],
      examTrap:
        "Always check the rows vs. columns orientation of a confusion matrix before reading $FP$ and $FN$! Recall: $FP$ = False Alarm (predicted Positive, actually Negative); $FN$ = Missed Detection (predicted Negative, actually Positive).",
      memoryHook: "Second letter = what the model PREDICTED (P/N); First letter = whether that prediction was TRUE or FALSE."
    },
    {
      id: "ml-r6",
      difficulty: "easy",
      lectureId: "lec-6",
      type: "comparison",
      title: "Linear Regression, Least Squares & Loss Function vs. Performance Measure",
      frequency: "Lec 6 (High-Yield Predicted)",
      keyPoints: [
        "Linear Regression fits $\\hat{y} = \\theta_0 + \\theta_1 x_1 + \\dots + \\theta_n x_n = \\boldsymbol{\\theta}^T \\mathbf{x}$ (with $x_0 = 1$ for bias/intercept $\\theta_0$) using Gauss & Legendre's Method of Least Squares (minimizing vertical squared distances).",
        "Training minimizes Mean Squared Error $\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{1}{m}\\sum_{i=1}^m (\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)})^2$, which yields the exact same optimal $\\boldsymbol{\\theta}$ as minimizing RMSE because $\\sqrt{\\cdot}$ is strictly increasing.",
        "Two solving methods: (1) Closed-form Normal Equation, (2) Iterative Gradient Descent (Batch, Stochastic, Mini-batch).",
        "Distinguish Loss Function (differentiable objective minimized during training) from Performance Measure (real-world evaluation metric on unseen test data)."
      ],
      comparisonTable: {
        headers: ["Dimension", "Loss Function (Cost Function)", "Performance Measure (Metric)"],
        rows: [
          ["When used", "During training / optimization", "During validation & test evaluation"],
          ["Mathematical requirement", "Smooth and differentiable for gradient descent", "Does not need to be differentiable"],
          ["Primary purpose", "Guides parameter updates to fit training data", "Measures generalization and business goals"],
          ["Examples", "MSE (regression), Cross-Entropy / Log Loss (classification)", "RMSE, MAE, Accuracy, Precision, Recall, $F_1$, ROC AUC"]
        ]
      },
      examTrap:
        "Minimizing MSE gives the exact same optimal parameter vector $\\boldsymbol{\\theta}^*$ as minimizing RMSE, so we optimize MSE directly to avoid the square-root derivative.",
      memoryHook: "Loss = Learning lever (differentiable, train-time); Metric = Management scorecard (goal-aligned, test-time)."
    },
    {
      id: "ml-r7",
      difficulty: "easy",
      lectureId: "lec-7",
      type: "theory",
      title: "SVM Core Intuition: Widest Street, Hyperplanes & Support Vectors",
      frequency: "Lec 7 (High-Yield Predicted)",
      keyPoints: [
        "Support Vector Machine (SVM) is a supervised model for classification, regression (SVR), and outlier detection that separates classes with the widest possible empty street (maximum margin).",
        "The decision boundary sits in the middle of the street ($f(\\mathbf{x}) = \\mathbf{w}\\cdot\\mathbf{x} + b = 0$); in high dimensions it is a flat hyperplane. Sign of $f(\\mathbf{x})$ gives the predicted class; distance from the line reflects confidence.",
        "Support Vectors are ONLY the training instances touching the edges of the street (or violating it in soft margin). Removing non-support vectors (e.g., 17 of 20 fruits) does NOT change the boundary; moving a support vector DOES.",
        "SVM excels on small-to-medium datasets and high-dimensional tasks where features $\\gg$ samples (text/spam, handwriting/faces, cancer gene data)."
      ],
      examTrap:
        "Training accuracy cannot distinguish between a narrow risky separating line and a wide safe street (both score 100% on linearly separable training data) — SVM maximizes margin for better generalization.",
      memoryHook: "SVM = Street Value Maximizer: only the border guards (Support Vectors) hold up the curb."
    },

    // ==================== MEDIUM (7 items) ====================
    {
      id: "ml-r8",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "comparison",
      title: "Bad Data, Feature Engineering & Overfitting vs. Underfitting",
      frequency: "Lec 2 & MCQs 1-2 (Q12–Q15, Q23)",
      keyPoints: [
        "Two root causes of ML failure: Bad Data and Bad Model.",
        "Bad Data types: Insufficient data, Nonrepresentative data (Sampling Noise — random chance inversely related to sample size — vs. Sampling Bias — systematic collection flaw), Poor-quality (noisy/erroneous), Incomplete (missing values), Inconsistent (date formats DD/MM vs MM/DD), Outdated, and Irrelevant features.",
        "Four pillars of Feature Engineering: Feature Creation (combining variables, encoding), Transformation (scaling, log transform for skew), Extraction (raw text/images -> TF-IDF, embeddings), and Selection (dropping irrelevant/redundant features)."
      ],
      comparisonTable: {
        headers: ["Aspect", "Underfitting (High Bias)", "Overfitting (High Variance)"],
        rows: [
          ["Core Cause", "Model too simple / too few parameters", "Model too complex / small or noisy dataset"],
          ["Training Performance", "Poor (high error, low accuracy)", "Very high (e.g., 99% accuracy)"],
          ["Validation/Test Performance", "Poor (close to training error)", "Poor (large gap vs. training, e.g., 60%)"],
          ["Behavior", "Misses underlying data patterns", "Memorizes training noise & fluctuations"],
          ["Remedies", "Increase model complexity, feature engineering, reduce regularization", "Simplify model, apply regularization, gather more data, cross-validation, feature selection, clean noise"]
        ]
      },
      examTrap:
        "Adding more training data helps OVERFITTING (high variance), NOT underfitting (high bias) — a too-simple model still fails even with huge data!",
      memoryHook: "Underfit = Under-powered (needs more brain/features); Overfit = Over-memorized (needs regularization/more data/simpler model)."
    },
    {
      id: "ml-r9",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "comparison",
      title: "Model Validation: Holdout Dev Set, K-Fold, Stratified K-Fold, LOOCV & Train-Dev",
      frequency: "Lec 2 & MCQs 1-2 (Q16–Q21)",
      keyPoints: [
        "Never tune hyperparameters on the Test Set: measuring generalization error repeatedly on the test set adapts hyperparameters to it (data leakage), causing optimistic estimates (e.g., 5% test error -> 15% production error).",
        "Holdout validation workflow: Split into Train / Validation (Dev) / Test -> Train candidates on reduced Train -> Pick best on Dev -> Retrain best on FULL Train (Train + Dev) -> Evaluate once on Test.",
        "Cross-validation repeats splitting $k$ times and averages scores to reduce evaluation variance.",
        "Data Mismatch solution (Train-Dev set): hold out a slice of the TRAINING distribution. High error on Train-Dev -> Overfitting; Low error on Train-Dev but high error on Dev -> Data Mismatch."
      ],
      comparisonTable: {
        headers: ["Validation Method", "How It Splits Data", "Best Use Case", "Key Tradeoff"],
        rows: [
          ["Holdout (Dev Set)", "Single Train / Dev / Test split", "Large datasets, iterative tuning, Early Stopping", "Fast, but score depends on one split"],
          ["K-Fold CV", "$k$ equal folds; train on $k-1$, validate on 1, repeat $k$ times", "General medium datasets", "More reliable estimate; $k\\times$ training cost"],
          ["Stratified K-Fold", "K-Fold preserving class proportions in every fold", "Imbalanced classification datasets", "Prevents folds missing minority classes"],
          ["LOOCV ($k = m$)", "1 sample for test, $m-1$ for train, repeated $m$ times", "Very small datasets", "Thorough, but computationally expensive"],
          ["Train-Dev Set", "Held-out slice from training distribution", "When training & production distributions differ", "Separates Overfitting from Data Mismatch"]
        ]
      },
      examTrap:
        "In K-Fold CV with $k=5$, the model is trained and evaluated 5 times (NOT trained once and evaluated 5 times). In LOOCV, $k = m$ (total samples).",
      memoryHook: "Train learns weights, Dev picks dials, Test grades once, Train-Dev diagnoses mismatch."
    },
    {
      id: "ml-r10",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "comparison",
      title: "Data Preparation: Imputation, Feature Scaling, Multimodal Risks & Pipelines",
      frequency: "Lec 3 & MCQs 3-4 (Q10, Q19)",
      keyPoints: [
        "Automate preprocessing via reusable functions and Scikit-Learn's Pipeline class to ensure identical transformations on train, validation, test, and live production data.",
        "Three ways to handle NaN missing values: (1) drop rows/districts via dropna(), (2) drop the entire attribute, (3) Imputation (fill with zero, mean, or median).",
        "Why scaling matters: e.g., total_rooms (6 to 39,320) vs. median_income (0 to 15) causes unscaled models to ignore smaller-scale features.",
        "Multimodal feature distributions violate unimodal/Gaussian assumptions, causing one mode to dominate or K-means/classifiers to misassign modes as separate classes.",
        "Scikit-Learn Design API: Estimators (fit), Transformers (transform / fit_transform), Predictors (predict / score); Custom Transformers wrap NumPy functions."
      ],
      comparisonTable: {
        headers: ["Scaling Method", "Formula", "Output Range / Stats", "Scikit-Learn Class & Trait"],
        rows: [
          ["Min-Max Scaling (Normalization)", "$x' = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$", "Bounded strictly to $[0, 1]$", "MinMaxScaler; sensitive to extreme outliers"],
          ["Standardization (Z-score)", "$z = \\frac{x - \\mu}{\\sigma}$", "Mean $\\mu' = 0$, Std $\\sigma' = 1$ (unbounded)", "StandardScaler; much less affected by outliers; mandatory for SVM & GD"]
        ]
      },
      examTrap:
        "Always fit scalers and imputers ONLY on the training set (inside a Pipeline), then call transform() on validation/test sets to avoid leakage.",
      memoryHook: "Min-Max squeezes into [0,1]; Standardizer centers at 0 with unit spread."
    },
    {
      id: "ml-r11",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "comparison",
      title: "Hyperparameter Tuning (GridSearchCV vs. RandomizedSearchCV) & Sampling Distributions",
      frequency: "Lec 4 & MCQs 3-4 (Q12–Q16, Q19)",
      keyPoints: [
        "Hyperparameters (learning rate, regularization strength, NN layers, SVM kernel, $k$ in k-NN) are external configuration settings set BEFORE training — they are NOT learned from training data.",
        "Pipeline caching: setting Pipeline's memory hyperparameter to a directory path caches expensive fitted transformers during GridSearchCV.",
        "California Housing fine-tuning result: GridSearchCV reduced RandomForestRegressor CV RMSE from 47,019 (default) down to 44,042.",
        "Choosing sampling distributions for RandomizedSearchCV: Continuous hyperparameters (learning rate, regularization) -> Uniform or Log-Uniform; Discrete (layers, $k$ in k-NN) -> Uniform Discrete; Categorical (SVM kernel, activation) -> Simple Uniform."
      ],
      comparisonTable: {
        headers: ["Feature", "GridSearchCV", "RandomizedSearchCV"],
        rows: [
          ["Search Strategy", "Exhaustively tries every combination in grid", "Samples fixed budget of random combinations from lists/distributions"],
          ["Best When", "Small number of hyperparameters & few discrete values", "High-dimensional, complex spaces or little prior knowledge"],
          ["Budget Control", "Grows exponentially with parameters", "Directly controlled via number of iterations"],
          ["Advantages", "Guaranteed to test every specified grid point", "Efficient, scalable, explores more unique values per parameter"]
        ]
      },
      examTrap:
        "Exam MCQ favorite: 'Do configuration settings (hyperparameters) learn from data?' -> NO! Parameters (like weights $\\theta$) are learned from data; hyperparameters are set prior to training and evaluated via validation/CV.",
      memoryHook: "Parameters = Learned inside; Hyperparameters = Dialed outside (Grid for small, Random for tall)."
    },
    {
      id: "ml-r12",
      difficulty: "medium",
      lectureId: "lec-4",
      type: "theory",
      title: "Random Forest Feature Importance, 95% Confidence Intervals & Model Rot",
      frequency: "Lec 4 & MCQs 3-4 (Q13, Q17–Q20)",
      keyPoints: [
        "A single Decision Tree makes yes/no splits and easily overfits specific details; Random Forest builds many trees on random subsets of data and features, taking a majority vote (classification) or average (regression).",
        "Feature Importance in Random Forest: trees split to maximize node purity (reduce uncertainty/disorder); features that frequently yield large purity/accuracy gains accumulate higher importance scores.",
        "Error Analysis inspects individual failure cases to determine whether errors are random or systematic and what fixes them.",
        "95% Confidence Interval quantifies uncertainty in the test-set generalization error — essential before deploying a model that looks only slightly better (e.g., 0.1% improvement).",
        "Deployment & Monitoring: serialize/load best model or expose via REST API (HTTP). Monitor continuously for (1) sudden drops (broken infrastructure) and (2) gradual decay (**Model Rot**, as real-world data drifts away from last year's training data). Automate retraining, compare old vs. new models on updated test data, monitor input anomalies, and keep model/data backups for rollback."
      ],
      examTrap:
        "Model rot is NOT a sudden server crash — it is slow, silent accuracy decay caused by training on stale data as the live world changes.",
      memoryHook: "Sudden drop = Infrastructure snap; Slow decay = Model rot (retrain & compare)."
    },
    {
      id: "ml-r13",
      difficulty: "medium",
      lectureId: "lec-5",
      type: "comparison",
      title: "Classification Metrics (Precision, Recall, F1, ROC/AUC vs. PR) & Multiclass/Multilabel/Multioutput",
      frequency: "Lec 5 & MCQs 5 (Q6–Q35)",
      keyPoints: [
        "Precision $= \\frac{TP}{TP+FP}$ (accuracy of positive predictions — minimize $FP$, e.g., safe videos for kids). Recall / Sensitivity / $TPR = \\frac{TP}{TP+FN}$ (fraction of actual positives detected — minimize $FN$, e.g., shoplifters/cancer).",
        "$F_1 = \\frac{2}{\\frac{1}{P}+\\frac{1}{R}} = \\frac{2PR}{P+R}$ is the harmonic mean: it penalizes extreme imbalances heavily (e.g., $P=0.80, R=0.33 \\implies \\text{Arithmetic Mean}=0.565$, but $F_1=0.47$).",
        "Specificity / $TNR = \\frac{TN}{TN+FP}$; Fall-out / $FPR = \\frac{FP}{TN+FP} = 1 - TNR$. ROC plots $TPR$ vs. $FPR$: perfect classifier hits top-left $(0,1)$ with $\\text{AUC}=1.0$; random classifier follows diagonal with $\\text{AUC}=0.5$ (`roc_auc_score`). Use Precision-Recall curve over ROC for imbalanced data when positives are rare.",
        "Multiclass (multinomial) classifiers: Native (`LogisticRegression`, `RandomForestClassifier`, `GaussianNB`) vs. binary-only (`SGDClassifier`, `SVC`). OvA/OvR trains $N$ classifiers and picks highest confidence score; OvO trains $\\frac{N(N-1)}{2}$ pairwise classifiers and uses majority vote.",
        "Data Augmentation prevents overfitting: Image (rotation, flipping, scaling, cropping, noise), Audio (pitch shifting, time stretching), Text (synonym replacement, random insertion/deletion)."
      ],
      comparisonTable: {
        headers: ["Classification Type", "Output Structure", "Class Constraint", "Lecture Example"],
        rows: [
          ["Binary", "1 label $\\in \\{0, 1\\}$", "Exactly 2 mutually exclusive classes", "MNIST 5-detector, spam vs. ham"],
          ["Multiclass (Multinomial)", "1 label $\\in \\{1, \\dots, N\\}$", "$>2$ mutually exclusive classes", "MNIST digits 0–9, Dog/Cat/Bird"],
          ["Multilabel", "Vector of binary labels, e.g., $[1, 0, 1]$", "Multiple simultaneous yes/no tags (binary per tag)", "Face recognition [Alice, Bob, Charlie], news topics"],
          ["Multioutput", "Vector where each label is multiclass", "Multiple outputs, each having $>2$ possible classes (often interdependent)", "Environmental sensor (Temp: Moderate, AQI: Unhealthy, Noise: Loud)"]
        ]
      },
      examTrap:
        "Never confuse Specificity ($TNR = \\frac{TN}{TN+FP}$) with Sensitivity ($TPR = \\text{Recall} = \\frac{TP}{TP+FN}$), and remember ROC plots Sensitivity vs. $(1 - \\text{Specificity})$, NOT vs. Specificity!",
      memoryHook: "PR for Rare Positives; ROC for Balanced; OvA = N scores, OvO = Pairs vote."
    },
    {
      id: "ml-r14",
      difficulty: "medium",
      lectureId: "lec-6",
      type: "comparison",
      title: "Polynomial Regression, Learning Curves & Early Stopping",
      frequency: "Lec 6 (High-Yield Predicted)",
      keyPoints: [
        "Polynomial Regression models nonlinear curves by adding powers of features ($x^2, x^3, \\dots, x^d$) as new columns and fitting a standard Linear Regression model on the extended features.",
        "A polynomial of degree $d > 1$ oscillates at most $d - 1$ times. Higher degree adds parameters and increases sensitivity to outliers and overfitting.",
        "Learning Curves plot training error and validation error against training data size or iterations: Underfitting -> both errors high, flat, close together; Good Fit -> both drop and converge low with small gap; Overfitting -> low train error, high validation error, wide gap (or val error starts rising).",
        "Early Stopping is a simple, efficient regularization method that monitors validation error per epoch and halts when it begins to rise, rolling back to the lowest-validation-error parameters. With noisy SGD/mini-batch curves, wait several epochs to confirm sustained degradation before rolling back."
      ],
      examTrap:
        "With Stochastic or Mini-Batch GD, DO NOT stop at the very first tiny uptick in validation error — the curve is noisy and may drop again; wait until it stays above the minimum for several epochs, then roll back.",
      memoryHook: "Flat & High = Underfit; Wide Gap = Overfit; Roll back to the valley floor (Early Stopping)."
    },

    // ==================== HARD (7 items) ====================
    {
      id: "ml-r15",
      difficulty: "hard",
      lectureId: "lec-2",
      type: "proof",
      title: "No Free Lunch (NFL) Theorem & Task-Specific Model Selection",
      frequency: "Lec 2 & MCQs 1-2 (Q22)",
      keyPoints: [
        "Formulated by David Wolpert & William Macready (mid-1990s / Wolpert 1996): no single optimization algorithm or ML model is universally superior across all possible problems.",
        "Mathematical principle: when performance is averaged uniformly over all possible data distributions/problems without domain assumptions, every algorithm achieves the exact same expected performance.",
        "Lecture illustration: Algorithm A scores $[90, 70, 80, 60]$ (avg $= 75$) while Algorithm B scores $[70, 90, 80, 60]$ (avg $= 75$) — A wins Problem 1, B wins Problem 2, both tie on average.",
        "Practical consequence: model selection is never 'one-size-fits-all'; effectiveness depends on matching the model's inductive assumptions (e.g., linearity, smoothness, margin) to the dataset's structure and validating empirically."
      ],
      examTrap:
        "NFL does NOT say all algorithms perform identically on YOUR specific dataset — it says they average out equally across ALL possible problems when no prior assumptions are made.",
      memoryHook: "Win on one problem, pay on another — average score across all worlds is always a tie."
    },
    {
      id: "ml-r16",
      difficulty: "hard",
      lectureId: "lec-3",
      type: "numerical",
      title: "Regression Error Metrics: RMSE vs. MAE Sensitivity & Stratified Splitting",
      frequency: "Lec 3 (High-Yield Numerical)",
      keyPoints: [
        "Root Mean Square Error: $\\text{RMSE}(\\mathbf{X}, h) = \\sqrt{\\frac{1}{m}\\sum_{i=1}^m \\left(h(\\mathbf{x}^{(i)}) - y^{(i)}\\right)^2}$ measures the standard deviation of prediction errors (corresponds to Euclidean / $\\ell_2$ norm).",
        "Mean Absolute Error (Average Absolute Deviation): $\\text{MAE}(\\mathbf{X}, h) = \\frac{1}{m}\\sum_{i=1}^m \\left|h(\\mathbf{x}^{(i)}) - y^{(i)}\\right|$ corresponds to Manhattan / $\\ell_1$ norm.",
        "Outlier sensitivity: squaring errors in RMSE amplifies large errors disproportionately, so $\\text{RMSE} \\ge \\text{MAE}$ always (equality holds only when all absolute errors are identical). Prefer MAE when many extreme outliers exist.",
        "Stratified splitting for regression: when a continuous feature like median_income strongly predicts the target, bin it via pd.cut() (e.g., 5 categories: $0$–$1.5$, $1.5$–$3$, $3$–$4.5$, $4.5$–$6$, $>6$) so train and test sets preserve the exact income stratum distribution."
      ],
      examTrap:
        "Forgetting the square root in RMSE gives MSE (squared units, e.g., $\\text{dollars}^2$) instead of RMSE (original target units, e.g., dollars).",
      memoryHook: "RMSE squares big blunders (outlier-sensitive); MAE weighs every dollar of error linearly."
    },
    {
      id: "ml-r17",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "comparison",
      title: "Gradient Descent Variants: Batch GD, SGD (Simulated Annealing) & Mini-Batch GD",
      frequency: "Lec 6 (Core Exam Topic)",
      keyPoints: [
        "Gradient vector (Nabla): $\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta} - \\mathbf{y})$, pointing uphill. Parameter update goes downhill: $\\boldsymbol{\\theta}^{(\\text{next})} = \\boldsymbol{\\theta} - \\eta\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$.",
        "Learning rate $\\eta$: too small -> slow convergence; too large -> overshoots valley and diverges. Stopping criterion: stop when $\\|\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}\\| < \\epsilon$.",
        "Linear Regression MSE is convex (bowl-shaped, single global minimum, continuous slope) -> GD is guaranteed to converge near the global minimum if $\\eta$ is not too large. Without feature scaling (`StandardScaler`), the bowl elongates and GD zig-zags slowly.",
        "SGD Simulated Annealing: decay $\\eta$ over time using a Learning Schedule (start large to escape local minima, shrink gradually to settle near the global minimum). Shrinking too fast freezes halfway."
      ],
      comparisonTable: {
        headers: ["Property", "Batch Gradient Descent", "Stochastic GD (SGD)", "Mini-Batch GD"],
        rows: [
          ["Data per step", "Full training set ($m$ instances)", "1 random instance", "Small random batch (e.g., 32, 64, 128)"],
          ["Speed on huge $m$", "Very slow (recomputes full set every step)", "Very fast per step", "Fast + GPU vectorized operations"],
          ["Out-of-core support", "No (needs whole dataset in memory)", "Yes (1 instance in memory)", "Yes (only mini-batch in memory)"],
          ["Convergence path", "Smooth, stops right at minimum", "Bouncy; never fully settles without learning schedule", "Less erratic than SGD; closer to minimum"],
          ["Escaping local minima", "Easily trapped in non-convex functions", "Best chance to jump out of local minima", "Good balance of escape & stability"]
        ]
      },
      examTrap:
        "Batch GD scales WELL with the number of features $n$ (much faster than the Normal Equation when $n$ is large), even though it is slow when the number of instances $m$ is huge!",
      memoryHook: "Batch = smooth & heavy; SGD = bouncy escapist needing a cooling schedule; Mini-Batch = GPU sweet spot."
    },
    {
      id: "ml-r18",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "theory",
      title: "Bias-Variance-Irreducible Error Decomposition & Regularization",
      frequency: "Lec 6 (Core Theory)",
      keyPoints: [
        "Generalization Error decomposes into three distinct sources: $\\text{Generalization Error} = \\text{Bias} + \\text{Variance} + \\text{Irreducible Error}$.",
        "Bias: error from wrong/oversimplified model assumptions (e.g., fitting a straight line $y = \\theta_0 + \\theta_1 x$ to quadratic data) -> causes Underfitting.",
        "Variance: error from excessive sensitivity to small fluctuations/noise in training data (e.g., high-degree polynomial $y = \\theta_0 + \\dots + \\theta_4 x^4$ with many degrees of freedom) -> causes Overfitting.",
        "Irreducible Error: inherent noise in the data itself — cannot be reduced by changing the model; can ONLY be reduced by cleaning data (fixing broken sensors, removing outliers).",
        "Regularization reduces overfitting by constraining model complexity — either by adding a complexity penalty to the loss function, reducing polynomial degree, or applying Early Stopping."
      ],
      examTrap:
        "No matter how perfect your model or how large your dataset is, you can NEVER eliminate Irreducible Error by tuning the algorithm — only data cleaning reduces it.",
      memoryHook: "More complexity: Bias drops, Variance pops; Irreducible stays until data is scrubbed."
    },
    {
      id: "ml-r19",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "derivation",
      title: "Logistic Regression, Sigmoid Function Properties & Log Loss",
      frequency: "Lec 6 (High-Yield Predicted)",
      keyPoints: [
        "Logistic Regression (Logit Regression) solves binary (dichotomous) classification as a continuous perceptron predicting class-1 probability $\\hat{p} = h_{\\boldsymbol{\\theta}}(\\mathbf{x}) = \\sigma(\\boldsymbol{\\theta}^T \\mathbf{x}) \\in (0, 1)$.",
        "Sigmoid (Logistic) function: $\\sigma(z) = \\frac{1}{1 + e^{-z}}$, squashing $(-\\infty, +\\infty)$ into $(0, 1)$. Key limits: $\\lim_{z\\to+\\infty}\\sigma(z)=1$, $\\lim_{z\\to-\\infty}\\sigma(z)=0$, $\\sigma(0)=0.5$. It never outputs exact $0$ or $1$ for finite $z$ and has a smooth derivative $\\sigma'(z) = \\sigma(z)(1-\\sigma(z))$ (unlike the step function).",
        "Decision rule: predict $\\hat{y} = 1$ if $\\hat{p} \\ge 0.5$ (i.e., $\\boldsymbol{\\theta}^T \\mathbf{x} \\ge 0$), else $\\hat{y} = 0$.",
        "Log Loss (Cross-Entropy Loss): built on probability ($P(y=1)=\\hat{p}$, $P(y=0)=1-\\hat{p}$). For a single instance: $c(\\boldsymbol{\\theta}) = -\\ln(\\hat{p})$ if $y=1$, and $-\\ln(1-\\hat{p})$ if $y=0$. Combined: $J(\\boldsymbol{\\theta}) = -\\frac{1}{m}\\sum_{i=1}^m [y^{(i)}\\ln(\\hat{p}^{(i)}) + (1-y^{(i)})\\ln(1-\\hat{p}^{(i)})]$. Gives tiny loss for confident correct predictions and huge loss for confident wrong predictions."
      ],
      examTrap:
        "Logistic Regression outputs probabilities strictly in the open interval $(0, 1)$ — no finite input produces an exact $0$ or $1$. Also, a positive score $z > 0$ maps to $\\sigma(z) > 0.5$, while $z = 0$ maps to exactly $0.5$.",
      memoryHook: "Sigmoid squashes scores to (0,1); Log Loss punishes confident blunders toward infinity."
    },
    {
      id: "ml-r20",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "comparison",
      title: "SVM Hard vs. Soft Margin, Hyperparameter C & Kernel Trick (Poly vs. RBF)",
      frequency: "Lec 7 (Core Exam Topic)",
      keyPoints: [
        "Hard Margin SVM forbids ANY margin violations — works only on clean, linearly separable data and fails or severely overfits on a single outlier.",
        "Soft Margin SVM allows slack violations $\\xi_i$ and minimizes $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$, balancing a wide street (small $\\|\\mathbf{w}\\|$) against few violations.",
        "Hyperparameter $C$ = price of a violation: Small $C$ (e.g., $0.01$) -> wide street, cheap mistakes (may underfit); Large $C$ (e.g., $1000$) -> narrow street bending to outliers (may overfit).",
        "Mandatory Rule: ALWAYS apply `StandardScaler` ($z=(x-\\mu)/\\sigma$) inside `make_pipeline` before SVM because margin width depends on Euclidean distances.",
        "Kernel Trick: computes the high-dimensional dot product $K(\\mathbf{a},\\mathbf{b})$ directly from original points WITHOUT generating huge explicit polynomial/similarity columns."
      ],
      comparisonTable: {
        headers: ["Kernel", "Formula $K(\\mathbf{a}, \\mathbf{b})$", "Active Hyperparameters", "Effect of Increasing Complexity"],
        rows: [
          ["Linear", "$\\mathbf{a}\\cdot\\mathbf{b}$", "$C$ only", "Higher $C$ -> narrower street, fits training tightly (risk: overfit)"],
          ["Polynomial (`poly`)", "$(\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})^d$", "$C$, `degree` ($d$), `coef0`, $\\gamma$", "Higher `degree` -> more bends/wiggly curve ($d=1$ underfits, $d=15$ overfits)"],
          ["Gaussian RBF (`rbf`, default)", "$\\exp(-\\gamma \\|\\mathbf{a} - \\mathbf{b}\\|^2)$", "$C$, $\\gamma$", "Higher $\\gamma$ -> narrow 'spotlight' islands around points (overfit); Low $\\gamma$ -> smooth 'floodlight' (underfit)"],
          ["Sigmoid", "$\\tanh(\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})$", "$C$, `coef0`, $\\gamma$", "Rarely needed in practice"]
        ]
      },
      examTrap:
        "Students often invert the effect of $C$ and $\\gamma$: BOTH LARGE $C$ and LARGE $\\gamma$ increase overfitting! If an RBF SVM is overfitting, REDUCE $C$ and/or REDUCE $\\gamma$.",
      memoryHook: "Big C = Strict Cop (narrow street, overfits); Big gamma = Tiny Spotlight (islands, overfits)."
    },
    {
      id: "ml-r21",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "algorithm",
      title: "Support Vector Regression (SVR), Scalability & Practical SVM Workflow",
      frequency: "Lec 7 (High-Yield Predicted)",
      keyPoints: [
        "SVR reverses SVM classification: instead of keeping instances OUT of the street, SVR tries to fit as many instances as possible INSIDE a street of half-width $\\epsilon$ (`epsilon`).",
        "$\\epsilon$-insensitivity: instances inside the street incur zero penalty and do NOT affect the model; only points outside the street become Support Vectors. Large $\\epsilon$ (e.g., 3) -> wide street, fewer SVs (4), simpler/smoother model; Small $\\epsilon$ (e.g., 0.3) -> narrow street, many SVs (30), hugs data closely.",
        "Kernel selection workflow: Try `LinearSVC` first (fast, sparse/text data) -> if underfitting, try `SVC(kernel='rbf')` (default) -> try `kernel='poly'` if feature interactions matter -> compare via CV.",
        "Scalability: `LinearSVC` scales $\\approx$ linearly with instances $m$; kernel `SVC` slows down rapidly (best up to tens of thousands); `SGDClassifier(loss='hinge')` trains a linear SVM out-of-core on huge datasets.",
        "Multiclass & Probabilities: Scikit-Learn handles multiclass SVM automatically via OvO or OvR. `decision_function()` gives fast signed distances; `SVC(probability=True)` enables `predict_proba()` but is slower because it runs extra internal cross-validation calibration."
      ],
      examTrap:
        "In SVM Classification, trouble points are INSIDE the street; in SVR, trouble points are OUTSIDE the street — adding new points inside the $\\epsilon$-tube does not change SVR predictions at all!",
      memoryHook: "SVC pushes points OUT of the street; SVR pulls points INto the $\\epsilon$-street."
    }
  ],
  walkthroughs: [
    {
      id: "ml-w1",
      kind: "algorithm",
      difficulty: "easy",
      lectureId: "lec-1",
      source: "ML - Lecture 01.pdf",
      title: "Formulating Tom Mitchell's (T, P, E) Framework for Real-World ML Systems",
      statement:
        "Using Tom Mitchell's (1997) formal definition of Machine Learning, specify the Task ($T$), Performance Measure ($P$), and Experience ($E$) for: (a) a Medical Disease Diagnosis System, (b) a Customer Churn Prediction System, (c) a Credit Card Fraud Detection System, and (d) an Autonomous Vehicle Navigation System.",
      prerequisites: [
        "Tom Mitchell (1997): A program learns from Experience $E$ w.r.t. Task $T$ and Performance $P$ if its performance on $T$, as measured by $P$, improves with $E$.",
        "Distinction between action ($T$), quantitative metric ($P$), and training dataset ($E$)."
      ],
      steps: [
        {
          label: "Step 1: Disease Diagnosis System",
          content:
            "Task ($T$): Diagnosing diseases from medical imaging. Performance ($P$): Accuracy of diagnosis (percentage of correct diagnoses compared to ground truth). Experience ($E$): Number and variety of medical images with confirmed diagnoses used for training."
        },
        {
          label: "Step 2: Customer Churn Prediction",
          content:
            "Task ($T$): Predicting which customers are likely to stop using services/products. Performance ($P$): Precision and recall of churn predictions. Experience ($E$): Historical data on customer interactions, purchases, and retention."
        },
        {
          label: "Step 3: Fraud Detection System",
          content:
            "Task ($T$): Identifying fraudulent credit card transactions. Performance ($P$): Ratio of frauds correctly identified to total transactions processed. Experience ($E$): Datasets of transaction histories with labeled fraudulent and non-fraudulent transactions."
        },
        {
          label: "Step 4: Autonomous Vehicle Navigation",
          content:
            "Task ($T$): Safe and efficient navigation of a vehicle in an urban environment. Performance ($P$): Number of successful trips without human intervention. Experience ($E$): Accumulated miles driven and variety of traffic scenarios encountered."
        }
      ],
      finalAnswer:
        "Each ML problem is completely specified by an action-oriented Task ($T$), an objective measurable metric ($P$), and a historical/interactive source of training Experience ($E$).",
      commonMistakes: [
        "Writing an algorithm name (e.g., 'Neural Network') as $E$ instead of the dataset/experience.",
        "Writing execution speed ('time to process an image') as $P$ instead of the task quality metric (accuracy, precision/recall, or intervention-free trips)."
      ],
      markingTip:
        "Present your answer as a clean 3-bullet $(T, P, E)$ block per system so every grading rubric item is immediately visible."
    },
    {
      id: "ml-w2",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-2",
      source: "ML - Lecture 02.pdf",
      title: "Verifying the No Free Lunch (NFL) Theorem & Diagnosing Overfitting vs. Data Mismatch",
      statement:
        "(Part A) Two ML algorithms A and B are evaluated across 4 distinct problems with accuracy scores: Problem 1 (A=90, B=70), Problem 2 (A=70, B=90), Problem 3 (A=80, B=80), Problem 4 (A=60, B=60). Compute each algorithm's average performance and state what this demonstrates. (Part B) Suppose an image classifier trained on web photos (training distribution) is evaluated on mobile-app user photos (dev distribution). Diagnose two cases: Case 1 (Train error = 1%, Train-Dev error = 14%, Dev error = 15%) and Case 2 (Train error = 1%, Train-Dev error = 2%, Dev error = 15%).",
      prerequisites: [
        "No Free Lunch Theorem (Wolpert & Macready, 1996).",
        "Train / Train-Dev / Dev error decomposition for Data Mismatch."
      ],
      steps: [
        {
          label: "Step 1: Compute average performance for Algorithm A and Algorithm B",
          content:
            "For Algorithm A: $\\text{Avg}_A = \\frac{90 + 70 + 80 + 60}{4} = \\frac{300}{4} = 75$. For Algorithm B: $\\text{Avg}_B = \\frac{70 + 90 + 80 + 60}{4} = \\frac{300}{4} = 75$."
        },
        {
          label: "Step 2: Interpret via the No Free Lunch (NFL) Theorem",
          content:
            "Although Algorithm A beats B on Problem 1 (+20) and Algorithm B beats A on Problem 2 (+20), both average to $75$. Without problem-specific assumptions, no single algorithm is universally superior across all problems; model choice must match the data's structure."
        },
        {
          label: "Step 3: Diagnose Case 1 using the Train-Dev Set",
          content:
            "In Case 1, Train error $= 1\\%$ and Train-Dev error $= 14\\%$ (a $13\\%$ jump on data from the SAME distribution as training), while Dev error $= 15\\%$ (only $+1\\%$ more). Diagnosis: **Overfitting (High Variance)**, because the model fails to generalize even to unseen examples from the training distribution."
        },
        {
          label: "Step 4: Diagnose Case 2 using the Train-Dev Set",
          content:
            "In Case 2, Train error $= 1\\%$ and Train-Dev error $= 2\\%$ (only $+1\\%$ gap -> model generalizes well on the training distribution), whereas Dev error jumps to $15\\%$ ($+13\\%$ gap). Diagnosis: **Data Mismatch**, because the web-photo training distribution does not match mobile-app production photos."
        }
      ],
      finalAnswer:
        "Part A: $\\text{Avg}_A = \\text{Avg}_B = 75$, illustrating the No Free Lunch Theorem. Part B: Case 1 = Overfitting (remedy: regularize/more data/simplify); Case 2 = Data Mismatch (remedy: collect/augment training data closer to the mobile-app distribution).",
      commonMistakes: [
        "Jumping straight to 'Overfitting' whenever Train error is low and Dev error is high without checking Train-Dev first when distributions differ.",
        "Claiming NFL means all models perform equally on a single fixed dataset."
      ],
      markingTip:
        "Always explicitly compute the two error gaps: $(\\text{Train-Dev} - \\text{Train})$ measures Variance/Overfitting, while $(\\text{Dev} - \\text{Train-Dev})$ measures Data Mismatch."
    },
    {
      id: "ml-w3",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-3",
      source: "ML - Lecture 03.pdf",
      title: "Computing RMSE vs. MAE and Applying Min-Max Normalization vs. Standardization",
      statement:
        "(Part A) A California housing regression model predicts median prices (in thousands of dollars) $\\hat{\\mathbf{y}} = [210, 240, 280, 450]$ for 4 districts whose true prices are $\\mathbf{y} = [200, 250, 300, 400]$. Compute MAE, MSE, and RMSE, and explain why $\\text{RMSE} > \\text{MAE}$. (Part B) Given feature values $x = [10, 20, 30, 50]$, compute both Min-Max Scaled values and Standardized ($Z$-score) values.",
      prerequisites: [
        "$\\text{MAE} = \\frac{1}{m}\\sum_{i=1}^m |h(x^{(i)}) - y^{(i)}|$ and $\\text{RMSE} = \\sqrt{\\frac{1}{m}\\sum_{i=1}^m (h(x^{(i)}) - y^{(i)})^2}$.",
        "Min-Max: $x' = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$; Standardization: $z = \\frac{x - \\mu}{\\sigma}$."
      ],
      steps: [
        {
          label: "Step 1: Compute individual prediction errors",
          content:
            "Residuals $e_i = \\hat{y}_i - y_i$: $e_1 = 210 - 200 = +10$, $e_2 = 240 - 250 = -10$, $e_3 = 280 - 300 = -20$, $e_4 = 450 - 400 = +50$."
        },
        {
          label: "Step 2: Calculate MAE, MSE, and RMSE",
          content:
            "$$\\text{MAE} = \\frac{|10| + |-10| + |-20| + |50|}{4} = \\frac{90}{4} = 22.5$$ $$\\text{MSE} = \\frac{10^2 + (-10)^2 + (-20)^2 + 50^2}{4} = \\frac{100 + 100 + 400 + 2500}{4} = \\frac{3100}{4} = 775$$ $$\\text{RMSE} = \\sqrt{775} \\approx 27.84$$"
        },
        {
          label: "Step 3: Explain why RMSE exceeds MAE",
          content:
            "District 4 has a large outlier error ($+50$), which contributes $2500/3100 \\approx 80.6\\%$ of total squared error! Because RMSE squares errors before averaging, it penalizes large errors far more severely than MAE."
        },
        {
          label: "Step 4: Apply Min-Max Scaling to $x = [10, 20, 30, 50]$",
          content:
            "Here $x_{\\min} = 10$, $x_{\\max} = 50$, range $= 50 - 10 = 40$. Scaled values: $x'_1 = \\frac{10-10}{40} = 0.00$, $x'_2 = \\frac{20-10}{40} = 0.25$, $x'_3 = \\frac{30-10}{40} = 0.50$, $x'_4 = \\frac{50-10}{40} = 1.00$."
        },
        {
          label: "Step 5: Apply Standardization ($Z$-score) to $x = [10, 20, 30, 50]$",
          content:
            "Mean $\\mu = \\frac{10+20+30+50}{4} = 27.5$. Population variance $\\sigma^2 = \\frac{(-17.5)^2 + (-7.5)^2 + (2.5)^2 + (22.5)^2}{4} = \\frac{306.25 + 56.25 + 6.25 + 506.25}{4} = 218.75$, so $\\sigma = \\sqrt{218.75} \\approx 14.7902$. Standardized values: $z \\approx [-1.183, -0.507, +0.169, +1.521]$ (mean $0$, std $1$)."
        }
      ],
      finalAnswer:
        "Part A: $\\text{MAE} = 22.5$, $\\text{MSE} = 775$, $\\text{RMSE} \\approx 27.84$ (in \\$1,000s). Part B: Min-Max $= [0, 0.25, 0.5, 1]$; Standardized $\\approx [-1.183, -0.507, 0.169, 1.521]$.",
      commonMistakes: [
        "Forgetting to take absolute values in MAE (signed errors cancel out).",
        "Leaving the final answer as MSE ($775$) instead of taking $\\sqrt{775}$ for RMSE.",
        "Dividing by $x_{\\max}$ instead of $(x_{\\max} - x_{\\min})$ in Min-Max scaling."
      ],
      markingTip:
        "Write a small residual table ($y_i, \\hat{y}_i, e_i, |e_i|, e_i^2$) — markers award full method marks even if a final square root is slightly rounded."
    },
    {
      id: "ml-w4",
      kind: "numerical",
      difficulty: "easy",
      lectureId: "lec-5",
      source: "ML - Lecture 05.pdf",
      title: "The Accuracy Paradox in Imbalanced Cyber-Attack Detection",
      statement:
        "An intrusion detection classifier evaluates 100 web-server events consisting of 4 actual cyber attacks and 96 non-attacks. It achieves $TP = 2$, $FN = 2$, $FP = 1$, $TN = 95$. Compute its Accuracy, Precision, and Recall, and compare its accuracy to a 'dumb' baseline classifier that predicts 'No Cyber Attack' for every single event.",
      prerequisites: [
        "$\\text{Accuracy} = \\frac{TP + TN}{TP + FP + FN + TN}$.",
        "$\\text{Precision} = \\frac{TP}{TP + FP}$ and $\\text{Recall} = \\frac{TP}{TP + FN}$."
      ],
      steps: [
        {
          label: "Step 1: Verify class totals from the confusion matrix",
          content:
            "Actual attacks $= TP + FN = 2 + 2 = 4$. Actual non-attacks $= TN + FP = 95 + 1 = 96$. Total samples $= 100$."
        },
        {
          label: "Step 2: Compute the ML model's Accuracy, Precision, and Recall",
          content:
            "$$\\text{Accuracy} = \\frac{2 + 95}{2 + 1 + 2 + 95} = \\frac{97}{100} = 97\\%$$ $$\\text{Precision} = \\frac{2}{2 + 1} = \\frac{2}{3} \\approx 66.7\\%, \\qquad \\text{Recall} = \\frac{2}{2 + 2} = \\frac{2}{4} = 50\\%$$"
        },
        {
          label: "Step 3: Compute the dumb all-negative classifier's Accuracy and Recall",
          content:
            "A dumb classifier predicts Negative for all 100 events: $TP = 0, FP = 0, FN = 4, TN = 96$. Its Accuracy is $\\frac{0 + 96}{100} = 96\\%$, yet its Recall is $\\frac{0}{4} = 0\\%$ (every single cyber attack succeeds unnoticed!)."
        },
        {
          label: "Step 4: Conclude why Accuracy misleads",
          content:
            "Although $97\\%$ accuracy sounds impressive, the model missed half of all cyber attacks ($\\text{Recall}=50\\%$, leading to data loss via $FN=2$) and barely beats a useless $96\\%$ dummy classifier. On imbalanced datasets, always inspect the Confusion Matrix, Precision, Recall, $F_1$, and the Precision-Recall curve."
        }
      ],
      finalAnswer:
        "Model Accuracy $= 97\\%$ (Precision $= 66.7\\%$, Recall $= 50\\%$) vs. Dumb Classifier Accuracy $= 96\\%$ (Recall $= 0\\%$). Accuracy fails on skewed/imbalanced classes.",
      commonMistakes: [
        "Dividing $TP$ by total samples ($100$) instead of $(TP+FN=4)$ when computing Recall.",
        "Reporting $97\\%$ as proof of a strong intrusion detector without checking Recall on the minority attack class."
      ],
      markingTip:
        "Whenever an exam question mentions rare positives (cyber attacks, fraud, disease, shoplifters), immediately calculate the dummy majority-class baseline accuracy to prove why accuracy is misleading."
    },
    {
      id: "ml-w5",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-5",
      source: "ML - Lecture 05.pdf",
      title: "Computing Precision, Recall, Harmonic Mean (F1) vs. Arithmetic Mean Across Two Scenarios",
      statement:
        "Compare two binary classification outcomes on 100 instances directly from Lecture 5: Scenario 1 ($TP=40, FP=10, FN=20, TN=30$) and Scenario 2 ($TP=20, FP=5, FN=40, TN=35$). For each scenario, calculate Precision, Recall, Arithmetic Mean of Precision & Recall, and $F_1$ Score, and explain why $F_1$ is superior to the arithmetic mean.",
      prerequisites: [
        "$P = \\frac{TP}{TP+FP}$, $R = \\frac{TP}{TP+FN}$.",
        "$\\text{Arithmetic Mean} = \\frac{P + R}{2}$; $F_1 = \\frac{2PR}{P + R}$ (harmonic mean)."
      ],
      steps: [
        {
          label: "Step 1: Evaluate Scenario 1 ($TP=40, FP=10, FN=20, TN=30$)",
          content:
            "$$P_1 = \\frac{40}{40 + 10} = \\frac{40}{50} = 0.80, \\qquad R_1 = \\frac{40}{40 + 20} = \\frac{40}{60} = \\frac{2}{3} \\approx 0.6667 \\; (0.67)$$ Arithmetic Mean $= \\frac{0.80 + 0.6667}{2} \\approx 0.733$ (using rounded $0.67$: $0.735$). $$F_{1,\\text{S1}} = \\frac{2 \\times 0.80 \\times (2/3)}{0.80 + 2/3} = \\frac{1.0667}{1.4667} \\approx 0.727 \\; (\\text{slides: } 0.73)$$"
        },
        {
          label: "Step 2: Evaluate Scenario 2 ($TP=20, FP=5, FN=40, TN=35$)",
          content:
            "$$P_2 = \\frac{20}{20 + 5} = \\frac{20}{25} = 0.80, \\qquad R_2 = \\frac{20}{20 + 40} = \\frac{20}{60} = \\frac{1}{3} \\approx 0.3333 \\; (0.33)$$ Arithmetic Mean $= \\frac{0.80 + 0.3333}{2} \\approx 0.567$ (using rounded $0.33$: $0.565$). $$F_{1,\\text{S2}} = \\frac{2 \\times 0.80 \\times (1/3)}{0.80 + 1/3} = \\frac{0.5333}{1.1333} \\approx 0.4706 \\; (\\text{slides: } 0.47)$$"
        },
        {
          label: "Step 3: Compare Arithmetic Mean vs. F1 Score",
          content:
            "In Scenario 1, Precision ($0.80$) and Recall ($0.67$) are fairly balanced, so $F_1 \\approx 0.73$ is very close to the Arithmetic Mean ($0.735$). In Scenario 2, Precision stays $0.80$ while Recall collapses to $0.33$ due to $FN=40$: the Arithmetic Mean remains deceptively moderate ($0.565$), whereas the harmonic mean $F_1$ drops sharply to $0.47$, giving much heavier weight to the lower value."
        }
      ],
      finalAnswer:
        "Scenario 1: $P=0.80, R\\approx 0.67$, $\\text{AM}\\approx 0.735$, $F_1\\approx 0.73$. Scenario 2: $P=0.80, R\\approx 0.33$, $\\text{AM}\\approx 0.565$, $F_1\\approx 0.47$. $F_1$ only achieves a high score when BOTH Precision and Recall are high.",
      commonMistakes: [
        "Using $\\frac{P \\times R}{P + R}$ and forgetting the factor of $2$ in the numerator of $F_1$.",
        "Computing $F_1$ as the arithmetic mean $(P+R)/2$."
      ],
      markingTip:
        "Note that $F_1$ is always $\\le$ the Arithmetic Mean (harmonic mean $\\le$ arithmetic mean), with equality only when $P = R$."
    },
    {
      id: "ml-w6",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-5",
      source: "ML - Lecture 05.pdf",
      title: "Computing ROC Curve Coordinates (TPR, TNR, FPR) & Multiclass OvA vs. OvO Counts",
      statement:
        "(Part A) Using Scenario 2 ($TP=20, FP=5, FN=40, TN=35$), compute the classifier's Sensitivity ($TPR$), Specificity ($TNR$), and Fall-out ($FPR$), verify $FPR = 1 - TNR$, and identify its plotted ROC coordinate. (Part B) Suppose you must classify handwritten digits into $N = 10$ classes using strictly binary SVMs. How many binary classifiers are required under One-Versus-All (OvA) vs. One-Versus-One (OvO), and how does each make a final prediction?",
      prerequisites: [
        "$TPR = \\frac{TP}{TP+FN}$, $TNR = \\frac{TN}{TN+FP}$, $FPR = \\frac{FP}{TN+FP} = 1 - TNR$.",
        "OvA trains $N$ models; OvO trains $\\frac{N(N-1)}{2}$ pairwise models."
      ],
      steps: [
        {
          label: "Step 1: Compute TPR, TNR (Specificity), and FPR (Fall-out)",
          content:
            "$$TPR = \\text{Sensitivity} = \\frac{20}{20 + 40} = \\frac{20}{60} \\approx 0.3333$$ $$TNR = \\text{Specificity} = \\frac{35}{35 + 5} = \\frac{35}{40} = 0.875$$ $$FPR = \\text{Fall-out} = \\frac{5}{35 + 5} = \\frac{5}{40} = 0.125$$ Check identity: $1 - TNR = 1 - 0.875 = 0.125 = FPR$."
        },
        {
          label: "Step 2: Plot the ROC coordinate and interpret",
          content:
            "The ROC curve plots $FPR$ on the x-axis against $TPR$ on the y-axis, so this threshold yields the point $(FPR, TPR) = (0.125, 0.333)$. Because $TPR > FPR$, it lies above the random diagonal ($\\text{AUC}=0.5$), though still far from the perfect top-left corner $(0, 1)$."
        },
        {
          label: "Step 3: Count binary classifiers for $N=10$ classes (OvA vs. OvO)",
          content:
            "Under **One-Versus-All (OvA / OvR)**: train $N = 10$ binary classifiers (e.g., 0 vs. not-0, ..., 9 vs. not-9). Each runs on the test sample and the class with the **highest confidence score** wins. Under **One-Versus-One (OvO)**: train $\\frac{N(N-1)}{2} = \\frac{10 \\times 9}{2} = 45$ pairwise classifiers (e.g., 0 vs. 1, 0 vs. 2, ..., 8 vs. 9). Each votes for one of its two classes and the class with the **majority vote** wins."
        },
        {
          label: "Step 4: Explain why SVMs prefer OvO despite 45 models",
          content:
            "Although OvO trains 45 classifiers instead of 10, each binary classifier only trains on the tiny subset of data belonging to 2 classes (20% of MNIST). Because kernel SVMs scale poorly with dataset size $m$, training 45 small SVMs is much faster than training 10 full-dataset SVMs."
        }
      ],
      finalAnswer:
        "Part A: $TPR \\approx 0.333, TNR = 0.875, FPR = 0.125$, ROC point $(0.125, 0.333)$. Part B: OvA requires $10$ classifiers (highest score wins); OvO requires $45$ classifiers (majority vote wins).",
      commonMistakes: [
        "Putting $TPR$ on the horizontal axis and $FPR$ on the vertical axis (ROC is always $TPR$ on y-axis vs. $FPR$ on x-axis).",
        "Computing OvO count as $N^2$ or $N(N-1)$ instead of $\\frac{N(N-1)}{2}$."
      ],
      markingTip:
        "Always check your $TNR + FPR = 1$ identity as a fast arithmetic sanity check during the exam."
    },
    {
      id: "ml-w7",
      kind: "derivation",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "ML - Lecture 06.pdf",
      title: "Deriving the Batch Gradient Descent Vector for MSE & Executing One Update Step",
      statement:
        "(Part A) Starting from $\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{1}{m}\\sum_{i=1}^m (\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)})^2$, derive the partial derivative $\\frac{\\partial}{\\partial \\theta_j}\\text{MSE}(\\boldsymbol{\\theta})$ and the full gradient vector $\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$. (Part B) Perform one Batch GD step for dataset $(1,3), (2,5), (3,7)$ with $\\hat{y} = \\theta_0 + \\theta_1 x$, initial $\\boldsymbol{\\theta}^{(0)} = [0, 0]^T$, and learning rate $\\eta = 0.1$. Verify that MSE decreases.",
      prerequisites: [
        "Chain rule of differentiation.",
        "Linear hypothesis $\\hat{y}^{(i)} = \\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} = \\theta_0 + \\theta_1 x_1^{(i)} + \\dots + \\theta_n x_n^{(i)}$ with $x_0^{(i)} = 1$."
      ],
      steps: [
        {
          label: "Step 1: Differentiate MSE with respect to parameter $\\theta_j$",
          content:
            "Apply the chain rule to each squared residual: $$\\frac{\\partial}{\\partial \\theta_j}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{1}{m}\\sum_{i=1}^m 2\\left(\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)}\\right) \\cdot \\frac{\\partial}{\\partial \\theta_j}\\left(\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)}\\right) = \\frac{2}{m}\\sum_{i=1}^m \\left(\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)}\\right) x_j^{(i)}$$"
        },
        {
          label: "Step 2: Stack all partial derivatives into the Nabla gradient vector",
          content:
            "With design matrix $\\mathbf{X}$ (rows $(\\mathbf{x}^{(i)})^T$) and target vector $\\mathbf{y}$, stacking $j = 0, 1, \\dots, n$ yields: $$\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta} - \\mathbf{y})$$ The Batch GD update step moves opposite to the uphill gradient: $\\boldsymbol{\\theta}^{(\\text{next})} = \\boldsymbol{\\theta} - \\eta \\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$."
        },
        {
          label: "Step 3: Evaluate initial MSE and residuals at $\\boldsymbol{\\theta}^{(0)} = [0, 0]^T$",
          content:
            "Predictions are $\\hat{y} = [0, 0, 0]$ vs. true $y = [3, 5, 7]$, so residuals $e = \\hat{y} - y = [-3, -5, -7]$. Initial $\\text{MSE}^{(0)} = \\frac{(-3)^2 + (-5)^2 + (-7)^2}{3} = \\frac{9 + 25 + 49}{3} = \\frac{83}{3} \\approx 27.67$."
        },
        {
          label: "Step 4: Compute gradient components and update $\\boldsymbol{\\theta}$",
          content:
            "With $m = 3$ and $x_0 = [1,1,1]$, $x_1 = [1,2,3]$: $$\\frac{\\partial \\text{MSE}}{\\partial \\theta_0} = \\frac{2}{3}(-3 - 5 - 7) = \\frac{2}{3}(-15) = -10.0$$ $$\\frac{\\partial \\text{MSE}}{\\partial \\theta_1} = \\frac{2}{3}\\big((-3)(1) + (-5)(2) + (-7)(3)\\big) = \\frac{2}{3}(-34) = -\\frac{68}{3} \\approx -22.6667$$ Update with $\\eta = 0.1$: $$\\theta_0^{(1)} = 0 - 0.1(-10.0) = 1.0, \\qquad \\theta_1^{(1)} = 0 - 0.1(-22.6667) \\approx 2.2667$$"
        },
        {
          label: "Step 5: Verify MSE drops sharply after one step",
          content:
            "New predictions: $\\hat{y}(1) = 3.2667$, $\\hat{y}(2) = 5.5333$, $\\hat{y}(3) = 7.8000$ (true line is $y = 1 + 2x$). New residuals: $[0.2667, 0.5333, 0.8000]$. New $\\text{MSE}^{(1)} = \\frac{0.0711 + 0.2844 + 0.6400}{3} \\approx 0.3319$, down massively from $27.67$!"
        }
      ],
      finalAnswer:
        "$\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta} - \\mathbf{y})$. After 1 step: $\\boldsymbol{\\theta}^{(1)} \\approx [1.0, 2.267]^T$ and MSE drops from $27.67$ to $0.33$.",
      commonMistakes: [
        "Adding $\\eta \\nabla$ instead of subtracting $\\eta \\nabla$ (adding climbs UPHILL and diverges!).",
        "Dropping the factor of $2$ from differentiating the square, or forgetting $x_0^{(i)} = 1$ for the intercept $\\theta_0$."
      ],
      markingTip:
        "Always check that the updated MSE is smaller than the initial MSE — if it grew, check your sign or learning rate."
    },
    {
      id: "ml-w8",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "ML - Lecture 06.pdf",
      title: "Fitting a 2nd-Degree Polynomial Regression Model via Normal Equations",
      statement:
        "Using the Lecture 6 quadratic regression dataset $(1, 65), (2, 70), (3, 80), (4, 82), (5, 85), (6, 87)$, construct the extended feature matrix for $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2$, form the normal equations $(\\mathbf{X}^T \\mathbf{X})\\boldsymbol{\\beta} = \\mathbf{X}^T \\mathbf{y}$, and solve for $\\beta_0, \\beta_1, \\beta_2$.",
      prerequisites: [
        "Polynomial Regression adds $x^2$ as a new feature column and fits a linear model in parameters $\\boldsymbol{\\beta}$.",
        "Normal Equation: $(\\mathbf{X}^T \\mathbf{X})\\boldsymbol{\\beta} = \\mathbf{X}^T \\mathbf{y}$."
      ],
      steps: [
        {
          label: "Step 1: Construct the 6 system equations (design matrix $\\mathbf{X}$)",
          content:
            "Adding column $x^2$ gives 6 equations for $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2$: $65 = \\beta_0 + 1\\beta_1 + 1\\beta_2$; $70 = \\beta_0 + 2\\beta_1 + 4\\beta_2$; $80 = \\beta_0 + 3\\beta_1 + 9\\beta_2$; $82 = \\beta_0 + 4\\beta_1 + 16\\beta_2$; $85 = \\beta_0 + 5\\beta_1 + 25\\beta_2$; $87 = \\beta_0 + 6\\beta_1 + 36\\beta_2$."
        },
        {
          label: "Step 2: Compute the required power sums for $\\mathbf{X}^T \\mathbf{X}$ and $\\mathbf{X}^T \\mathbf{y}$",
          content:
            "With $m = 6$: $\\sum x = 21$, $\\sum x^2 = 91$, $\\sum x^3 = 441$, $\\sum x^4 = 2275$. For targets: $\\sum y = 469$, $\\sum xy = 1(65)+2(70)+3(80)+4(82)+5(85)+6(87) = 1720$, $\\sum x^2 y = 1(65)+4(70)+9(80)+16(82)+25(85)+36(87) = 7634$."
        },
        {
          label: "Step 3: Write the $3 \\times 3$ Normal Equation system",
          content:
            "$$6\\beta_0 + 21\\beta_1 + 91\\beta_2 = 469$$ $$21\\beta_0 + 91\\beta_1 + 441\\beta_2 = 1720$$ $$91\\beta_0 + 441\\beta_1 + 2275\\beta_2 = 7634$$"
        },
        {
          label: "Step 4: Solve for $(\\beta_0, \\beta_1, \\beta_2)$ and verify fit",
          content:
            "Solving the exact OLS linear system yields $\\beta_0 = 55.30$, $\\beta_1 \\approx 9.86$, $\\beta_2 \\approx -0.77$, giving $\\hat{y} = 55.30 + 9.86x - 0.77x^2$ (predictions $[64.39, 71.95, 77.97, 82.46, 85.41, 86.82]$, $\\text{MSE} \\approx 1.45$). Note: Lecture 6 slides summarize an approximate rounded equation $y \\approx 59.14 + 9.21x - 0.76x^2$; the negative $\\beta_2$ captures the diminishing-returns downward concavity of the curve."
        }
      ],
      finalAnswer:
        "Exact least-squares quadratic fit: $\\hat{y} = 55.30 + 9.86x - 0.77x^2$ (with $d=2$ oscillating at most $d-1=1$ time; slides print approximate $59.14 + 9.21x - 0.76x^2$).",
      commonMistakes: [
        "Thinking Polynomial Regression requires a nonlinear optimizer — it is still LINEAR in the parameters $\\beta_0, \\beta_1, \\beta_2$ once feature columns $x^2, \\dots, x^d$ are added.",
        "Choosing too high a degree (e.g., $d=5$ for 6 points), which interpolates noise and severely overfits."
      ],
      markingTip:
        "Show the extended feature columns $[1, x, x^2]$ and power sums clearly; that proves you understand how polynomial regression reduces to multiple linear regression."
    },
    {
      id: "ml-w9",
      kind: "derivation",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "ML - Lecture 06.pdf",
      title: "Logistic Regression: Sigmoid Limits, Derivative & Log Loss Computation",
      statement:
        "(Part A) For the Sigmoid function $\\sigma(z) = \\frac{1}{1+e^{-z}}$, prove its three key boundary values ($z \\to +\\infty$, $z \\to -\\infty$, $z = 0$) and derive $\\sigma'(z) = \\sigma(z)(1-\\sigma(z))$. (Part B) A Logistic Regression sentiment model produces scores $z = +2, 0, -2$ for three 'Happy' ($y=1$) sentences. Compute the predicted probabilities $\\hat{p} = \\sigma(z)$ and single-instance Log Loss $-\\ln(\\hat{p})$ for each.",
      prerequisites: [
        "Exponential limits ($e^{-\\infty}=0, e^0=1$) and quotient/chain rule.",
        "Log Loss for $y=1$ is $-\\ln(\\hat{p})$; for $y=0$ is $-\\ln(1-\\hat{p})$."
      ],
      steps: [
        {
          label: "Step 1: Verify the three Sigmoid limits",
          content:
            "As $z \\to +\\infty$: $e^{-z} \\to 0 \\implies \\lim_{z\\to+\\infty}\\sigma(z) = \\frac{1}{1+0} = 1$. As $z \\to -\\infty$: $e^{-z} \\to +\\infty \\implies \\lim_{z\\to-\\infty}\\sigma(z) = 0$. At $z = 0$: $\\sigma(0) = \\frac{1}{1+e^0} = \\frac{1}{2} = 0.5$."
        },
        {
          label: "Step 2: Derive the smooth Sigmoid derivative",
          content:
            "Write $\\sigma(z) = (1 + e^{-z})^{-1}$. Differentiating: $$\\sigma'(z) = -(1+e^{-z})^{-2}(-e^{-z}) = \\frac{e^{-z}}{(1+e^{-z})^2} = \\frac{1}{1+e^{-z}} \\cdot \\frac{e^{-z}}{1+e^{-z}} = \\sigma(z)\\big(1 - \\sigma(z)\\big)$$ Unlike the discontinuous step function, $\\sigma'(z)$ is smooth everywhere, enabling Gradient Descent."
        },
        {
          label: "Step 3: Compute probabilities and Log Loss for $z = +2, 0, -2$ (true label $y=1$)",
          content:
            "For $z = +2$: $\\hat{p} = \\frac{1}{1+e^{-2}} \\approx 0.8808$ (predicts Happy, confident & correct) -> $\\text{Loss} = -\\ln(0.8808) \\approx 0.1269$ (tiny!). For $z = 0$: $\\hat{p} = 0.5000$ (unsure boundary) -> $\\text{Loss} = -\\ln(0.5) \\approx 0.6931$. For $z = -2$: $\\hat{p} = \\frac{1}{1+e^{2}} \\approx 0.1192$ (confident & WRONG: predicts Sad with $1-0.1192=88.1\\%$) -> $\\text{Loss} = -\\ln(0.1192) \\approx 2.1269$ (heavy penalty!)."
        }
      ],
      finalAnswer:
        "$\\sigma'(z) = \\sigma(z)(1-\\sigma(z))$. For $y=1$: $z=+2 \\implies \\hat{p}\\approx 0.881, L\\approx 0.127$; $z=0 \\implies \\hat{p}=0.5, L\\approx 0.693$; $z=-2 \\implies \\hat{p}\\approx 0.119, L\\approx 2.127$.",
      commonMistakes: [
        "Using base-10 log ($\\log_{10}$) instead of natural logarithm ($\\ln$) in Log Loss.",
        "Using $-\\ln(\\hat{p})$ when the true label is $y=0$ (for $y=0$, probability of the true class is $1-\\hat{p}$, so loss is $-\\ln(1-\\hat{p})$)."
      ],
      markingTip:
        "Memorize $\\ln(2) \\approx 0.693$ — it is the exact Log Loss of a 50/50 random guess ($\\hat{p}=0.5$) and a great sanity check."
    },
    {
      id: "ml-w10",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "ML - Lecture 07.pdf",
      title: "SVM Soft-Margin Objective, Decision Function & Polynomial vs. Gaussian RBF Kernel Calculations",
      statement:
        "(Part A) A linear SVM for standardized features has weights $\\mathbf{w} = [1.5, 2.0]^T$ and bias $b = -1.0$. Classify two new standardized fruits $\\mathbf{x}_A = [1.0, 1.0]^T$ and $\\mathbf{x}_B = [-1.0, 0.0]^T$ using $f(\\mathbf{x}) = \\mathbf{w}\\cdot\\mathbf{x} + b$, and explain how the soft-margin objective $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$ behaves for $C=0.01$ vs. $C=1000$. (Part B) Given two points $\\mathbf{a} = [1, 2]^T$ and $\\mathbf{b} = [2, 0]^T$, compute: (1) Polynomial kernel $K(\\mathbf{a},\\mathbf{b}) = (\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})^d$ with $\\gamma=1, \\text{coef0}=1, d=3$; and (2) Gaussian RBF kernel $K(\\mathbf{a},\\mathbf{b}) = \\exp(-\\gamma\\|\\mathbf{a}-\\mathbf{b}\\|^2)$ for $\\gamma=0.1$ and $\\gamma=0.5$.",
      prerequisites: [
        "SVM decision function $f(\\mathbf{x}) = \\mathbf{w}\\cdot\\mathbf{x} + b$: positive -> Class +1, negative -> Class -1.",
        "Polynomial kernel and Gaussian RBF kernel formulas."
      ],
      steps: [
        {
          label: "Step 1: Evaluate the SVM decision function for $\\mathbf{x}_A$ and $\\mathbf{x}_B$",
          content:
            "For $\\mathbf{x}_A = [1.0, 1.0]^T$: $f(\\mathbf{x}_A) = (1.5)(1.0) + (2.0)(1.0) - 1.0 = +2.5 > 0 \\implies$ Positive class (e.g., Orange, high confidence). For $\\mathbf{x}_B = [-1.0, 0.0]^T$: $f(\\mathbf{x}_B) = (1.5)(-1.0) + (2.0)(0.0) - 1.0 = -2.5 < 0 \\implies$ Negative class (e.g., Apple, equally high confidence on the opposite side)."
        },
        {
          label: "Step 2: Interpret the Soft-Margin objective with $C=0.01$ vs. $C=1000$",
          content:
            "Objective: $\\min \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$. Smaller $\\|\\mathbf{w}\\|$ produces a wider street. With $C=0.01$, violations $\\xi_i$ are cheap -> SVM prioritizes minimizing $\\|\\mathbf{w}\\|^2$ for a very wide street (may underfit). With $C=1000$, violations are heavily penalized -> SVM shrinks the street and bends around outliers to force $\\xi_i \\approx 0$ (may overfit)."
        },
        {
          label: "Step 3: Compute the Polynomial Kernel $K_{\\text{poly}}(\\mathbf{a}, \\mathbf{b})$",
          content:
            "First compute dot product: $\\mathbf{a}\\cdot\\mathbf{b} = (1)(2) + (2)(0) = 2$. Then: $$K_{\\text{poly}}(\\mathbf{a}, \\mathbf{b}) = (1 \\cdot 2 + 1)^3 = 3^3 = 27$$ Note that the Kernel Trick computes $27$ directly in 2D without ever expanding into a 10-dimensional cubic feature space!"
        },
        {
          label: "Step 4: Compute the Gaussian RBF Kernel for $\\gamma=0.1$ vs. $\\gamma=0.5$",
          content:
            "First compute squared Euclidean distance: $\\|\\mathbf{a} - \\mathbf{b}\\|^2 = (1 - 2)^2 + (2 - 0)^2 = 1 + 4 = 5$. For $\\gamma = 0.1$ (low $\\gamma$, wide floodlight): $K_{\\text{RBF}} = e^{-0.1(5)} = e^{-0.5} \\approx 0.6065$ (points still strongly influence each other). For $\\gamma = 0.5$ (higher $\\gamma$, narrower spotlight): $K_{\\text{RBF}} = e^{-0.5(5)} = e^{-2.5} \\approx 0.0821$ (influence decays rapidly with distance)."
        }
      ],
      finalAnswer:
        "Part A: $f(\\mathbf{x}_A)=+2.5$ (Positive), $f(\\mathbf{x}_B)=-2.5$ (Negative). Part B: $K_{\\text{poly}}=27$; $K_{\\text{RBF}}(\\gamma=0.1)\\approx 0.6065$, $K_{\\text{RBF}}(\\gamma=0.5)\\approx 0.0821$.",
      commonMistakes: [
        "Forgetting to square the Euclidean distance in RBF (writing $\\|\\mathbf{a}-\\mathbf{b}\\|$ instead of $\\|\\mathbf{a}-\\mathbf{b}\\|^2 = 5$).",
        "Thinking $f(\\mathbf{x}) = +2.5$ is a probability — `decision_function()` returns an unbounded signed score, NOT a probability!"
      ],
      markingTip:
        "Always connect the smaller RBF similarity at larger $\\gamma$ ($0.0821$ vs. $0.6065$) back to the exam concept: larger $\\gamma$ shrinks each point's reach, creating tight islands that risk overfitting."
    }
  ],
  mcqs: [
    // ==================== PAST MCQs: Lectures 1-2 (13 questions) ====================
    {
      id: "ml-q1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "What is the fundamental difference in problem-solving between Traditional Programming and Machine Learning?",
      options: [
        "Traditional programming takes data and answers to output rules, while ML takes data and rules to output answers.",
        "Traditional programming relies on writing explicit rules and data to produce answers, whereas ML inputs data and answers to learn the rules.",
        "There is no fundamental difference; both rely on explicit, hand-coded algorithms.",
        "Machine Learning completely eliminates the need for training data."
      ],
      answerIndex: 1,
      explanation:
        "In traditional programming, developers explicitly code rules and feed data to produce outputs. In Machine Learning, data and desired answers (labels) are fed to the algorithm so it automatically learns the underlying rules."
    },
    {
      id: "ml-q2",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "According to Tom Mitchell's formal definition of Machine Learning, if we build a Medical Disease Diagnosis System, what represents the Performance Measure ($P$)?",
      options: [
        "Diagnosing medical diseases from imaging.",
        "A collection of CT scans and historical physician notes.",
        "The percentage of correctly diagnosed medical images compared to ground-truth diagnoses.",
        "The reduction in time required to process a single image scan."
      ],
      answerIndex: 2,
      explanation:
        "In Mitchell's $(E, T, P)$ framework: Task ($T$) is diagnosing diseases, Experience ($E$) is the dataset of medical images with confirmed diagnoses, and Performance ($P$) is diagnostic accuracy (percentage of correct diagnoses)."
    },
    {
      id: "ml-q3",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "In a dataset used for predicting vehicle fuel economy, what does the column 'Miles Per Gallon (MPG)' represent?",
      options: [
        "Feature (Independent variable)",
        "Instance / Example",
        "Label / Target",
        "Hyperparameter"
      ],
      answerIndex: 2,
      explanation:
        "The quantity we aim to predict (MPG) from attributes like engine size, weight, and horsepower is the Target / Label."
    },
    {
      id: "ml-q4",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "How does a Machine Learning Fraud Detection System outperform traditional rule-based systems?",
      options: [
        "It eliminates the necessity of storing historical transaction databases.",
        "It automatically adapts to emerging, complex fraud patterns without needing manual rule rewrites.",
        "It guarantees a 0% false positive rate in detecting fraud.",
        "It relies exclusively on Natural Language Processing algorithms."
      ],
      answerIndex: 1,
      explanation:
        "Rule-based fraud filters require constant manual updates as fraudsters change tactics, whereas ML models learn and adapt automatically from new labeled transaction patterns."
    },
    {
      id: "ml-q5",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "What distinguishes Supervised Learning from Unsupervised Learning?",
      options: [
        "Supervised learning requires significantly smaller dataset sizes.",
        "Supervised learning training data includes desired labels/targets alongside input features.",
        "Unsupervised learning depends strictly on environment rewards and penalties.",
        "Supervised learning is used exclusively for solving clustering tasks."
      ],
      answerIndex: 1,
      explanation:
        "Supervised learning trains on labeled pairs $(X, y)$ where the desired answers are provided; unsupervised learning works on unlabeled data $X$ alone."
    },
    {
      id: "ml-q6",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "Despite having 'Regression' in its name, Logistic Regression is fundamentally used for:",
      options: [
        "Continuous Linear Forecasting",
        "Classification",
        "Clustering",
        "Dimensionality Reduction"
      ],
      answerIndex: 1,
      explanation:
        "Logistic Regression outputs class membership probabilities via the Sigmoid function and classifies instances using a probability threshold (e.g., $0.5$)."
    },
    {
      id: "ml-q7",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "What is the primary tradeoff faced by an agent during Reinforcement Learning training?",
      options: [
        "Regression vs. Classification",
        "Exploration vs. Exploitation",
        "Supervised vs. Unsupervised Learning",
        "Bias vs. Variance in K-Fold splitting"
      ],
      answerIndex: 1,
      explanation:
        "An RL agent must balance exploring new actions to discover higher-reward strategies against exploiting known actions that already produce good rewards."
    },
    {
      id: "ml-q8",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "Underfitting (High Bias) is characterized by:",
      options: [
        "High accuracy on the training set but poor accuracy on the validation set.",
        "Poor performance on both the training set and new unseen data because the model is too simplistic.",
        "Perfect memorization of training instances.",
        "Having too many complex model parameters."
      ],
      answerIndex: 1,
      explanation:
        "Underfitting occurs when a model lacks sufficient complexity/parameters to capture the underlying patterns, yielding poor scores on both training and validation data."
    },
    {
      id: "ml-q9",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "Why should you NOT use the Test Set to select hyperparameter values or choose models?",
      options: [
        "Because test sets always contain labeled noise.",
        "Because data information leaks into model selection, causing optimistic performance estimates that fail in real deployment.",
        "Because test sets cannot be read programmatically.",
        "Because the test set must be used during initial model fitting."
      ],
      answerIndex: 1,
      explanation:
        "Repeatedly evaluating on the test set adapts the model and hyperparameters to that specific set, producing overly optimistic generalization error estimates (e.g., 5% test error turning into 15% in production)."
    },
    {
      id: "ml-q10",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "When should Stratified K-Fold Cross-Validation be preferred over standard K-Fold?",
      options: [
        "When dealing with massive datasets containing billions of samples.",
        "When working with imbalanced class distributions in the dataset.",
        "When implementing Reinforcement Learning pipelines exclusively.",
        "When utilizing simple Linear Regression models."
      ],
      answerIndex: 1,
      explanation:
        "Stratified K-Fold preserves the exact percentage of samples from each class across every fold, preventing imbalanced datasets from producing folds with missing minority classes."
    },
    {
      id: "ml-q11",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "Leave-One-Out Cross-Validation (LOOCV) is a special case of K-Fold Cross-Validation where $K$ equals:",
      options: [
        "$1$",
        "$10$",
        "$m$ (total number of samples in the dataset)",
        "$m / 2$"
      ],
      answerIndex: 2,
      explanation:
        "In LOOCV, $k = m$: each of the $m$ iterations trains on $m - 1$ samples and tests on the single remaining sample."
    },
    {
      id: "ml-q12",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "What is the main purpose of creating a 'Train-Dev Set' when training data distribution differs from test data distribution (Data Mismatch)?",
      options: [
        "Expanding the total volume of original training data.",
        "Disambiguating whether high error is caused by Overfitting or Data Mismatch.",
        "Replacing the need for a final Test Set.",
        "Converting a classification problem into a regression problem."
      ],
      answerIndex: 1,
      explanation:
        "The Train-Dev set comes from the training distribution. High error on Train-Dev indicates Overfitting; low error on Train-Dev coupled with high error on the Dev set pinpoints Data Mismatch."
    },
    {
      id: "ml-q13",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "past",
      source: "ML - MCQs Lecture 1-2.pdf",
      question: "The 'No Free Lunch' (NFL) Theorem in Machine Learning establishes that:",
      options: [
        "Deep Neural Networks are universally superior to all other algorithms.",
        "No single machine learning algorithm outperforms all others across every possible problem.",
        "Open-source models perform worse than proprietary paid models.",
        "Increasing training set size eliminates model selection requirements."
      ],
      answerIndex: 1,
      explanation:
        "Wolpert & Macready's NFL theorem proves that averaged over all possible problems without prior data assumptions, every algorithm has identical expected performance."
    },

    // ==================== PAST MCQs: Lectures 3-4 (9 questions) ====================
    {
      id: "ml-q14",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "In the California Housing end-to-end ML workflow, which step is the very second step immediately after looking at the big picture?",
      options: [
        "Look at the big picture",
        "Get the data",
        "Frame the problem",
        "Prepare the data"
      ],
      answerIndex: 2,
      explanation:
        "Lecture 3 lists the steps in order: (1) Look at the big picture, (2) Frame the problem, (3) Get the data, (4) Discover & visualize, (5) Prepare the data."
    },
    {
      id: "ml-q15",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "Which Pandas method provides a quick description of a dataset (row count, non-null counts per column, and data types)?",
      options: [
        "`pd.cut()`",
        "`info()`",
        "`dropna()`",
        "`scipy.stats.skew()`"
      ],
      answerIndex: 1,
      explanation:
        "`info()` shows total instances (20,640), non-null values (revealing 207 missing `total_bedrooms`), and column data types (`ocean_proximity` as object/text)."
    },
    {
      id: "ml-q16",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "If the left tail of a histogram is longer than the right tail, the shape of the distribution is:",
      options: [
        "Skewed to the left",
        "Symmetric",
        "Skewed to the right",
        "Uniform"
      ],
      answerIndex: 0,
      explanation:
        "Distribution skewness follows the direction of the longer tail: a longer left tail means skewed to the left (negative skew), while a longer right tail means skewed to the right (positive skew)."
    },
    {
      id: "ml-q17",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "In the California Housing pricing project, which function is used to discretize continuous median income into 5 categorical income strata?",
      options: [
        "`pd.cut()`",
        "`dropna()`",
        "`info()`",
        "`MinMaxScaler()`"
      ],
      answerIndex: 0,
      explanation:
        "`pd.cut()` creates the `income_cat` attribute with 5 categories (1 to 5) so stratified sampling ensures representative income proportions in the test set."
    },
    {
      id: "ml-q18",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "Setting missing (`NaN`) values in a dataset to zero, the mean, the median, or another chosen value is formally called:",
      options: [
        "Regression",
        "Association",
        "Imputation",
        "Standardization"
      ],
      answerIndex: 2,
      explanation:
        "Imputation replaces missing feature values with a calculated substitute (such as median or mean) instead of dropping rows or columns."
    },
    {
      id: "ml-q19",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "Which Scikit-Learn utility systematically searches across specified hyperparameter combinations using cross-validation to find the best configuration?",
      options: [
        "`train_test_split()`",
        "`RandomForestRegressor`",
        "`GridSearchCV`",
        "`MinMaxScaler`"
      ],
      answerIndex: 2,
      explanation:
        "`GridSearchCV` evaluates all specified combinations of hyperparameters via cross-validation and exposes the winning configuration via `best_params_`."
    },
    {
      id: "ml-q20",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "External configuration settings used to structure a machine learning model (such as learning rate or regularization strength) are called ______, and they are ______ from the training data.",
      options: [
        "Parameters; learned",
        "Hyperparameters; NOT learned",
        "Hyperparameters; learned",
        "Predictors; NOT learned"
      ],
      answerIndex: 1,
      explanation:
        "Hyperparameters are set prior to training (not learned from training data via gradient updates) and are selected using a validation set or cross-validation."
    },
    {
      id: "ml-q21",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "We can set a Scikit-Learn Pipeline's `memory` hyperparameter to the path of a caching directory when ______ the pipeline transformers is computationally expensive.",
      options: [
        "fitting",
        "generalizing",
        "regressing",
        "regularizing"
      ],
      answerIndex: 0,
      explanation:
        "Lecture 4 explains that when fitting pipeline transformers is expensive during grid search, setting `memory` caches fitted transformers to disk so repeated fits with the same hyperparameters load them directly."
    },
    {
      id: "ml-q22",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 3-4.pdf",
      question: "How does a Random Forest make its final classification decision across its individual decision trees?",
      options: [
        "By picking only the deepest single tree",
        "By taking the majority vote from all trees in the forest",
        "By discarding all trees except the first one trained",
        "By computing the Euclidean distance to a single centroid"
      ],
      answerIndex: 1,
      explanation:
        "Random Forest trains many decision trees on random subsets of data and features and aggregates their predictions via majority voting (for classification), making it much more robust than a single tree."
    },

    // ==================== PAST MCQs: Lecture 5 (14 questions) ====================
    {
      id: "ml-q23",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "A classifier detects $2$ true cyber-attacks out of $4$ actual attacks in $100$ samples, and labels $95$ non-attacks correctly and $1$ non-attack incorrectly. What is its overall accuracy?",
      options: [
        "$50\\%$",
        "$66\\%$",
        "$96\\%$",
        "$97\\%$"
      ],
      answerIndex: 3,
      explanation:
        "$\\text{Accuracy} = \\frac{TP + TN}{\\text{Total}} = \\frac{2 + 95}{100} = 97\\%$, even though it missed half of the real attacks (Recall $= 50\\%$)!"
    },
    {
      id: "ml-q24",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "In a confusion matrix for cyber-attack detection, what does a False Negative ($FN$) signify?",
      options: [
        "An attack was predicted as an attack",
        "An attack was predicted as a non-attack",
        "A non-attack was predicted as an attack",
        "A non-attack was predicted as a non-attack"
      ],
      answerIndex: 1,
      explanation:
        "A False Negative occurs when an actual positive (real cyber attack) is wrongly predicted as negative (non-attack), leaving the server compromised."
    },
    {
      id: "ml-q25",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "What is the mathematical formula for Precision?",
      options: [
        "$\\frac{FP}{TN + FP}$",
        "$\\frac{TP}{TP + FP}$",
        "$\\frac{TN}{TN + FP}$",
        "$\\frac{TP}{TP + FN}$"
      ],
      answerIndex: 1,
      explanation:
        "Precision measures the accuracy of positive predictions: $\\frac{TP}{TP + FP}$. (By contrast, $\\frac{TP}{TP + FN}$ is Recall, $\\frac{TN}{TN + FP}$ is Specificity, and $\\frac{FP}{TN + FP}$ is FPR.)"
    },
    {
      id: "ml-q26",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "If a classifier for 'safe videos for kids' rejects many good videos (low recall) but ensures almost all approved videos are genuinely safe (high precision), what is its primary optimization objective?",
      options: [
        "Maximizing $FP$",
        "Maximizing $FN$",
        "Minimizing $FP$",
        "Minimizing $FN$"
      ],
      answerIndex: 2,
      explanation:
        "A False Positive ($FP$) means letting an unsafe video through to children. Minimizing $FP$ maximizes Precision $= \\frac{TP}{TP + FP}$."
    },
    {
      id: "ml-q27",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "Given $TP = 20, FP = 5, FN = 40, TN = 35$, what are the Precision, Recall, and $F_1$ score (rounded to 2 decimals)?",
      options: [
        "Precision $= 0.80$, Recall $= 0.67$, $F_1 = 0.73$",
        "Precision $= 0.80$, Recall $= 0.33$, $F_1 = 0.47$",
        "Precision $= 0.33$, Recall $= 0.80$, $F_1 = 0.56$",
        "Precision $= 0.50$, Recall $= 0.50$, $F_1 = 0.50$"
      ],
      answerIndex: 1,
      explanation:
        "$P = \\frac{20}{20+5} = 0.80$, $R = \\frac{20}{20+40} = \\frac{1}{3} \\approx 0.33$, and $F_1 = \\frac{2(0.80)(1/3)}{0.80 + 1/3} \\approx 0.47$."
    },
    {
      id: "ml-q28",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "What relationship exists between False Positive Rate ($FPR$, also called Fall-out) and True Negative Rate ($TNR$, Specificity)?",
      options: [
        "$FPR = TNR$",
        "$FPR = 1 + TNR$",
        "$FPR = 1 - TNR$",
        "$FPR = 1 / TNR$"
      ],
      answerIndex: 2,
      explanation:
        "Since $TNR = \\frac{TN}{TN + FP}$ and $FPR = \\frac{FP}{TN + FP}$, they sum to $1$, so $FPR = 1 - TNR$ (i.e., $1 - \\text{Specificity}$)."
    },
    {
      id: "ml-q29",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "What parameters are plotted along the axes of a Receiver Operating Characteristic (ROC) curve, and where does a perfect classifier pass?",
      options: [
        "$FPR$ vs. $TNR$; bottom-right corner",
        "$TPR$ vs. $FPR$; top-left corner",
        "$TPR$ vs. $TNR$; top-right corner",
        "$FPR$ vs. $FNR$; bottom-left corner"
      ],
      answerIndex: 1,
      explanation:
        "ROC plots True Positive Rate (Recall/Sensitivity) on the y-axis against False Positive Rate ($1 - \\text{Specificity}$) on the x-axis. A perfect classifier reaches $(FPR=0, TPR=1)$ in the top-left corner with $\\text{AUC} = 1.0$."
    },
    {
      id: "ml-q30",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "Which Scikit-Learn function computes the area under the ROC curve, and what value corresponds to a purely random binary classifier?",
      options: [
        "`auc_roc_calc`; $0.0$",
        "`roc_auc_score`; $0.5$",
        "`auc_roc_score`; $0.5$",
        "`roc_auc_score`; $1.0$"
      ],
      answerIndex: 1,
      explanation:
        "`sklearn.metrics.roc_auc_score` computes ROC AUC. A purely random classifier follows the diagonal with $\\text{AUC} = 0.5$, whereas a perfect classifier achieves $1.0$."
    },
    {
      id: "ml-q31",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "For an imbalanced dataset where the positive class is rare and is the focus of prediction, which curve is preferred over the ROC curve?",
      options: [
        "Precision/Recall (PR) curve",
        "Cumulative Gains curve",
        "Specificity curve",
        "Accuracy curve"
      ],
      answerIndex: 0,
      explanation:
        "Because $TN$ is huge in imbalanced datasets, $FPR$ stays small and ROC curves look overly optimistic; the Precision/Recall curve is far more informative when rare positives matter."
    },
    {
      id: "ml-q32",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "How many binary classifiers must be trained to solve an $N$-class problem using One-Versus-All (OvA), and how does One-Versus-One (OvO) select the final class?",
      options: [
        "$N - 1$ classifiers; lowest error rate",
        "$N$ classifiers; majority vote",
        "$N + 1$ classifiers; averaging probabilities",
        "$N / 2$ classifiers; highest decision score"
      ],
      answerIndex: 1,
      explanation:
        "OvA trains $N$ binary classifiers (selecting the highest confidence score), whereas OvO trains $\\frac{N(N-1)}{2}$ pairwise classifiers and chooses the class winning the majority vote."
    },
    {
      id: "ml-q33",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "Which of the following classifiers natively supports multiclass classification directly without needing OvA/OvO wrappers?",
      options: [
        "Linear SVC",
        "SGDClassifier",
        "Random Forest Classifier",
        "Binary Perceptron"
      ],
      answerIndex: 2,
      explanation:
        "Lecture 5 explicitly lists `LogisticRegression`, `RandomForestClassifier`, and `GaussianNB` as native multiclass algorithms, whereas `SGDClassifier` and `SVC` are strictly binary classifiers."
    },
    {
      id: "ml-q34",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "Which pair of transformations correctly represents **audio** data augmentation?",
      options: [
        "Random cropping and horizontal flipping",
        "Synonym replacement and random word insertion",
        "Feature scaling and mean imputation",
        "Pitch shifting and time stretching"
      ],
      answerIndex: 3,
      explanation:
        "Lecture 5 groups augmentation by modality: images (rotation, flipping, scaling, cropping, noise), audio (pitch shifting, time stretching), and text (synonym replacement, random word insertion/deletion)."
    },
    {
      id: "ml-q35",
      lectureId: "lec-5",
      difficulty: "easy",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "If a face-recognition model predicts binary outputs `[1, 0, 1]` for `[Alice, Bob, Charlie]`, what type of classification is this and who is detected?",
      options: [
        "Multiclass classification; Bob only",
        "Multilabel classification; both Alice and Charlie",
        "Binary regression; Alice only",
        "Unsupervised clustering; all three people"
      ],
      answerIndex: 1,
      explanation:
        "Outputting multiple binary presence/absence tags for a single instance is Multilabel Classification; `[1, 0, 1]` means Alice = Yes, Bob = No, Charlie = Yes."
    },
    {
      id: "ml-q36",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - MCQs Lecture 5.pdf",
      question: "What mathematical mean defines the $F_1$ score, and why is it chosen over the arithmetic mean?",
      options: [
        "Geometric mean; because it ignores False Negatives",
        "Harmonic mean; because it penalizes extreme low values in either Precision or Recall much more heavily",
        "Weighted arithmetic mean; because it always equals Accuracy",
        "Quadratic mean; because it favors high Precision over Recall"
      ],
      answerIndex: 1,
      explanation:
        "The harmonic mean gives much more weight to low values, so a classifier achieves a high $F_1$ score only if BOTH Precision and Recall are high."
    },

    // ==================== PREDICTED MCQs: Deeper Lec 3-4 + Heavy Lec 6 & Lec 7 (22 questions) ====================
    {
      id: "ml-q37",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 03.pdf",
      question: "Why can a **multimodal** feature distribution degrade the performance of algorithms like K-means clustering or standard classifiers?",
      options: [
        "Because multimodal features always contain missing `NaN` values",
        "Because one mode can dominate learning or algorithms assuming unimodal/Gaussian distributions may misinterpret separate modes as separate classes or clusters",
        "Because multimodal distributions always have zero variance",
        "Because Min-Max scaling converts multimodal features into text labels"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 3 highlights that many ML models assume unimodal (often Gaussian) distributions; multiple peaks in one feature can cause a dominant mode to skew learning or lead K-means/classifiers to split modes erroneously."
    },
    {
      id: "ml-q38",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 04.pdf",
      question: "After launching a housing price model into production, its error gradually worsens over 12 months even though no servers crashed. What is this phenomenon called, and which sampling distribution is best for tuning a continuous hyperparameter like learning rate during retraining?",
      options: [
        "Sampling noise; Categorical uniform distribution",
        "Model rot; Uniform or Log-uniform continuous distribution",
        "Overfitting; Leave-One-Out distribution",
        "Data leakage; Discrete binary distribution"
      ],
      answerIndex: 1,
      explanation:
        "Slow performance decay as real-world data shifts away from historical training data is called **model rot**. Continuous hyperparameters like learning rate and regularization strength are sampled using uniform or log-uniform distributions."
    },
    {
      id: "ml-q39",
      lectureId: "lec-6",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "Why is it standard practice to minimize Mean Squared Error (MSE) instead of Root Mean Squared Error (RMSE) when training Linear Regression?",
      options: [
        "Because MSE and RMSE yield completely different optimal models and MSE is always smaller",
        "Because the parameter vector $\\boldsymbol{\\theta}$ that minimizes MSE is identical to the one that minimizes RMSE, while MSE is simpler to differentiate",
        "Because RMSE is not defined for negative residuals",
        "Because MSE removes all outliers automatically"
      ],
      answerIndex: 1,
      explanation:
        "Since $\\sqrt{u}$ is strictly monotonically increasing for $u \\ge 0$, the exact same $\\boldsymbol{\\theta}^*$ minimizes both MSE and RMSE, and omitting the square root simplifies derivatives."
    },
    {
      id: "ml-q40",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "What fundamental mathematical property of Linear Regression's MSE cost function guarantees that Gradient Descent will approach the global minimum (given a suitable learning rate)?",
      options: [
        "It is non-convex with many symmetric local minima",
        "It is a convex, continuous function with no local minima and a slope that never changes abruptly",
        "It is a piecewise step function with zero gradient everywhere",
        "It always equals zero after exactly one epoch"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 proves that MSE for Linear Regression is convex (a single bowl with one global minimum) and Lipschitz-continuous in slope, guaranteeing GD converges arbitrarily close to the global minimum."
    },
    {
      id: "ml-q41",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "If features have vastly different numerical scales during Gradient Descent, what happens to the shape of the MSE cost function and convergence speed?",
      options: [
        "The cost function becomes a perfect sphere and converges in 1 step",
        "The cost function becomes an elongated bowl, causing Gradient Descent to zig-zag and take much longer to converge",
        "Gradient Descent switches automatically to the Normal Equation",
        "The cost function becomes non-convex with multiple local minima"
      ],
      answerIndex: 1,
      explanation:
        "Unscaled features stretch the MSE bowl into a narrow elongated valley, forcing GD to bounce across the steep walls and converge slowly; `StandardScaler` restores a symmetric bowl."
    },
    {
      id: "ml-q42",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "In Stochastic Gradient Descent (SGD), gradually reducing the learning rate via a **learning schedule** so the algorithm starts fast/exploratory and then settles near the global minimum is analogous to:",
      options: [
        "Stratified sampling",
        "Simulated annealing",
        "Feature extraction",
        "Bootstrap aggregation"
      ],
      answerIndex: 1,
      explanation:
        "Just like cooling molten metal in metallurgy, simulated annealing starts with a large learning rate to make quick progress and escape local minima, then gradually shrinks it so SGD settles at the minimum."
    },
    {
      id: "ml-q43",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "Which statement accurately compares Batch GD, Stochastic GD, and Mini-Batch GD?",
      options: [
        "Batch GD uses one random instance per step and is fastest on massive datasets",
        "SGD supports out-of-core learning and escapes irregular local minima better than Batch GD, while Mini-Batch GD leverages GPU vectorization for a speed-stability balance",
        "Mini-Batch GD requires loading the entire dataset into RAM at every iteration",
        "Batch GD cannot scale to datasets with many features"
      ],
      answerIndex: 1,
      explanation:
        "Batch GD uses all $m$ instances per step (slow on large $m$, though fast in $n$), SGD uses 1 instance (out-of-core, bouncy, escapes local optima), and Mini-Batch uses small batches (e.g., 32/64/128) for GPU speed and smoother convergence."
    },
    {
      id: "ml-q44",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "For a polynomial of degree $d > 1$, how many times can its graph oscillate at most, and how is Polynomial Regression trained?",
      options: [
        "At most $d + 1$ times; using K-means clustering",
        "At most $d - 1$ times; by adding powers of features ($x^2, \\dots, x^d$) as new columns and applying Linear Regression",
        "At most $2d$ times; using only the step function",
        "Exactly $d^2$ times; by discarding the bias term $\\theta_0$"
      ],
      answerIndex: 1,
      explanation:
        "Lecture 6 states that a degree-$d$ polynomial ($d>1$) oscillates at most $d-1$ times, and training simply adds power columns to the dataset before fitting standard Linear Regression."
    },
    {
      id: "ml-q45",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "In Learning Curves, what visual signature indicates **Underfitting** vs. **Overfitting**?",
      options: [
        "Underfitting: low train error, high val error with wide gap; Overfitting: both high and flat",
        "Underfitting: both train and validation errors remain high, flat, and close together; Overfitting: low train error with a large gap to higher/rising validation error",
        "Underfitting: both errors drop to zero immediately; Overfitting: both errors stay constant at 50%",
        "Learning curves cannot distinguish underfitting from overfitting"
      ],
      answerIndex: 1,
      explanation:
        "High, flat, close training and validation errors signal high bias (underfitting), whereas low training error with a large gap to validation error signals high variance (overfitting)."
    },
    {
      id: "ml-q46",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "According to the Bias-Variance decomposition, a model's generalization error is the sum of Bias, Variance, and **Irreducible Error**. How can Irreducible Error be reduced?",
      options: [
        "By increasing polynomial degree",
        "By switching from Batch GD to Mini-Batch GD",
        "Only by cleaning up the data (e.g., fixing broken sensors or removing outliers)",
        "By applying Early Stopping"
      ],
      answerIndex: 2,
      explanation:
        "Irreducible error stems from inherent noise in the data itself; no modeling change can remove it — only cleaning the data sources reduces it."
    },
    {
      id: "ml-q47",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "When applying **Early Stopping** with Stochastic or Mini-Batch Gradient Descent, why should you NOT stop immediately on the first epoch where validation error increases?",
      options: [
        "Because Early Stopping only works with Batch Gradient Descent",
        "Because stochastic updates produce noisy, uneven validation curves; you should wait to confirm the error stays above the minimum, then roll back to the lowest-error parameters",
        "Because validation error always increases during the first half of training",
        "Because rolling back parameters violates the No Free Lunch Theorem"
      ],
      answerIndex: 1,
      explanation:
        "SGD and Mini-Batch GD produce bumpy validation curves that may spike briefly before falling further. The proper strategy is to continue for extra epochs to confirm true overfitting, then restore the best checkpoint."
    },
    {
      id: "ml-q48",
      lectureId: "lec-6",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      question: "For the Logistic Regression Sigmoid function $\\sigma(z) = \\frac{1}{1 + e^{-z}}$, what is $\\sigma(0)$ and what is the probability of Class 0 when the model outputs $\\hat{p} = 0.75$?",
      options: [
        "$\\sigma(0) = 0$; $P(y=0) = 0.75$",
        "$\\sigma(0) = 0.5$; $P(y=0) = 0.25$",
        "$\\sigma(0) = 1.0$; $P(y=0) = 0.25$",
        "$\\sigma(0) = 0.5$; $P(y=0) = 0.75$"
      ],
      answerIndex: 1,
      explanation:
        "$\\sigma(0) = \\frac{1}{1+e^0} = 0.5$. Since $\\hat{p} = 0.75$ is the probability of Class 1 (positive), the probability of Class 0 (negative) is $1 - 0.75 = 0.25$."
    },
    {
      id: "ml-q49",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "In an SVM trained on 20 fruits where only 3 points touch the edges of the separating street, what happens to the decision boundary if you delete the other 17 fruits?",
      options: [
        "The street collapses to zero width",
        "The street does not change at all because only the 3 Support Vectors define it",
        "The boundary rotates by 90 degrees",
        "SVM switches automatically from classification to SVR"
      ],
      answerIndex: 1,
      explanation:
        "Only Support Vectors (the points on/violating the margin edges) define the SVM hyperplane; removing off-margin points leaves the decision boundary completely unchanged."
    },
    {
      id: "ml-q50",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "Why does Hard Margin SVM fail on realistic noisy datasets containing even a single outlier?",
      options: [
        "Because Hard Margin SVM requires a Gaussian RBF kernel",
        "Because enforcing zero margin violations either makes no solution exist or forces a tiny, tilted street that overfits the outlier",
        "Because Hard Margin SVM ignores Support Vectors",
        "Because Hard Margin SVM cannot use `StandardScaler`"
      ],
      answerIndex: 1,
      explanation:
        "Hard margin strictly forbids any point inside the street or on the wrong side; a single light orange among apples either makes the problem linearly inseparable or severely tilts and shrinks the margin."
    },
    {
      id: "ml-q51",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "In the Soft Margin SVM objective $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$, what is the effect of setting a **very large** $C$ (e.g., $C = 1000$) vs. a **very small** $C$ (e.g., $C = 0.01$)?",
      options: [
        "Large $C$ -> wide street (underfit); Small $C$ -> narrow street (overfit)",
        "Large $C$ -> expensive mistakes, narrow street bending to outliers (risk: overfit); Small $C$ -> cheap mistakes, wide street ignoring outliers (risk: underfit)",
        "Both large and small $C$ produce identical hard-margin streets",
        "$C$ controls only the polynomial degree"
      ],
      answerIndex: 1,
      explanation:
        "$C$ is the price of margin violations: large $C$ punishes violations heavily (narrow, overfit street), while small $C$ tolerates more violations for a wider, simpler street."
    },
    {
      id: "ml-q52",
      lectureId: "lec-7",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "Why is applying `StandardScaler` inside a pipeline a strict rule before training an SVM on features like weight (100–300 g) and size (6–9 cm)?",
      options: [
        "Because SVM requires all feature values to be positive integers",
        "Because SVM measures the street margin using distances, so large-range features (grams) would dominate and small-range features (cm) would be ignored",
        "Because `StandardScaler` automatically removes all outliers",
        "Because SVM cannot accept more than 2 features without scaling"
      ],
      answerIndex: 1,
      explanation:
        "Raw Euclidean distance treats 1 g and 1 cm equally, causing weight (span 200) to completely overpower size (span 3). Standardization puts both on mean 0, std 1."
    },
    {
      id: "ml-q53",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "What does the **Kernel Trick** accomplish in nonlinear SVMs?",
      options: [
        "It explicitly generates thousands of polynomial feature columns before training",
        "It computes the exact dot product in a higher-dimensional space directly from the original input vectors without ever building the high-dimensional features",
        "It removes Support Vectors to speed up inference",
        "It replaces the hinge loss with Mean Absolute Error"
      ],
      answerIndex: 1,
      explanation:
        "Because SVM optimization depends only on pairwise dot products, a kernel function $K(\\mathbf{a},\\mathbf{b})$ returns the high-dimensional dot product directly — avoiding feature explosion."
    },
    {
      id: "ml-q54",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "In an SVM with a Gaussian RBF kernel $K(\\mathbf{a},\\mathbf{b}) = \\exp(-\\gamma\\|\\mathbf{a}-\\mathbf{b}\\|^2)$, your model achieves $100\\%$ training accuracy but $72\\%$ validation accuracy (overfitting) with tight 'islands' around training points. What should you do to $\\gamma$?",
      options: [
        "Increase $\\gamma$ further to narrow each point's influence",
        "Reduce $\\gamma$ so each training point has wider, smoother influence",
        "Set `degree=15`",
        "Remove `StandardScaler` from the pipeline"
      ],
      answerIndex: 1,
      explanation:
        "High $\\gamma$ acts like a tiny spotlight creating irregular islands around individual points (overfitting). Reducing $\\gamma$ widens the Gaussian bell curve into a smoother decision boundary."
    },
    {
      id: "ml-q55",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "Which set of Scikit-Learn `SVC` hyperparameters is ONLY used when `kernel='poly'` (and ignored for `kernel='rbf'`)?",
      options: [
        "`C` and `probability`",
        "`degree` and `coef0`",
        "`gamma` and `C`",
        "`epsilon` and `alpha`"
      ],
      answerIndex: 1,
      explanation:
        "Per Lecture 7's Kernel Parameters table: `C` and `probability` apply to all kernels; `gamma` applies to `poly`, `rbf`, and `sigmoid`; while `degree` and `coef0` apply to `poly` (and `coef0` is not used by `rbf`)."
    },
    {
      id: "ml-q56",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "You have a massive sparse text dataset with 2 million instances that does not fit in RAM and want a linear SVM. Which Scikit-Learn model should you choose?",
      options: [
        "`SVC(kernel='rbf', probability=True)`",
        "`SVC(kernel='poly', degree=5)`",
        "`SGDClassifier(loss='hinge')`",
        "`LinearSVR(epsilon=1.5)`"
      ],
      answerIndex: 2,
      explanation:
        "Kernel `SVC` slows down rapidly above tens of thousands of samples. `SGDClassifier(loss='hinge')` optimizes a linear SVM via SGD and supports out-of-core learning on huge datasets."
    },
    {
      id: "ml-q57",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "In Support Vector Regression (SVR), what is the meaning of `$\\epsilon$-insensitivity`, and what happens when you increase `epsilon` from $0.3$ to $3.0$?",
      options: [
        "Points outside the street are ignored; larger $\\epsilon$ creates a narrower street with more Support Vectors",
        "Adding instances inside the $\\epsilon$-street does not change predictions; larger $\\epsilon$ widens the street, yields fewer Support Vectors, and produces a simpler model",
        "$\\epsilon$ sets the learning rate for SGD; larger $\\epsilon$ causes divergence",
        "SVR forbids any point from lying inside the $\\epsilon$-street"
      ],
      answerIndex: 1,
      explanation:
        "SVR reverses classification: it fits as many instances as possible INSIDE the $\\epsilon$-street, ignoring errors $\\le \\epsilon$. Increasing $\\epsilon$ widens the free-error zone, drastically reducing Support Vectors (e.g., from 30 down to 4) for a smoother model."
    },
    {
      id: "ml-q58",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      question: "What does `clf.decision_function(X_test)` return in Scikit-Learn's `SVC`, and why is `SVC(probability=True)` noticeably slower to train?",
      options: [
        "It returns calibrated probabilities; `probability=True` disables the kernel trick",
        "It returns signed distance/confidence scores (not probabilities); `probability=True` runs an extra internal cross-validation calibration step",
        "It returns the number of Support Vectors; `probability=True` switches to LOOCV",
        "It returns the $F_1$ score; `probability=True` increases `degree`"
      ],
      answerIndex: 1,
      explanation:
        "Native SVM outputs raw signed decision scores $f(\\mathbf{x}) = \\mathbf{w}\\cdot\\mathbf{x}+b$. Enabling `predict_proba()` via `probability=True` requires extra internal cross-validation calibration, adding significant training time."
    }
  ],
  written: [
    {
      id: "ml-wr1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 01.pdf",
      marks: 4,
      type: "short",
      question:
        "State Tom Mitchell's (1997) formal definition of Machine Learning, explain how ML differs from Traditional Programming, and formulate $(T, P, E)$ for (a) a Credit Card Fraud Detection System and (b) an Autonomous Vehicle Navigation System.",
      modelAnswer:
        "**Tom Mitchell (1997):** A computer program is said to learn from experience $E$ with respect to some task $T$ and some performance measure $P$, if its performance on $T$, as measured by $P$, improves with experience $E$.\n\n**Traditional Programming vs. ML:** Traditional programming inputs hand-coded Rules + Data to produce Answers; ML inputs Data + Answers (Experience) to automatically learn Rules/patterns.\n\n**(a) Fraud Detection:** $T$: Identifying fraudulent credit card transactions; $P$: Ratio of frauds correctly identified to total transactions processed; $E$: Datasets of historical labeled fraudulent and non-fraudulent transactions.\n\n**(b) Autonomous Vehicle Navigation:** $T$: Safe and efficient navigation in an urban environment; $P$: Number of successful trips without human intervention; $E$: Accumulated miles driven and variety of traffic scenarios encountered.",
      rubric: [
        "Exact Mitchell (1997) definition linking $E$, $T$, and $P$ (1 mark)",
        "Clear contrast between Traditional Programming and ML (1 mark)",
        "Correct $(T, P, E)$ for Fraud Detection (1 mark)",
        "Correct $(T, P, E)$ for Autonomous Vehicle Navigation (1 mark)"
      ],
      commonTrap:
        "Putting the dataset under $P$ or putting 'speed' instead of diagnostic/navigation accuracy under $P$."
    },
    {
      id: "ml-wr2",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 02.pdf",
      marks: 5,
      type: "compare",
      question:
        "Compare Supervised Learning (Classification & Regression), Unsupervised Learning, and Reinforcement Learning in terms of training data/feedback and applications. Explain the special case of Logistic Regression and the Exploration vs. Exploitation tradeoff in RL.",
      modelAnswer:
        "**Supervised Learning:** Trained on labeled data $(X, y)$. *Classification* predicts discrete categories (spam filtering, tumor benign/malignant, facial recognition); *Regression* predicts continuous quantities (house prices, salary, MPG).\n\n**Unsupervised Learning:** Trained on unlabeled data $X$ without target answers to uncover hidden structure/clusters.\n\n**Reinforcement Learning (RL):** An *Agent* observes *States* in an *Environment*, takes *Actions* using a *Policy*, and learns from positive *Rewards* or negative penalties to maximize cumulative reward (e.g., teaching robots to walk).\n\n**Logistic Regression Nuance:** Although named 'Regression', it outputs class probabilities via the Sigmoid function and assigns classes via a threshold — making it a **classification** algorithm.\n\n**Exploration vs. Exploitation:** An RL agent must balance trying new actions (exploration) to discover better long-term policies against reusing known high-reward actions (exploitation).",
      rubric: [
        "Accurate distinction of Supervised (Classification vs. Regression) and Unsupervised (2 marks)",
        "RL components (Agent, Environment, State, Action, Reward, Policy) (1 mark)",
        "Logistic Regression probability/threshold explanation (1 mark)",
        "Clear definition of Exploration vs. Exploitation (1 mark)"
      ],
      commonTrap:
        "Describing RL as using labeled training datasets instead of environment rewards/penalties."
    },
    {
      id: "ml-wr3",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 02.pdf",
      marks: 5,
      type: "compare",
      question:
        "Distinguish between **Overfitting** and **Underfitting** in terms of bias/variance, training vs. validation performance, root causes, and concrete remedies for each.",
      modelAnswer:
        "**Underfitting (High Bias):** The model is too simple (too few parameters) to capture underlying data patterns. Performance is **poor on both training and unseen validation/test data**. *Remedies:* (1) Increase model complexity / choose a more powerful model, (2) Perform Feature Engineering (create/transform better features), (3) Reduce regularization.\n\n**Overfitting (High Variance):** The model is too complex relative to training data size or data noisiness, so it memorizes random noise and fluctuations. Performance is **very high on training data (e.g., 99%) but poor on validation/test data (e.g., 60%)**. *Causes:* Too complex model, insufficient training data, noisy data. *Remedies:* (1) Simplify the model (fewer parameters/features), (2) Apply regularization, (3) Gather more training data, (4) Use Cross-Validation & Feature Selection, (5) Clean noisy data.",
      rubric: [
        "Correct link: Underfitting = High Bias, Overfitting = High Variance (1 mark)",
        "Accurate Train vs. Validation performance signatures for both (1 mark)",
        "Causes of both phenomena (1 mark)",
        "At least 2–3 valid remedies for Underfitting and 3 valid remedies for Overfitting (2 marks)"
      ],
      commonTrap:
        "Listing 'collect more data' as a remedy for Underfitting — more data fixes high variance (overfitting), not a too-simple model!"
    },
    {
      id: "ml-wr4",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 02.pdf",
      marks: 5,
      type: "scenario",
      question:
        "(a) An engineer tunes 100 regularization hyperparameter values directly on the Test Set, achieving 5% test error, yet the deployed system suffers 15% error in production. Explain what went wrong and outline the exact Holdout Validation (Dev Set) workflow that fixes it. (b) Explain how a **Train-Dev Set** separates Overfitting from Data Mismatch.",
      modelAnswer:
        "**(a) Test-Set Overfitting (Data Leakage):** Evaluating 100 hyperparameter values directly on the test set adapted the model and hyperparameters specifically to that test set, destroying its ability to estimate true unseen generalization error.\n\n**Holdout Validation (Dev Set) Workflow:** (1) Split data into Train, Validation (Dev), and Test sets; (2) Train candidate models/hyperparameters on the reduced Train set; (3) Evaluate on the Dev set and select the best configuration; (4) Retrain the best model on the FULL training set (Train + Dev); (5) Evaluate once on the untouched Test set.\n\n**(b) Train-Dev Set for Data Mismatch:** Hold out a Train-Dev slice from the *training distribution*. If error is low on Train but high on Train-Dev -> **Overfitting**. If error is low on both Train and Train-Dev, but jumps sharply on the Dev set (production distribution) -> **Data Mismatch**.",
      rubric: [
        "Explains hyperparameter overfitting to the test set (1 mark)",
        "All 5 steps of Holdout Dev-Set workflow including retraining on full training set (2 marks)",
        "Correct Train-Dev diagnosis of Overfitting vs. Data Mismatch (2 marks)"
      ],
      commonTrap:
        "Forgetting Step 4 (retraining the selected model on Train + Dev combined) before final test evaluation."
    },
    {
      id: "ml-wr5",
      lectureId: "lec-2",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 02.pdf",
      marks: 5,
      type: "proof",
      question:
        "State and explain the **No Free Lunch (NFL) Theorem** (Wolpert & Macready). Illustrate it with a concrete 4-problem numerical comparison table between two algorithms A and B, and explain its practical implication for ML engineers.",
      modelAnswer:
        "**Theorem Statement:** Formulated by David Wolpert and William Macready (mid-1990s / Wolpert 1996), the NFL Theorem states that *no single optimization algorithm or ML model is universally superior to all others across all types of problems*. Averaged over all possible problems without prior data assumptions, every algorithm achieves identical expected performance.\n\n**Numerical Illustration:** Suppose Algorithm A scores $90, 70, 80, 60$ across Problems 1–4, while Algorithm B scores $70, 90, 80, 60$.\n- $\\text{Avg}(A) = (90+70+80+60)/4 = 75$\n- $\\text{Avg}(B) = (70+90+80+60)/4 = 75$\nAlgorithm A excels on Problem 1, B excels on Problem 2, yet their global average is equal.\n\n**Practical Implication:** There is no 'one-size-fits-all' algorithm. Engineers must analyze data characteristics (linearity, size, sparsity, noise), make domain-informed assumptions, and compare multiple candidate models empirically via Cross-Validation.",
      rubric: [
        "Accurate attribution (Wolpert & Macready) and core statement (1.5 marks)",
        "Valid numerical table showing individual wins with equal global averages (2 marks)",
        "Practical implication: task-specific model selection & empirical validation (1.5 marks)"
      ],
      commonTrap:
        "Claiming NFL proves all algorithms score equally on every single dataset (false — equality holds only when averaged across ALL possible problems)."
    },
    {
      id: "ml-wr6",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 03.pdf",
      marks: 6,
      type: "numerical",
      question:
        "(a) A housing model predicts $\\hat{\\mathbf{y}} = [210, 240, 280, 450]$ against true targets $\\mathbf{y} = [200, 250, 300, 400]$ (in \\$1,000s). Compute MAE and RMSE and explain why RMSE is larger. (b) Apply Min-Max Scaling to $x = [10, 20, 30, 50]$ and explain why feature scaling is critical for ML algorithms.",
      modelAnswer:
        "**(a) Residuals:** $e = \\hat{y} - y = [+10, -10, -20, +50]$.\n- $\\text{MAE} = \\frac{10 + 10 + 20 + 50}{4} = \\frac{90}{4} = 22.5$.\n- $\\text{MSE} = \\frac{10^2 + (-10)^2 + (-20)^2 + 50^2}{4} = \\frac{3100}{4} = 775$.\n- $\\text{RMSE} = \\sqrt{775} \\approx 27.84$.\n**Why RMSE > MAE:** Squaring errors before averaging gives disproportionate weight to large outlier residuals ($50^2 = 2500$ dominates the sum), making RMSE much more sensitive to outliers than MAE.\n\n**(b) Min-Max Scaling:** $x_{\\min}=10, x_{\\max}=50, \\text{range}=40$. Using $x' = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$ gives $[0.00, 0.25, 0.50, 1.00]$.\n**Why Scaling Matters:** When attributes have vastly different ranges (e.g., `total_rooms` 6–39,320 vs. `median_income` 0–15), unscaled models become biased toward the larger-magnitude feature and ignore smaller-scale predictors.",
      rubric: [
        "Correct residuals and MAE $= 22.5$ (1.5 marks)",
        "Correct MSE $= 775$ and RMSE $\\approx 27.84$ (1.5 marks)",
        "Outlier sensitivity explanation (1 mark)",
        "Correct Min-Max vector $[0, 0.25, 0.5, 1]$ and scaling rationale (2 marks)"
      ],
      commonTrap:
        "Forgetting absolute values in MAE or omitting the final square root in RMSE."
    },
    {
      id: "ml-wr7",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "predicted",
      source: "ML - Lecture 03.pdf",
      marks: 4,
      type: "short",
      question:
        "(a) List the three options for handling missing (`NaN`) feature values in a dataset. (b) Explain why `pd.cut()` is used on `median_income` before creating the California Housing test set. (c) Briefly explain one risk of a multimodal feature distribution.",
      modelAnswer:
        "**(a) Three Missing-Value Options:** (1) Drop the corresponding rows/instances (`dropna()`), (2) Drop the entire attribute/column, (3) **Imputation** — replace missing values with zero, the mean, or the median.\n\n**(b) Stratified Splitting via `pd.cut()`:** `median_income` is a critical continuous predictor of housing price. Discretizing it into 5 income strata with `pd.cut()` allows stratified sampling so the test set mirrors the full dataset's income proportions without sampling bias.\n\n**(c) Multimodal Risk:** Many ML algorithms assume unimodal (often Gaussian) distributions; multiple peaks can let one mode dominate learning or cause clustering/classification algorithms (like K-means) to misinterpret distinct modes as separate classes/clusters.",
      rubric: [
        "All 3 missing-value remedies including Imputation (1.5 marks)",
        "Stratified sampling rationale for `pd.cut()` (1.5 marks)",
        "Accurate risk of multimodal distributions (1 mark)"
      ],
      commonTrap:
        "Saying `pd.cut()` deletes missing values (that is `dropna()`; `pd.cut()` bins continuous values into discrete categories)."
    },
    {
      id: "ml-wr8",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 04.pdf",
      marks: 5,
      type: "compare",
      question:
        "(a) Compare `GridSearchCV` and `RandomizedSearchCV` for hyperparameter optimization. (b) Specify the recommended sampling distribution for Continuous, Discrete, and Categorical hyperparameters. (c) Explain how a Random Forest quantifies feature importance.",
      modelAnswer:
        "**(a) Grid vs. Randomized Search:** `GridSearchCV` exhaustively evaluates every combination in a predefined grid via CV (best for small spaces). `RandomizedSearchCV` evaluates a fixed budget of randomly sampled combinations from lists or probability distributions — far more efficient and scalable in high-dimensional hyperparameter spaces.\n\n**(b) Sampling Distributions:**\n- *Continuous* (learning rate, regularization): Uniform or Log-uniform distribution.\n- *Discrete* (NN layers, $k$ in k-NN): Uniform discrete distribution.\n- *Categorical* (SVM kernel, activation function): Simple uniform sampling across options.\n\n**(c) Random Forest Feature Importance:** When splitting nodes, decision trees evaluate how effectively each feature reduces uncertainty/disorder (maximizes node purity). Features that repeatedly produce large purity/accuracy gains across trees accumulate higher importance scores.",
      rubric: [
        "Clear comparison of GridSearchCV vs. RandomizedSearchCV (2 marks)",
        "Correct distributions for Continuous, Discrete, and Categorical hyperparameters (1.5 marks)",
        "Node purity / uncertainty reduction mechanism in Random Forest (1.5 marks)"
      ],
      commonTrap:
        "Writing that hyperparameters are learned during gradient descent instead of tuned via CV."
    },
    {
      id: "ml-wr9",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 04.pdf",
      marks: 5,
      type: "scenario",
      question:
        "Your newly tuned housing model improves test RMSE by $0.1\\%$ over the current production model. (a) Explain why a **95% Confidence Interval** is needed before replacing the production system. (b) Design a complete post-launch monitoring and maintenance plan covering sudden failures, gradual **model rot**, input anomalies, and rollback.",
      modelAnswer:
        "**(a) 95% Confidence Interval:** A point estimate like '$0.1\\%$ better' does not reveal sampling uncertainty. A 95% confidence interval provides an upper and lower bound within which we are 95% confident the true population generalization error lies — telling us whether the $0.1\\%$ gain is statistically reliable or merely noise.\n\n**(b) Post-Launch Monitoring & Maintenance Plan:**\n1. *Deployment:* Save/load model or wrap inside a dedicated web service accessed via a **REST API** (HTTP).\n2. *Live Performance Alerts:* Monitor live metrics to catch both sudden drops (broken infrastructure) and slow gradual decay (**model rot** from stale training data).\n3. *Automated Retraining Pipeline:* Periodically gather/label fresh data, schedule automatic retraining/re-tuning (daily/weekly), and automatically compare new vs. old models on updated test data before promoting.\n4. *Input Quality & Backups:* Monitor input streams for missing features or distribution shifts with anomaly alerts, and archive all previous models and datasets for instant rollback.",
      rubric: [
        "Accurate statistical meaning and decision role of 95% CI (2 marks)",
        "Distinguishes sudden infrastructure drop vs. gradual model rot (1 mark)",
        "Automated fresh-data retraining + old-vs-new evaluation gate (1 mark)",
        "Input anomaly monitoring + model/dataset backup for rollback (1 mark)"
      ],
      commonTrap:
        "Describing model rot as a software bug instead of gradual real-world data drift making historical training data obsolete."
    },
    {
      id: "ml-wr10",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "past",
      source: "ML - Lecture 05.pdf",
      marks: 6,
      type: "numerical",
      question:
        "A binary classifier evaluated on 100 instances produces $TP = 20, FP = 5, FN = 40, TN = 35$. Compute: (a) Accuracy, (b) Precision, (c) Recall (Sensitivity / $TPR$), (d) Specificity ($TNR$) and Fall-out ($FPR$), (e) Arithmetic Mean of Precision & Recall vs. $F_1$ Score. Explain why $F_1$ is significantly lower than the arithmetic mean here.",
      modelAnswer:
        "- **(a) Accuracy:** $\\frac{TP + TN}{100} = \\frac{20 + 35}{100} = 0.55$ ($55\\%$).\n- **(b) Precision:** $\\frac{TP}{TP + FP} = \\frac{20}{20 + 5} = \\frac{20}{25} = 0.80$.\n- **(c) Recall ($TPR$):** $\\frac{TP}{TP + FN} = \\frac{20}{20 + 40} = \\frac{20}{60} = \\frac{1}{3} \\approx 0.3333$.\n- **(d) Specificity ($TNR$) & Fall-out ($FPR$):** $TNR = \\frac{35}{35 + 5} = 0.875$; $FPR = \\frac{5}{35 + 5} = 0.125 = 1 - TNR$.\n- **(e) Arithmetic Mean vs. $F_1$:** $\\text{AM} = \\frac{0.80 + 0.3333}{2} \\approx 0.567$ (rounded $0.33$: $0.565$). $F_1 = \\frac{2(0.80)(1/3)}{0.80 + 1/3} \\approx 0.471$ (slides: $0.47$).\n\n**Why $F_1 < \\text{AM}$:** Because $F_1$ is the **harmonic mean**, it heavily penalizes the model's very low Recall ($0.33$, caused by $40$ False Negatives), whereas the arithmetic mean lets high Precision ($0.80$) mask the poor Recall.",
      rubric: [
        "Accuracy $= 0.55$, Precision $= 0.80$, Recall $\\approx 0.33$ (2 marks)",
        "Specificity $= 0.875$ and $FPR = 0.125$ (1.5 marks)",
        "Arithmetic Mean $\\approx 0.565$ and $F_1 \\approx 0.47$ (1.5 marks)",
        "Harmonic mean explanation penalizing low recall / high $FN$ (1 mark)"
      ],
      commonTrap:
        "Swapping denominators of Precision ($TP+FP$) and Recall ($TP+FN$), or using $TP+FN$ as the denominator of $FPR$."
    },
    {
      id: "ml-wr11",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "ML - Lecture 05.pdf",
      marks: 5,
      type: "compare",
      question:
        "(a) Compare **One-Versus-All (OvA)** and **One-Versus-One (OvO)** for classifying the 10 MNIST digit classes using binary classifiers (number of classifiers, training subset, and prediction rule). (b) Contrast **Multiclass**, **Multilabel**, and **Multioutput** classification with one concrete example each.",
      modelAnswer:
        "**(a) OvA vs. OvO on $N=10$ digits:**\n- **OvA (OvR):** Trains $N = 10$ binary classifiers (each class vs. all other 9 combined on the full dataset). At inference, runs all 10 and picks the class with the **highest confidence score**.\n- **OvO:** Trains $\\frac{N(N-1)}{2} = 45$ pairwise binary classifiers (each trained only on data from its 2 classes). At inference, runs all 45 and selects the class with the **majority vote** (faster for algorithms like SVM that scale poorly with dataset size).\n\n**(b) Classification Taxonomy:**\n- **Multiclass:** Single label chosen from $>2$ mutually exclusive classes (e.g., MNIST digit 0–9).\n- **Multilabel:** Multiple binary presence/absence tags per instance, e.g., `[1, 0, 1]` for `[Alice, Bob, Charlie]` in a group photo.\n- **Multioutput:** Generalization of multilabel where each output label can itself be multiclass (often interdependent), e.g., an environmental sensor simultaneously classifying Temperature (Moderate), AQI (Unhealthy), and Noise (Loud).",
      rubric: [
        "OvA: 10 classifiers + highest confidence score (1 mark)",
        "OvO: 45 classifiers ($N(N-1)/2$) + majority vote + small training subsets (1.5 marks)",
        "Clear definitions and distinct examples for Multiclass, Multilabel, and Multioutput (2.5 marks)"
      ],
      commonTrap:
        "Confusing Multilabel (each output is binary 0/1) with Multioutput (each output can take >2 classes)."
    },
    {
      id: "ml-wr12",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      marks: 6,
      type: "proof",
      question:
        "For Linear Regression with cost function $\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{1}{m}\\sum_{i=1}^m (\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)})^2$: (a) Derive $\\frac{\\partial}{\\partial \\theta_j}\\text{MSE}(\\boldsymbol{\\theta})$ and write the vectorized Nabla gradient $\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$ and Batch GD update equation. (b) Explain why MSE guarantees convergence to the global minimum, what happens when the learning rate $\\eta$ is too low vs. too high, and why `StandardScaler` speeds up convergence.",
      modelAnswer:
        "**(a) Gradient Derivation:** By the chain rule:\n$$\\frac{\\partial}{\\partial \\theta_j}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\sum_{i=1}^m \\left(\\boldsymbol{\\theta}^T \\mathbf{x}^{(i)} - y^{(i)}\\right)x_j^{(i)}$$\nStacking $j = 0, \\dots, n$ yields the Nabla gradient vector:\n$$\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta} - \\mathbf{y})$$\n**Batch GD Update:** $\\boldsymbol{\\theta}^{(\\text{next})} = \\boldsymbol{\\theta} - \\eta \\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$, iterating until $\\|\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}\\| < \\epsilon$.\n\n**(b) Convergence & Scaling:**\n- *Convexity:* MSE is convex (bowl-shaped with no local minima, only one global minimum) and has a continuous slope, guaranteeing GD approaches the global minimum.\n- *Learning Rate $\\eta$:* Too low -> very slow convergence requiring many epochs; too high -> jumps across the valley and diverges.\n- *Feature Scaling:* Without `StandardScaler`, different feature scales stretch the MSE bowl into a long narrow valley, making GD oscillate slowly instead of heading straight toward the minimum.",
      rubric: [
        "Correct partial derivative and vectorized $\\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta}-\\mathbf{y})$ (2.5 marks)",
        "Correct downhill update rule with $-\\eta$ and stopping tolerance $\\epsilon$ (1 mark)",
        "Convexity + continuous slope convergence guarantee (1 mark)",
        "Learning rate too-low/too-high behavior + elongated-bowl scaling explanation (1.5 marks)"
      ],
      commonTrap:
        "Writing $+\\eta\\nabla$ instead of $-\\eta\\nabla$, or omitting the factor of $2$ in the MSE derivative."
    },
    {
      id: "ml-wr13",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      marks: 5,
      type: "compare",
      question:
        "Compare **Batch Gradient Descent**, **Stochastic Gradient Descent (SGD)**, and **Mini-Batch Gradient Descent** across: data per step, speed/memory (out-of-core support), convergence smoothness, and escaping local minima. Explain the role of **Simulated Annealing** and a **Learning Schedule** in SGD.",
      modelAnswer:
        "- **Batch GD:** Computes gradient over the **entire training set ($m$)** every step. Smooth convergence straight to the minimum, but terribly slow on huge $m$, no out-of-core support, and easily trapped in local minima on non-convex functions.\n- **Stochastic GD (SGD):** Picks **1 random instance** per step. Very fast, tiny memory footprint (supports **out-of-core** learning), and its random bouncing helps jump out of local minima — but it never settles exactly at the minimum.\n- **Mini-Batch GD:** Uses a small random subset (e.g., 32, 64, 128) per step. Exploits **GPU vectorization**, uses manageable memory (ideal for deep learning), and balances SGD's speed with smoother convergence.\n\n**Simulated Annealing & Learning Schedule:** To solve SGD's settling dilemma, a *learning schedule* gradually decreases $\\eta$ over iterations — starting large to move fast and escape local minima, then cooling down so parameters settle near the global minimum (too-rapid decay freezes halfway).",
      rubric: [
        "Accurate comparison across all 3 variants (data/step, speed/out-of-core, smoothness, local minima) (3.5 marks)",
        "Clear explanation of Simulated Annealing, Learning Schedule, and risk of decaying too fast (1.5 marks)"
      ],
      commonTrap:
        "Claiming Batch GD is slow when the number of *features* $n$ is large — Batch GD scales well with $n$ and is only slow when the number of *instances* $m$ is huge."
    },
    {
      id: "ml-wr14",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 06.pdf",
      marks: 6,
      type: "proof",
      question:
        "(a) Decompose generalization error into Bias, Variance, and Irreducible Error, and explain how **Learning Curves** and **Early Stopping** diagnose and control overfitting. (b) Write the Logistic Regression model equation with the Sigmoid function $\\sigma(z)$, state its limits as $z \\to \\pm\\infty$ and $z = 0$, and explain how **Log Loss** scores predictions.",
      modelAnswer:
        "**(a) Bias-Variance & Early Stopping:**\n$\\text{Generalization Error} = \\text{Bias} + \\text{Variance} + \\text{Irreducible Error}$ (data noise, reduced only by cleaning data). Increasing complexity lowers Bias but raises Variance.\n- *Learning Curves:* Underfitting -> both train & val errors high and close; Good Fit -> both converge low; Overfitting -> low train error, wide gap to higher/rising val error.\n- *Early Stopping:* Halts training when validation error stops decreasing and starts rising, rolling back to the lowest-validation-error checkpoint (with noisy SGD/mini-batch curves, wait to confirm sustained rise before rolling back).\n\n**(b) Logistic Regression & Log Loss:**\nModel: $\\hat{p} = \\sigma(\\boldsymbol{\\theta}^T \\mathbf{x}) = \\frac{1}{1 + e^{-\\boldsymbol{\\theta}^T \\mathbf{x}}} \\in (0, 1)$.\nLimits: $\\lim_{z\\to+\\infty}\\sigma(z) = 1$, $\\lim_{z\\to-\\infty}\\sigma(z) = 0$, $\\sigma(0) = 0.5$ (smooth derivative unlike the step function).\nLog Loss assigns probability $\\hat{p}$ to class 1 and $1 - \\hat{p}$ to class 0, penalizing with $-\\ln(\\hat{p})$ (when $y=1$) or $-\\ln(1-\\hat{p})$ (when $y=0$): small loss for confident correct predictions, massive loss for confident wrong predictions.",
      rubric: [
        "Bias + Variance + Irreducible Error (and data-cleaning fact) (1.5 marks)",
        "Learning Curves signatures + Early Stopping with noisy-curve rollback nuance (1.5 marks)",
        "Logistic Regression equation, Sigmoid formula, and 3 limits (1.5 marks)",
        "Probability interpretation and Log Loss penalty behavior (1.5 marks)"
      ],
      commonTrap:
        "Stating that Sigmoid outputs exact 0 and 1 for finite scores, or ignoring the rollback step in Early Stopping."
    },
    {
      id: "ml-wr15",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      marks: 6,
      type: "compare",
      question:
        "(a) Compare **Hard Margin** and **Soft Margin** SVM, write the Soft Margin objective function, and explain the effect of small vs. large $C$. (b) Explain why `StandardScaler` is mandatory before SVM. (c) Explain the **Kernel Trick** and contrast the Polynomial Kernel (`degree`, `coef0`) with the Gaussian RBF Kernel (`gamma`), including how to fix an overfitting RBF SVM.",
      modelAnswer:
        "**(a) Hard vs. Soft Margin:** Hard margin forbids any point inside the street or on the wrong side — works only on clean, linearly separable data and fails or overfits on outliers. Soft margin introduces slack violations $\\xi_i$ and minimizes $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$. *Small $C$* (e.g., 0.01): cheap mistakes -> wide street (risk: underfit). *Large $C$* (e.g., 1000): expensive mistakes -> narrow street bending to outliers (risk: overfit).\n\n**(b) Mandatory Scaling:** SVM defines margin via Euclidean distances. Without `StandardScaler` ($z=(x-\\mu)/\\sigma$), large-scale features (e.g., grams 100–300) dominate and small-scale features (cm 6–9) are ignored.\n\n**(c) Kernel Trick, Poly vs. RBF:** A kernel $K(\\mathbf{a},\\mathbf{b})$ computes the high-dimensional dot product directly without creating explicit feature columns.\n- *Polynomial:* $K(\\mathbf{a},\\mathbf{b}) = (\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})^d$; `degree` controls boundary bends (high -> overfit) and `coef0` weights high- vs. low-degree terms.\n- *Gaussian RBF (default):* $K(\\mathbf{a},\\mathbf{b}) = \\exp(-\\gamma\\|\\mathbf{a}-\\mathbf{b}\\|^2)$; $\\gamma$ controls each point's reach (high $\\gamma$ -> narrow 'spotlight' islands -> overfit; low $\\gamma$ -> wide smooth 'floodlight' -> underfit). To fix an overfitting RBF SVM, **reduce $\\gamma$ and/or reduce $C$**.",
      rubric: [
        "Hard vs. Soft margin + objective $\\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$ + effect of $C$ (2 marks)",
        "Distance-based justification for `StandardScaler` (1 mark)",
        "Kernel Trick concept + Polynomial & RBF formulas and hyperparameters (2 marks)",
        "Correct overfitting fix: lower $\\gamma$ and/or lower $C$ (1 mark)"
      ],
      commonTrap:
        "Reversing the direction of $C$ or $\\gamma$ (thinking high $\\gamma$ or high $C$ reduces overfitting — both INCREASE overfitting!)."
    },
    {
      id: "ml-wr16",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "ML - Lecture 07.pdf",
      marks: 6,
      type: "numerical",
      question:
        "(a) Given two 2D feature vectors $\\mathbf{a} = [1, 2]^T$ and $\\mathbf{b} = [2, 0]^T$, compute: (1) Polynomial kernel $K(\\mathbf{a},\\mathbf{b}) = (\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})^d$ with $\\gamma=1, \\text{coef0}=1, d=3$; and (2) Gaussian RBF kernel $K(\\mathbf{a},\\mathbf{b}) = \\exp(-\\gamma\\|\\mathbf{a}-\\mathbf{b}\\|^2)$ for $\\gamma=0.1$ and $\\gamma=0.5$. (b) Explain how **Support Vector Regression (SVR)** reverses SVM classification via the $\\epsilon$-insensitive street and compare `LinearSVC`, `SVC`, and `SGDClassifier(loss='hinge')` for scalability.",
      modelAnswer:
        "**(a) Kernel Calculations:**\n1. Dot product: $\\mathbf{a}\\cdot\\mathbf{b} = (1)(2) + (2)(0) = 2$. Polynomial kernel: $K_{\\text{poly}} = (1\\cdot 2 + 1)^3 = 3^3 = 27$.\n2. Squared distance: $\\|\\mathbf{a} - \\mathbf{b}\\|^2 = (1-2)^2 + (2-0)^2 = 1 + 4 = 5$.\n   - For $\\gamma=0.1$: $K_{\\text{RBF}} = e^{-0.1(5)} = e^{-0.5} \\approx 0.6065$.\n   - For $\\gamma=0.5$: $K_{\\text{RBF}} = e^{-0.5(5)} = e^{-2.5} \\approx 0.0821$. (Higher $\\gamma$ shrinks similarity rapidly!)\n\n**(b) SVR & Scalability:**\n- **SVR ($\\epsilon$-insensitivity):** Instead of keeping points *outside* the street, SVR fits as many points as possible *inside* a street of half-width $\\epsilon$. Points inside incur zero penalty and do not affect predictions; only points outside are Support Vectors. Larger $\\epsilon$ -> wider street, fewer SVs, simpler model.\n- **Scalability:** `LinearSVC` grows $\\approx$ linearly with instances $m$; kernel `SVC` slows down rapidly (good up to tens of thousands); `SGDClassifier(loss='hinge')` trains a linear SVM **out-of-core** for huge datasets.",
      rubric: [
        "Correct dot product ($2$) and $K_{\\text{poly}} = 27$ (1.5 marks)",
        "Correct squared distance ($5$) and RBF values ($0.6065$ and $0.0821$) (1.5 marks)",
        "Accurate SVR street reversal, $\\epsilon$-insensitivity, and effect of $\\epsilon$ (1.5 marks)",
        "Scalability comparison of LinearSVC, kernel SVC, and SGDClassifier(loss='hinge') (1.5 marks)"
      ],
      commonTrap:
        "Using $\\sqrt{5}$ instead of squared distance $5$ in the Gaussian RBF exponent."
    }
  ],
  flashcards: [
    // Lecture 1 (5 cards)
    {
      id: "ml-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "State Tom Mitchell's (1997) formal definition of Machine Learning.",
      back: "A computer program learns from Experience ($E$) with respect to Task ($T$) and Performance measure ($P$) if its performance on $T$, as measured by $P$, improves with experience $E$.",
      hint: "Three letters: E, T, P."
    },
    {
      id: "ml-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "How does Machine Learning fundamentally differ from Traditional Programming?",
      back: "Traditional Programming takes Rules + Data -> Answers. Machine Learning takes Data + Answers -> Learned Rules.",
      hint: "Swap Rules and Answers between inputs and output."
    },
    {
      id: "ml-f3",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "In ML jargon, what is a Feature vs. a Label?",
      back: "Feature = attribute + value (e.g., Mileage = 15,000; inputs are called predictors). Label = desired target output (e.g., spam/not-spam or MPG).",
      hint: "Attribute + value vs. target."
    },
    {
      id: "ml-f4",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "What are $(T, P, E)$ for an Autonomous Vehicle Navigation system?",
      back: "$T$: Safe/efficient urban navigation; $P$: Number of successful trips without human intervention; $E$: Accumulated miles driven and diverse traffic scenarios.",
      hint: "Performance measures human-free trips."
    },
    {
      id: "ml-f5",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Why does ML Fraud Detection outperform traditional rule-based systems?",
      back: "It automatically adapts to new, evolving fraud patterns from transaction data without requiring humans to manually rewrite rules.",
      hint: "Automatic adaptation vs. manual rules."
    },

    // Lecture 2 (5 cards)
    {
      id: "ml-f6",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Why is Logistic Regression used for Classification despite having 'Regression' in its name?",
      back: "It outputs the probability that an instance belongs to a class (e.g., 20% spam) and classifies it by applying a probability threshold.",
      hint: "Probability + threshold."
    },
    {
      id: "ml-f7",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "What are the 6 key components of Reinforcement Learning, and its main training tradeoff?",
      back: "Agent, Environment, State, Actions, Reward, Policy. Main tradeoff: Exploration (trying new actions) vs. Exploitation (reusing known rewarding actions).",
      hint: "A-E-S-A-R-P + E vs. E."
    },
    {
      id: "ml-f8",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "Sampling Noise vs. Sampling Bias — what is the difference?",
      back: "Sampling Noise is random variability by pure chance (inversely related to sample size). Sampling Bias is systematic distortion caused by how samples are collected.",
      hint: "Random chance vs. flawed collection."
    },
    {
      id: "ml-f9",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "What is LOOCV and when do you prefer Stratified K-Fold CV?",
      back: "LOOCV is K-Fold with $k = m$ (total samples — thorough for tiny datasets but expensive). Prefer Stratified K-Fold for imbalanced datasets to preserve class percentages in every fold.",
      hint: "$k = m$ vs. balanced class ratios."
    },
    {
      id: "ml-f10",
      lectureId: "lec-2",
      difficulty: "hard",
      front: "State the No Free Lunch (NFL) Theorem and the role of a Train-Dev Set.",
      back: "NFL (Wolpert & Macready): No single algorithm is universally superior across all problems; averaged over all problems, all perform equally. Train-Dev (from train distribution) separates Overfitting (high Train-Dev error) from Data Mismatch (low Train-Dev, high Dev error).",
      hint: "Wolpert 1996 + Data Mismatch diagnostic."
    },

    // Lecture 3 (5 cards)
    {
      id: "ml-f11",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Multiple Regression vs. Multivariate Regression — what is the difference?",
      back: "Multiple regression uses multiple input features to predict 1 target variable; Multivariate regression predicts more than 1 dependent target variable.",
      hint: "Many inputs vs. many outputs."
    },
    {
      id: "ml-f12",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "Write the formulas for RMSE and MAE, and state which is more sensitive to outliers.",
      back: "$\\text{RMSE} = \\sqrt{\\frac{1}{m}\\sum_{i=1}^m (h(x^{(i)})-y^{(i)})^2}$ and $\\text{MAE} = \\frac{1}{m}\\sum_{i=1}^m |h(x^{(i)})-y^{(i)}|$. RMSE is much more sensitive to outliers because it squares errors.",
      hint: "Squaring amplifies big mistakes."
    },
    {
      id: "ml-f13",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "How do you identify Positive Skewness (Skewed Right) on a histogram?",
      back: "The right tail is longer/fatter than the left tail, and the Mean and Median are greater than the Mode (`scipy.stats.skew()` > 0).",
      hint: "Skew follows the longer tail."
    },
    {
      id: "ml-f14",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "What is Imputation, and what are the other two ways to handle `NaN` values?",
      back: "Imputation fills missing values with zero, mean, or median. The other two options are dropping affected rows (`dropna()`) or dropping the entire attribute.",
      hint: "Drop rows, drop column, or fill."
    },
    {
      id: "ml-f15",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "Compare Min-Max Scaling (Normalization) and Standardization.",
      back: "Min-Max (`MinMaxScaler`): $x' = \\frac{x - x_{\\min}}{x_{\\max}-x_{\\min}} \\in [0, 1]$ (outlier-sensitive). Standardization (`StandardScaler`): $z = \\frac{x - \\mu}{\\sigma}$ (mean 0, std 1, unbounded, less affected by outliers).",
      hint: "[0, 1] vs. mean 0, std 1."
    },

    // Lecture 4 (5 cards)
    {
      id: "ml-f16",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "Are Hyperparameters learned from the training data?",
      back: "No! Hyperparameters (learning rate, regularization, kernel, $k$ in k-NN) are external configuration settings chosen before training and evaluated via validation/CV.",
      hint: "External dials vs. internal weights."
    },
    {
      id: "ml-f17",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "When should you prefer `RandomizedSearchCV` over `GridSearchCV`, and what does Pipeline's `memory` parameter do?",
      back: "Use `RandomizedSearchCV` for high-dimensional or complex hyperparameter spaces (scalable & efficient). Pipeline's `memory` caches expensive fitted transformers to disk during search.",
      hint: "High-dimensional budget + disk cache."
    },
    {
      id: "ml-f18",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Which sampling distributions match Continuous, Discrete, and Categorical hyperparameters?",
      back: "Continuous -> Uniform or Log-uniform; Discrete -> Uniform discrete; Categorical -> Simple uniform sampling.",
      hint: "Log-uniform for learning rates."
    },
    {
      id: "ml-f19",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "How does a Random Forest compute Feature Importance?",
      back: "It measures how much each feature reduces uncertainty/disorder (improves node purity) across splits in all trees; features consistently improving purity earn higher importance.",
      hint: "Node purity reduction across splits."
    },
    {
      id: "ml-f20",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "What is **Model Rot**, and why use a 95% Confidence Interval before deployment?",
      back: "Model rot is slow, silent performance decay in production as live data drifts away from historical training data. A 95% CI quantifies statistical uncertainty to verify if a small gain (e.g., 0.1%) is real.",
      hint: "Stale-data decay + statistical precision."
    },

    // Lecture 5 (5 cards)
    {
      id: "ml-f21",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "State the dimensions, split, and pixel range of the MNIST dataset.",
      back: "70,000 handwritten digit images (60,000 train + 10,000 test), $28 \\times 28 = 784$ features each, pixel intensities from $0$ (white) to $255$ (black), pre-shuffled.",
      hint: "70k = 60k + 10k; 28 squared."
    },
    {
      id: "ml-f22",
      lectureId: "lec-5",
      difficulty: "easy",
      front: "Write the formulas for Precision, Recall (Sensitivity/TPR), and $F_1$ Score.",
      back: "$P = \\frac{TP}{TP+FP}$, $R = \\frac{TP}{TP+FN}$, and $F_1 = \\frac{2PR}{P+R}$ (harmonic mean — requires both $P$ and $R$ to be high).",
      hint: "FP in Precision, FN in Recall, harmonic mean for F1."
    },
    {
      id: "ml-f23",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "What are the axes of an ROC curve, the relationship between $FPR$ and $TNR$, and the AUC of perfect vs. random classifiers?",
      back: "ROC plots $TPR$ (Sensitivity) vs. $FPR$ (Fall-out $= 1 - TNR = 1 - \\text{Specificity}$). Perfect classifier hits top-left $(0,1)$ with $\\text{AUC} = 1.0$; random classifier has $\\text{AUC} = 0.5$. Use PR curve for imbalanced datasets.",
      hint: "Sensitivity vs. 1 - Specificity."
    },
    {
      id: "ml-f24",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Compare OvA and OvO for $N$ classes (classifier count & decision rule).",
      back: "OvA trains $N$ classifiers and picks the highest confidence score. OvO trains $\\frac{N(N-1)}{2}$ pairwise classifiers and picks the majority vote.",
      hint: "N scores vs. N(N-1)/2 votes."
    },
    {
      id: "ml-f25",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Distinguish Multilabel from Multioutput classification and name data augmentation examples for Image, Audio, and Text.",
      back: "Multilabel outputs multiple binary tags (e.g., `[1,0,1]`); Multioutput generalizes so each tag can be multiclass. Augmentation: Image (rotate/flip/crop), Audio (pitch shift/time stretch), Text (synonym replacement).",
      hint: "Binary tags vs. multiclass tags."
    },

    // Lecture 6 (5 cards)
    {
      id: "ml-f26",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "Write the Batch Gradient Descent gradient vector for MSE and the parameter update rule.",
      back: "$\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta}) = \\frac{2}{m}\\mathbf{X}^T(\\mathbf{X}\\boldsymbol{\\theta}-\\mathbf{y})$, and $\\boldsymbol{\\theta}^{(\\text{next})} = \\boldsymbol{\\theta} - \\eta\\nabla_{\\boldsymbol{\\theta}}\\text{MSE}(\\boldsymbol{\\theta})$. Stop when $\\|\\nabla\\| < \\epsilon$.",
      hint: "Factor of 2/m and MINUS eta."
    },
    {
      id: "ml-f27",
      lectureId: "lec-6",
      difficulty: "medium",
      front: "Why is MSE guaranteed to converge under GD, and why does feature scaling speed it up?",
      back: "MSE is convex (one global minimum, no local minima) with a continuous slope. Without `StandardScaler`, different feature scales form an elongated bowl that slows GD convergence.",
      hint: "Convex bowl vs. elongated valley."
    },
    {
      id: "ml-f28",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "What is Simulated Annealing in SGD, and what is the advantage of Mini-Batch GD?",
      back: "Simulated Annealing decays the learning rate via a learning schedule so SGD starts fast/escapes local minima and then settles near the global minimum. Mini-Batch GD (e.g., 32/64/128) gets GPU vectorization and smoother convergence.",
      hint: "Cool down learning rate + GPU batches."
    },
    {
      id: "ml-f29",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "What are the 3 components of Generalization Error, and how does Early Stopping handle noisy SGD curves?",
      back: "Bias + Variance + Irreducible Error (data noise, reduced only by cleaning data). Early Stopping waits to confirm validation error stays above its minimum, then rolls back to the lowest-error checkpoint.",
      hint: "B + V + Irreducible; wait then roll back."
    },
    {
      id: "ml-f30",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "Write the Logistic Regression Sigmoid equation, its 3 key limits, and its Log Loss behavior.",
      back: "$\\sigma(z) = \\frac{1}{1+e^{-z}}$: $\\sigma(+\\infty)=1$, $\\sigma(-\\infty)=0$, $\\sigma(0)=0.5$. Output $\\hat{p} \\in (0,1)$ is $P(y=1)$ and $1-\\hat{p}$ is $P(y=0)$; Log Loss ($-\\ln\\hat{p}$ for $y=1$) heavily penalizes confident wrong predictions.",
      hint: "S-curve in (0,1) + natural log penalty."
    },

    // Lecture 7 (5 cards)
    {
      id: "ml-f31",
      lectureId: "lec-7",
      difficulty: "easy",
      front: "What is an SVM's objective, and what happens if you delete non-Support Vector training points?",
      back: "SVM finds the hyperplane with the widest empty street (maximum margin). Deleting non-Support Vectors does NOT change the decision boundary at all; only Support Vectors define the street.",
      hint: "Widest street held up only by border points."
    },
    {
      id: "ml-f32",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "Write the Soft Margin SVM objective and state the effect of Small $C$ vs. Large $C$.",
      back: "$\\min \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\xi_i$. Small $C$ -> cheap mistakes, wide street (may underfit). Large $C$ -> expensive mistakes, narrow street bending to outliers (may overfit). Always apply `StandardScaler` first!",
      hint: "C = price of a violation."
    },
    {
      id: "ml-f33",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "Write the Polynomial and Gaussian RBF kernel formulas and explain the Kernel Trick.",
      back: "Poly: $K(\\mathbf{a},\\mathbf{b}) = (\\gamma \\mathbf{a}\\cdot\\mathbf{b} + \\text{coef0})^d$. RBF: $K(\\mathbf{a},\\mathbf{b}) = \\exp(-\\gamma\\|\\mathbf{a}-\\mathbf{b}\\|^2)$. The Kernel Trick computes high-dimensional dot products directly without generating huge explicit feature columns.",
      hint: "Dot product power vs. negative squared distance exponential."
    },
    {
      id: "ml-f34",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "How does $\\gamma$ affect a Gaussian RBF SVM ('lamp' analogy)?",
      back: "High $\\gamma$ = tiny spotlight (narrow reach, irregular islands around points -> overfitting). Low $\\gamma$ = wide floodlight (smooth boundary -> underfitting). Overfitting? Reduce $\\gamma$ (and/or $C$).",
      hint: "Spotlight (overfit) vs. Floodlight (underfit)."
    },
    {
      id: "ml-f35",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "How does Support Vector Regression (SVR) use $\\epsilon$, and which SVM class scales to huge out-of-core datasets?",
      back: "SVR fits as many instances as possible INSIDE a street of half-width $\\epsilon$ ($\\epsilon$-insensitive: interior points don't affect the model; larger $\\epsilon$ -> fewer SVs, simpler model). For huge out-of-core datasets, use `SGDClassifier(loss='hinge')`.",
      hint: "Reverse the street + hinge loss SGD."
    }
  ],
  mockExam: {
    title: "Machine Learning — Full Mock Final Exam",
    durationMinutes: 120,
    totalMarks: 60,
    instructions:
      "Answer all three sections (60 marks total). Each MCQ is worth 1 mark. For written and numerical questions, show all formulas, intermediate calculations, and concise justifications.",
    sections: [
      {
        name: "Section A: Foundations & Objective (Easy)",
        difficulty: "easy",
        marks: 20,
        mcqIds: [
          "ml-q1",
          "ml-q2",
          "ml-q5",
          "ml-q6",
          "ml-q7",
          "ml-q14",
          "ml-q16",
          "ml-q18",
          "ml-q23",
          "ml-q25",
          "ml-q39",
          "ml-q49"
        ],
        writtenIds: ["ml-wr1", "ml-wr7"]
      },
      {
        name: "Section B: Models, Metrics & Applied Analysis (Medium)",
        difficulty: "medium",
        marks: 20,
        mcqIds: [
          "ml-q8",
          "ml-q9",
          "ml-q10",
          "ml-q19",
          "ml-q20",
          "ml-q27",
          "ml-q31",
          "ml-q40",
          "ml-q48",
          "ml-q53"
        ],
        writtenIds: ["ml-wr4", "ml-wr8"]
      },
      {
        name: "Section C: Math Derivations, Numericals & Advanced Topics (Hard)",
        difficulty: "hard",
        marks: 20,
        mcqIds: [
          "ml-q12",
          "ml-q13",
          "ml-q43",
          "ml-q46",
          "ml-q47",
          "ml-q51",
          "ml-q54",
          "ml-q57"
        ],
        writtenIds: ["ml-wr12", "ml-wr15"]
      }
    ]
  }
};
