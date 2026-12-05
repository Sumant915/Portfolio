import { freightIq } from './projects.ts'

export const coeExperience = {
  role: 'AI/ML Project Contributor',
  start: { label: 'July 2026', dateTime: '2026-07' },
  status: 'Ongoing program',
  teamSize: 12,
  project: {
    name: freightIq.name,
    title: freightIq.title,
    repository: freightIq.repository,
    overview: 'FreightIQ estimates a range of future dry-bulk freight rates. The team plans to use those forecasts to compare vessel and cargo options.',
    technologies: freightIq.technologies,
    horizons: '30 and 60 days',
    quantiles: 'Q10, Q50, Q90',
    coverage: '2021–2025',
    dataNote: freightIq.dataNote,
  },
} as const

export type SprintStatus = 'completed' | 'upcoming' | 'planned'

interface Sprint {
  id: string
  title: string
  status: SprintStatus
  items: readonly string[]
  note?: string
}

export const freightSprints: readonly Sprint[] = [
  {
    id: 'warehousing',
    title: 'Historical Data Warehousing',
    status: 'completed',
    items: [
      'PostgreSQL and TimescaleDB data warehouse',
      'Docker-based database infrastructure',
      'Historical freight data ingestion',
      'Data validation',
      'Port and berth specifications',
      'Trade lane information',
    ],
  },
  {
    id: 'forecasting',
    title: 'Probabilistic Freight Forecasting',
    status: 'completed',
    items: [
      'Time-series feature engineering',
      'Machine learning model experimentation',
      'LightGBM quantile regression',
      'Q10, Q50 and Q90 forecasts',
      '30-day and 60-day forecasting horizons',
      'Model evaluation',
      'Prediction interval calibration',
      'Database-to-ML integration',
    ],
    note: 'Implementation is complete. Formal acceptance is pending.',
  },
  {
    id: 'optimization',
    title: 'Vessel Optimization',
    status: 'upcoming',
    items: [
      'OR-Tools optimization',
      'Vessel class selection',
      'Cargo parcel optimization',
      'Port and berth feasibility constraints',
      'Cost-based decision support',
    ],
  },
  {
    id: 'dashboard',
    title: 'Decision Support Dashboard',
    status: 'planned',
    items: [
      'Freight forecast visualization',
      'Vessel recommendation interface',
      'Decision support for chartering officers',
      'Business analytics',
      'Role-based dashboard interfaces',
    ],
  },
]

export const technicalContributions = [
  {
    title: 'Model development',
    detail: 'Experimented with, trained, and evaluated machine learning models for LightGBM quantile forecasting.',
  },
  {
    title: 'Forecast uncertainty',
    detail: 'Analyzed forecast uncertainty and contributed to prediction interval calibration.',
  },
  {
    title: 'Features and integration',
    detail: 'Collaborated on time-series feature engineering and helped connect the database to the ML workflow.',
  },
  {
    title: 'Documentation and teamwork',
    detail: 'Contributed to technical documentation and worked with teammates to review and discuss implementation decisions.',
  },
] as const

export const experienceCompetencies = [
  {
    id: 'ml',
    title: 'Machine Learning',
    skills: ['Model training', 'Model evaluation', 'Quantile regression', 'Forecast calibration'],
  },
  {
    id: 'data',
    title: 'Data Engineering',
    skills: ['PostgreSQL', 'TimescaleDB', 'Data pipelines', 'Docker'],
  },
  {
    id: 'forecasting',
    title: 'Time-Series Forecasting',
    skills: ['Lag features', 'Rolling statistics', 'Forecast horizons', 'Probabilistic predictions'],
  },
  {
    id: 'software',
    title: 'Software Engineering',
    skills: ['Git and GitHub', 'Modular development', 'API integration', 'Technical documentation'],
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    skills: ['Agile sprint-based development', 'Technical discussions', 'Collaborative problem-solving'],
  },
] as const
