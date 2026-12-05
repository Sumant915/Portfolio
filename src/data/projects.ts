import { identity } from './identity.ts'

export const projectCategories = ['Machine Learning', 'Generative AI'] as const
export type ProjectCategory = (typeof projectCategories)[number]

export interface ArchitectureStep {
  label: string
  planned?: boolean
}

export interface Project {
  id: 'freight-iq' | 'renewal-iq' | 'studymate-ai'
  name: string
  title: string
  domain: string
  category: ProjectCategory
  status: string
  featured?: boolean
  affiliation?: string
  dataNote?: string
  repository: string
  problem: string
  summary: string
  technologies: readonly string[]
  highlights: readonly string[]
  architecture: readonly ArchitectureStep[]
  caseStudy: {
    solution: string
    challenge: string
    implementation: readonly string[]
    evaluation: string
    limitations: string
    future: readonly string[]
  }
}

export const freightIq = {
  id: 'freight-iq',
  name: 'FreightIQ',
  title: 'Intelligent Freight Forecasting and Vessel Optimization',
  domain: 'Logistics',
  category: 'Machine Learning',
  status: 'Forecasting implemented',
  featured: true,
  affiliation: `${identity.affiliation.organization} · ${identity.affiliation.team}`,
  repository: 'https://github.com/sambhaviparmar-boop/team-binary',
  problem: 'Volatile freight rates complicate vessel chartering and bulk cargo procurement.',
  summary: 'A team forecasting pipeline that connects a historical freight warehouse to LightGBM quantile models.',
  technologies: ['PostgreSQL', 'TimescaleDB', 'Docker', 'LightGBM'],
  highlights: ['Q10, Q50 and Q90 forecasts', '30-day and 60-day forecast horizons'],
  dataNote: 'Historical freight targets use synthetic or calibrated data. They lack independent verification as commercial freight assessments.',
  architecture: [
    { label: 'Historical freight data' },
    { label: 'PostgreSQL / TimescaleDB' },
    { label: 'Feature engineering' },
    { label: 'LightGBM quantile model' },
    { label: 'Q10 / Q50 / Q90 forecasts' },
    { label: 'Vessel optimization', planned: true },
    { label: 'Decision dashboard', planned: true },
  ],
  caseStudy: {
    solution: 'Forecast a range of possible freight rates so future planning tools can compare vessel options under uncertainty.',
    challenge: 'Construct features using only data available at the forecast date and calibrate intervals against later observations.',
    implementation: [
      'PostgreSQL and TimescaleDB historical warehouse with Docker infrastructure',
      'Historical freight ingestion, validation, and database-to-ML integration',
      'Point-in-time features and LightGBM quantile regression',
      'Q10, Q50, and Q90 forecasts at 30 and 60 days, with prediction interval calibration',
    ],
    evaluation: 'The team uses chronological holdouts and expanding-window backtests to examine forecast error and interval coverage. Forecasting implementation is complete and formal acceptance is pending.',
    limitations: 'Forecast evaluation is based on synthetic or calibrated historical targets. Performance against live commercial freight assessments remains unverified.',
    future: [
      'OR-Tools vessel optimization and vessel class selection',
      'Port and berth feasibility constraints',
      'Decision-support dashboard for exploring forecasts and vessel recommendations',
    ],
  },
} as const satisfies Project

export const projects: readonly Project[] = [
  freightIq,
  {
    id: 'renewal-iq',
    name: 'RenewalIQ',
    title: 'Insurance Renewal Prediction and Incentive Recommendation',
    domain: 'Insurance',
    category: 'Machine Learning',
    status: 'Prediction API implemented',
    repository: 'https://github.com/Sumant915/Insaurence-Project',
    problem: 'Insurers need to identify policies at risk of lapsing and decide where incentives may help.',
    summary: 'A Random Forest pipeline estimates renewal probability. A FastAPI service uses that score and the premium to compare candidate incentives.',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'NumPy', 'FastAPI'],
    highlights: ['Renewal probability scoring', 'Incentive recommendations', 'Individual and batch predictions'],
    architecture: [
      { label: 'Input features' },
      { label: 'Preprocessing' },
      { label: 'Random Forest model' },
      { label: 'Renewal probability' },
      { label: 'Incentive recommendation' },
    ],
    caseStudy: {
      solution: 'Pair a renewal probability estimate with an incentive search that compares expected net revenue against a no-incentive baseline.',
      challenge: 'Keep incoming data aligned with the fitted preprocessing pipeline and account for missing values in customer records.',
      implementation: [
        'Reuse a fitted imputer and combine late-payment counts into a feature',
        'Score renewal probability with a saved Scikit-learn Random Forest pipeline',
        'Compare incentive amounts using premium, assumed uplift, and incentive cost',
        'Serve individual scoring and batch CSV or Excel predictions with FastAPI',
      ],
      evaluation: 'Evaluate probability calibration and discrimination on held-out policy records. Compare incentive decisions against the no-incentive baseline and validate uplift separately with observed outcomes.',
      limitations: 'The incentive rule uses assumed uplift. Actual retention lift, model performance, and realized revenue gains remain unverified.',
      future: ['Document a repeatable holdout evaluation', 'Calibrate scores and validate incentive response with observed outcomes'],
    },
  },
  {
    id: 'studymate-ai',
    name: 'StudyMate AI',
    title: 'RAG-Based Educational Assistant',
    domain: 'Education',
    category: 'Generative AI',
    status: 'Textbook Q&A implemented',
    repository: 'https://github.com/Sumant915/StudyMateAI',
    problem: 'Students need explanations that connect directly to the Class 10 materials they are studying.',
    summary: 'A FastAPI assistant retrieves relevant textbook passages from subject-specific FAISS indexes and answers questions with source references.',
    technologies: ['Python', 'FAISS', 'Sentence embeddings', 'RAG', 'FastAPI'],
    highlights: ['PDF text processing', 'Subject-specific semantic search', 'Answers with textbook references'],
    architecture: [
      { label: 'Documents' },
      { label: 'Text processing' },
      { label: 'Embeddings' },
      { label: 'FAISS' },
      { label: 'Context retrieval' },
      { label: 'Answer generation' },
    ],
    caseStudy: {
      solution: 'Retrieve passages from the chosen subject first, then give the answer model that context and surface source filenames and pages.',
      challenge: 'Select relevant passages while keeping the context focused when students ask broad questions or follow-ups.',
      implementation: [
        'Extract and split PDF text and produce sentence embeddings',
        'Search subject-specific FAISS indexes for relevant textbook passages',
        'Generate context-based answers through FastAPI with source references',
      ],
      evaluation: 'The repository documents mocked API tests. A textbook question set would let retrieval relevance and answer grounding be evaluated separately.',
      limitations: 'The indexed textbooks have gaps. Social Science currently covers History, and chapter selection in the interface does not constrain retrieval.',
      future: ['Expand textbook coverage', 'Add chapter-scoped retrieval and a documented answer evaluation set'],
    },
  },
]
