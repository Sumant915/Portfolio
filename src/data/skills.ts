import type { Project } from './projects'

export const exploringAreas = [
  { label: 'Machine Learning' },
  { label: 'Generative AI' },
  { label: 'MLOps' },
  { label: 'Time-Series Forecasting' },
  { label: 'Backend Engineering' },
  { label: 'DSA', expanded: 'Data Structures and Algorithms' },
] satisfies readonly { label: string; expanded?: string }[]

export const skillFilters = [
  { id: 'programming', label: 'Programming' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'data', label: 'Data Engineering' },
  { id: 'backend', label: 'Backend' },
  { id: 'genai', label: 'Generative AI' },
  { id: 'tools', label: 'Developer Tools' },
  { id: 'exploring', label: 'Currently Exploring' },
] as const

export type SkillCategoryId = (typeof skillFilters)[number]['id']

interface Skill {
  name: string
  projectIds?: readonly Project['id'][]
  context?: string
}

export interface SkillGroup {
  id: SkillCategoryId
  title: string
  skills: readonly Skill[]
}

const freight = ['freight-iq'] as const
const renewal = ['renewal-iq'] as const
const study = ['studymate-ai'] as const
const allProjects = ['freight-iq', 'renewal-iq', 'studymate-ai'] as const
const forecastingAndRenewal = ['freight-iq', 'renewal-iq'] as const
const apiProjects = ['renewal-iq', 'studymate-ai'] as const

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', projectIds: allProjects },
      { name: 'C++', context: 'Algorithm practice' },
      { name: 'SQL', projectIds: freight },
      { name: 'JavaScript', projectIds: study },
      { name: 'TypeScript', context: 'Used in this portfolio' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    skills: [
      { name: 'Scikit-learn', projectIds: renewal },
      { name: 'LightGBM', projectIds: freight },
      { name: 'XGBoost', context: 'Learning interest' },
      { name: 'Regression', projectIds: freight },
      { name: 'Classification', projectIds: renewal },
      { name: 'Model Evaluation', projectIds: freight },
      { name: 'Quantile Regression', projectIds: freight },
      { name: 'Time-Series Forecasting', projectIds: freight },
    ],
  },
  {
    id: 'data',
    title: 'Data Science & Engineering',
    skills: [
      { name: 'Pandas', projectIds: forecastingAndRenewal },
      { name: 'NumPy', projectIds: forecastingAndRenewal },
      { name: 'PostgreSQL', projectIds: freight },
      { name: 'TimescaleDB', projectIds: freight },
      { name: 'MySQL', context: 'Learning interest' },
      { name: 'Data Preprocessing', projectIds: forecastingAndRenewal },
      { name: 'Feature Engineering', projectIds: forecastingAndRenewal },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    skills: [
      { name: 'FastAPI', projectIds: apiProjects },
      { name: 'REST APIs', projectIds: apiProjects },
      { name: 'Python Backend Development', projectIds: apiProjects },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    skills: [
      { name: 'Retrieval-Augmented Generation', projectIds: study },
      { name: 'FAISS', projectIds: study },
      { name: 'Sentence Embeddings', projectIds: study },
      { name: 'Semantic Search', projectIds: study },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: [
      { name: 'Docker', projectIds: freight },
      { name: 'Git', context: 'Version control' },
      { name: 'GitHub', projectIds: allProjects },
      { name: 'Jupyter Notebook', projectIds: freight },
      { name: 'VS Code', context: 'Portfolio workspace' },
    ],
  },
  {
    id: 'exploring',
    title: 'Currently Exploring',
    skills: [
      { name: 'MLOps' },
      { name: 'Model Monitoring' },
      { name: 'Production ML Deployment' },
      { name: 'OR-Tools', context: 'Planned for FreightIQ' },
      { name: 'AI Agents' },
    ],
  },
]

export const workflowSteps = [
  { id: 'collect', label: 'Data Collection' },
  { id: 'process', label: 'Data Processing' },
  { id: 'train', label: 'Model Training' },
  { id: 'evaluate', label: 'Evaluation' },
  { id: 'integrate', label: 'API Integration' },
  { id: 'deploy', label: 'Deployment' },
] as const
