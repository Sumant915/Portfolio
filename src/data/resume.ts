export const resumeEducation = {
  university: 'RGPV University',
  period: '2024–2028',
  cgpa: '8.2/10',
} as const

export const resumeFacts = {
  education: `${resumeEducation.university}, ${resumeEducation.period}, CGPA ${resumeEducation.cgpa}`,
  interests: 'Machine Learning and Data Science internships',
  certifications: ['Introduction to Modern AI', 'Apply AI: Analyze Customer Reviews'],
  issuer: 'Cisco Networking Academy via LNCT',
  bank: 'Exploratory analysis of 50,000+ loan records across 122 features, including missing-value treatment, outlier analysis and visualization of customer risk patterns.',
  retail: 'An XGBoost regression pipeline predicted daily sales from historical Rossmann data. Features included store, promotion, holiday, competition and calendar information. The resume reports deployment through FastAPI.',
  retailMetrics: 'Resume-reported test results were R² 0.935, RMSE 793.81 and MAE 546.14. These results have not been independently verified.',
  activities: 'The resume documents participation in the BGI National Hackathon in May 2026 and ongoing data structures and algorithms practice.',
} as const
