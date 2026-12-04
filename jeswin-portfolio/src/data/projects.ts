/**
 * Project content. Every technical detail here was checked against
 * the project's GitHub repository (code, README and saved results).
 * To add a project, copy one object and edit it.
 */

export type DetailBlock =
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "table"; head: string[]; rows: string[][]; note?: string }
  | { kind: "images"; items: { src: string; alt: string; caption: string; w: number; h: number }[] }
  | { kind: "flow"; items: { title: string; text: string }[] };

export type DetailSection = { title: string; icon: DetailIcon; blocks: DetailBlock[] };

export type DetailIcon =
  | "overview"
  | "dataset"
  | "analysis"
  | "models"
  | "results"
  | "learnings"
  | "role"
  | "architecture"
  | "features"
  | "testing";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  type: "Individual Project" | "Collaborative College Project";
  summary: string;
  tech: string[];
  role: string[];
  repo: string;
  repoLabel: string;
  visual: "climate" | "exam";
  credit?: string;
  details: DetailSection[];
};

export const projects: Project[] = [
  {
    slug: "global-warming-prediction",
    title: "Global Warming Prediction Using Climate Data",
    shortTitle: "Global Warming Prediction",
    category: "Data Science · Machine Learning",
    type: "Individual Project",
    summary:
      "Analyses over a century of land-temperature records for 242 countries and predicts average monthly temperature, comparing a Linear Regression baseline with a Random Forest model.",
    tech: ["Python", "pandas", "NumPy", "scikit-learn", "Matplotlib"],
    role: [
      "Built the full pipeline on my own: cleaning, analysis, modelling, evaluation and charts",
      "Guided by Prof. Sahaya Jespa, Department of Computer Engineering",
    ],
    repo: "https://github.com/jeswinmenachery2228/global-warming-prediction",
    repoLabel: "jeswinmenachery2228/global-warming-prediction",
    visual: "climate",
    details: [
      {
        title: "Overview",
        icon: "overview",
        blocks: [
          { kind: "heading", text: "Problem statement" },
          {
            kind: "text",
            text: "Land temperatures have been rising, but raw climate records are huge and hard to read: hundreds of thousands of monthly readings across hundreds of countries. The question was whether a model could learn how temperature depends on country, month and year, and how a simple model compares with a more powerful one.",
          },
          { kind: "heading", text: "Objective" },
          {
            kind: "list",
            items: [
              "Clean and explore a large real-world climate dataset.",
              "Measure the long-term warming trend in the data.",
              "Train two regression models on the same data and compare them fairly on unseen test data.",
              "Use the trained models to estimate future temperatures for a chosen country.",
            ],
          },
          {
            kind: "images",
            items: [
              {
                src: "/projects/climate/1_global_temperature_trend.png",
                alt: "Line chart of global average land temperature from 1900 to 2013 with a 10-year moving average rising over time",
                caption: "Global average land temperature, 1900–2013",
                w: 1000,
                h: 500,
              },
            ],
          },
        ],
      },
      {
        title: "Dataset",
        icon: "dataset",
        blocks: [
          {
            kind: "text",
            text: "The data is Berkeley Earth's Climate Change: Earth Surface Temperature Data (Kaggle), using the file GlobalLandTemperaturesByCountry.csv, which has monthly average land temperature per country.",
          },
          {
            kind: "stats",
            items: [
              { value: "577,462", label: "records in the raw file" },
              { value: "328,818", label: "records after cleaning" },
              { value: "242", label: "countries and regions" },
              { value: "1900–2013", label: "years used" },
            ],
          },
          {
            kind: "list",
            items: [
              "Removed rows with a missing temperature reading.",
              "Extracted Year and Month from the date column.",
              "Kept data from 1900 onwards, since older readings are less reliable.",
              "Encoded country names as numeric codes.",
              "Added a Country_AvgTemp feature computed from the training data only, so no information leaks from the test set.",
            ],
          },
        ],
      },
      {
        title: "Analysis",
        icon: "analysis",
        blocks: [
          {
            kind: "flow",
            items: [
              { title: "Load", text: "Read the CSV with pandas; inspect types, missing values and summary statistics." },
              { title: "Clean", text: "Drop missing values, derive Year and Month, filter to 1900+, encode countries." },
              { title: "Explore", text: "Plot the global yearly average with a 10-year moving average; build a correlation heatmap." },
              { title: "Split", text: "80% training, 20% testing (random_state = 42)." },
              { title: "Train", text: "Fit both models on the same features: Year, Month, Country_Code, Country_AvgTemp." },
              { title: "Evaluate", text: "Score both models on the same unseen test set and visualise the results." },
            ],
          },
        ],
      },
      {
        title: "Models",
        icon: "models",
        blocks: [
          {
            kind: "table",
            head: ["", "Linear Regression", "Random Forest Regressor"],
            rows: [
              ["Role", "Simple, interpretable baseline", "Ensemble of 50 trees, max depth 20"],
              [
                "Why",
                "Warming is a slow, near-linear trend, and the Year coefficient gives the warming rate directly",
                "Temperature depends on season and location in non-linear ways; averaging many trees reduces overfitting",
              ],
              [
                "Limitation",
                "Cannot capture seasonal and regional patterns",
                "Cannot predict beyond the last year in the training data (2013)",
              ],
            ],
          },
        ],
      },
      {
        title: "Results",
        icon: "results",
        blocks: [
          {
            kind: "text",
            text: "Both models were evaluated on the same held-out 20% test set (65,764 records). These are the results saved in the repository from a run of the script.",
          },
          {
            kind: "table",
            head: ["Metric", "Linear Regression", "Random Forest"],
            rows: [
              ["Mean absolute error", "3.645 °C", "0.692 °C"],
              ["Root mean squared error", "5.201 °C", "1.070 °C"],
              ["R² score", "0.7587", "0.9898"],
              ["Predictions within ±2 °C", "48.46%", "93.15%"],
              ["Class accuracy (Cold / Moderate / Hot)", "72.24%", "95.10%"],
            ],
            note: "Class accuracy groups temperatures into Cold (< 10 °C), Moderate (10–25 °C) and Hot (> 25 °C).",
          },
          { kind: "heading", text: "Visualisations" },
          {
            kind: "images",
            items: [
              {
                src: "/projects/climate/3_actual_vs_predicted.png",
                alt: "Two scatter plots of actual versus predicted temperature for Linear Regression and Random Forest",
                caption: "Actual vs predicted temperature for both models",
                w: 1200,
                h: 500,
              },
              {
                src: "/projects/climate/5_model_comparison.png",
                alt: "Grouped bar chart comparing the two models across R², accuracy, precision, recall and F1",
                caption: "Model comparison across all percentage metrics",
                w: 1100,
                h: 500,
              },
              {
                src: "/projects/climate/7_feature_importance.png",
                alt: "Horizontal bar chart of Random Forest feature importance",
                caption: "Random Forest feature importance",
                w: 700,
                h: 400,
              },
            ],
          },
        ],
      },
      {
        title: "Learnings",
        icon: "learnings",
        blocks: [
          {
            kind: "list",
            items: [
              "Random Forest was far more accurate on unseen data, with an average error of about 0.69 °C.",
              "Linear Regression's Year coefficient showed a warming trend of about 1.03 °C per 100 years.",
              "Tree-based models cannot extrapolate: Random Forest predicts the same value for 2020, 2030 and 2050, so Linear Regression is the better tool for long-term trends.",
              "Computing engineered features from training data only is essential to avoid data leakage.",
              "Next steps: add causes such as CO₂ emissions, try time-series models (ARIMA, Prophet, LSTM) and build an interactive dashboard.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "trityanetra",
    title: "Trityanetra: Secure Online Examination Platform",
    shortTitle: "Trityanetra",
    category: "Full-Stack · Secure Web Platform",
    type: "Collaborative College Project",
    summary:
      "A role-based online examination platform for colleges with timed tests, one-time submissions, in-browser code execution, exam monitoring and AST-based plagiarism detection.",
    tech: ["TypeScript", "Node.js", "Express", "Firestore", "React", "Tailwind CSS", "Redis", "Python · FastAPI"],
    role: ["Backend development", "Database-related development (Firestore)", "Testing and debugging"],
    repo: "https://github.com/samarthkale099/Trityanetra",
    repoLabel: "samarthkale099/Trityanetra",
    visual: "exam",
    credit:
      "Team project. The repository is owned by Samarth Kale (@samarthkale099) and was built together with @Manthan-Gholap and me.",
    details: [
      {
        title: "Overview",
        icon: "overview",
        blocks: [
          {
            kind: "text",
            text: "Trityanetra lets colleges run secure online exams, including coding exams. Teachers create classrooms and timed tests, students take them inside a fixed time window, and the system records suspicious behaviour and checks coding answers for plagiarism.",
          },
        ],
      },
      {
        title: "My Role",
        icon: "role",
        blocks: [
          {
            kind: "list",
            items: [
              "Backend development on the Node.js / Express / TypeScript API.",
              "Database-related development with Firebase Firestore.",
              "Testing and debugging across the platform.",
            ],
          },
          {
            kind: "text",
            text: "This was a collaborative college project. I did not build the whole platform on my own; the team shared the work across the backend, frontend and plagiarism engine.",
          },
        ],
      },
      {
        title: "Architecture",
        icon: "architecture",
        blocks: [
          {
            kind: "flow",
            items: [
              { title: "Frontend", text: "React with TypeScript, Vite and Tailwind CSS. Separate student, teacher and college pages, with a Monaco code editor for coding answers." },
              { title: "Backend API", text: "Node.js, Express and TypeScript. Custom JWT auth with bcrypt password hashing; every permission is derived from the verified token." },
              { title: "Database", text: "Firebase Firestore through the Admin SDK. Firestore rules deny all direct access, so only the backend can read or write data." },
              { title: "Job queue", text: "Redis with BullMQ for plagiarism jobs and rate-limit counters." },
              { title: "AST engine", text: "A Python FastAPI service that compares code submissions, protected by an internal secret header." },
            ],
          },
        ],
      },
      {
        title: "Features",
        icon: "features",
        blocks: [
          {
            kind: "list",
            items: [
              "Three roles (Student, Teacher, Admin) with college-scoped access; cross-college access is denied.",
              "Timed tests whose windows are checked against server time.",
              "Draft saving and exactly one submission per student per test, enforced with Firestore transactions.",
              "Code execution through interchangeable providers (Paiza, Piston or Judge0), with rate limits.",
              "Exam monitoring: append-only, rate-limited flags for tab and behaviour events.",
              "Plagiarism detection that parses Python code into syntax trees and scores how similar submissions are.",
              "Email verification for new accounts.",
            ],
          },
        ],
      },
      {
        title: "Testing",
        icon: "testing",
        blocks: [
          {
            kind: "list",
            items: [
              "Backend tests with Vitest, run inside the Firebase emulators so no real data is touched.",
              "A dedicated security test suite covering auth bypass, IDOR, submission races, callback forgery and monitor-flag validation.",
              "End-to-end browser tests with Playwright for login, classrooms, exams and results.",
              "Python tests for the AST engine with pytest and Hypothesis.",
            ],
          },
        ],
      },
    ],
  },
];

/**
 * Other academic work. These have no public repository yet, so they
 * are listed without claims about features or completion.
 * Set `showOtherWork` to false to hide this list.
 */
export const showOtherWork = true;

export const otherWork = [
  { title: "Hospital Management System Website", area: "Web development" },
  { title: "Malpractice Avoidance System for Practical Examinations", area: "Exam integrity" },
  { title: "Expense Buddy Mobile Application", area: "Mobile app" },
  { title: "Data Structures and Algorithms Project", area: "DSA" },
];
