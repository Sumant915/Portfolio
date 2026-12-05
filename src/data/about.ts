import { profile } from './profile'

export const careerInterests = [
  'Machine Learning Engineering',
  'Artificial Intelligence',
  'Backend Development',
  'Production ML Systems',
] as const

export const buildingInterests = [
  'Predictive machine learning systems',
  'Time-series forecasting systems',
  'Retrieval-Augmented Generation applications',
  'Intelligent backend APIs',
  'Data-driven applications',
] as const

export const engineeringPrinciples = [
  'Understand the problem.',
  'Design an appropriate solution.',
  'Build reliable systems.',
  'Evaluate performance.',
  'Continuously improve.',
] as const

export const academicMilestones = [
  {
    id: 'specialization',
    label: 'Specialization',
    title: profile.education.specialization,
    detail: profile.education.institution,
  },
  {
    id: 'participation',
    label: 'Participation',
    title: profile.affiliation.organization,
    detail: profile.affiliation.team,
  },
  {
    id: 'graduation',
    label: 'Expected graduation',
    title: String(profile.education.graduationYear),
    detail: profile.education.degree,
  },
] as const
