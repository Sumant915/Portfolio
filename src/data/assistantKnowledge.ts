import { identity, developerProfiles } from './identity.ts'
import { coeExperience, freightSprints, technicalContributions } from './experience.ts'
import { projects } from './projects.ts'
import { resumeFacts } from './resume.ts'
import { skillGroups } from './skills.ts'

export interface Source {
  label: string
  href: string
  download?: string
}

export interface KnowledgeEntry {
  id: string
  title: string
  aliases: readonly string[]
  text: readonly string[]
  sources: readonly Source[]
  followups: readonly string[]
}

const about = { label: 'About and education', href: '#about' }
const experience = { label: 'EPAM CoE experience', href: '#experience' }
const featured = { label: 'Featured projects', href: '#projects' }
const skills = { label: 'Technical skills', href: '#skills' }
const activity = { label: 'Developer activity', href: '#activity' }
const resume = { label: 'Resume availability', href: '#contact-resume' }
const contact = { label: 'Contact', href: '#contact' }
const resumeSource = [resume]
const education = identity.education

const projectAliases: Record<(typeof projects)[number]['id'], string[]> = {
  'freight-iq': ['freightiq', 'freight iq', 'freight forecasting', 'vessel optimization', 'freight data', 'freight model', 'synthetic freight data', 'lightgbm', 'timescaledb', 'postgresql', 'quantile forecasts'],
  'renewal-iq': ['renewaliq', 'renewal iq', 'insurance renewal', 'renewal prediction', 'random forest', 'incentive recommendation'],
  'studymate-ai': ['studymate', 'study mate', 'study mate ai', 'faiss', 'rag', 'textbook assistant', 'sentence embeddings'],
}

export const suggestedQuestions = [
  'Who is Sumantra Singh?',
  'Tell me about FreightIQ.',
  'What did Sumantra contribute to EPAM CoE?',
  'What machine learning models has he used?',
  'Explain RenewalIQ.',
  'How does StudyMate AI work?',
  'What are his technical skills?',
  'What certifications does he have?',
  'What is his educational background?',
  'Tell me about his retail forecasting project.',
  'Is he open to internships?',
  'Can I view his resume?',
  'How can I contact him?',
  'Where can I explore his GitHub repositories?',
] as const

export const assistantKnowledge: readonly KnowledgeEntry[] = [
  { id: 'profile', title: 'About Sumantra', aliases: ['who is sumantra', 'about sumantra', 'introduce yourself', 'background', 'bio'],
    text: [`${identity.name} is a ${education.degree} student specializing in ${education.specialization} at ${education.institution}. His expected graduation is ${education.graduationYear}. He is interested in machine learning, data science, AI and backend engineering.`],
    sources: [about], followups: [suggestedQuestions[8], suggestedQuestions[1]] },
  { id: 'education', title: 'Education', aliases: ['education', 'educational background', 'degree', 'college', 'university', 'graduation', 'academic background', 'cgpa', 'gpa', 'lnct', 'rgpv', 'aiml'],
    text: [`${education.degree} in ${education.specialization} at ${education.institution}. Expected graduation is ${education.graduationYear}.`, `The supplied resume reports ${resumeFacts.education}.`],
    sources: [about, resume], followups: [suggestedQuestions[7], suggestedQuestions[11]] },
  { id: 'epam', title: 'EPAM Center of Excellence', aliases: ['epam', 'coe', 'team binary', 'contributions', 'contribute', 'mentorship', 'sprint progress', 'individual contribution', 'team deliverables'],
    text: [`Sumantra participates in EPAM CoE, an educational and industry mentorship program, with ${identity.affiliation.team}. He is an ${coeExperience.role} on FreightIQ, in a ${coeExperience.teamSize}-member team.`, `Individual contributions include ${technicalContributions.slice(0, 3).map(({ detail }) => detail).join(' ')}`.replace('include Experimented', 'included the following. Experimented'), `Team sprint progress. ${freightSprints.map(({ title, status }) => `${title} is ${status}`).join(', ')}. Formal acceptance for forecasting is pending.`],
    sources: [experience], followups: [suggestedQuestions[1], suggestedQuestions[3]] },
  ...projects.map((project): KnowledgeEntry => ({
    id: project.id, title: project.name, aliases: [project.name, ...projectAliases[project.id]],
    text: [
      project.summary,
      ...(project.id === 'freight-iq'
        ? [`Implemented work includes ${project.caseStudy.implementation.join('; ')}. Vessel optimization is upcoming and the decision-support dashboard is planned.`, project.dataNote ?? '']
        : [`${project.caseStudy.implementation.join('. ')}.`]),
    ],
    sources: [featured, { label: `${project.name} repository`, href: project.repository }],
    followups: [suggestedQuestions[3], suggestedQuestions[project.id === 'freight-iq' ? 2 : 6]],
  })),
  { id: 'featured', title: 'Featured projects', aliases: ['featured projects', 'portfolio projects', 'projects', 'case studies'],
    text: projects.map(({ name, summary }) => `${name} — ${summary}`),
    sources: [featured], followups: [suggestedQuestions[1], suggestedQuestions[4], suggestedQuestions[5]] },
  { id: 'models', title: 'Models used', aliases: ['models', 'machine learning models', 'algorithms used', 'predictive models', 'ml models'],
    text: ['FreightIQ uses LightGBM quantile regression and RenewalIQ uses a Scikit-learn Random Forest.', 'The supplied resume documents XGBoost regression for Rossmann retail forecasting.'],
    sources: [featured, resume], followups: [suggestedQuestions[1], suggestedQuestions[9]] },
  { id: 'skills', title: 'Applied skills and learning interests', aliases: ['skills', 'technical skills', 'tech stack', 'technologies', 'tools', 'programming languages', 'currently exploring', 'mlops'],
    text: [
      ...skillGroups.filter(({ id }) => id !== 'exploring').map(({ title, skills }) => {
        const applied = skills.filter(({ projectIds }) => projectIds).map(({ name }) => name)
        const context = skills.filter(({ projectIds }) => !projectIds).map(({ name, context }) => `${name} (${context})`)
        return `${title} — ${[...applied, ...context].join(', ')}.`
      }),
      `Currently exploring ${skillGroups.find(({ id }) => id === 'exploring')?.skills.map(({ name }) => name).join(', ')}. The supplied resume also reports using XGBoost on Rossmann.`,
    ],
    sources: [skills, resume], followups: [suggestedQuestions[3], suggestedQuestions[1]] },
  { id: 'certifications', title: 'Resume-reported certifications', aliases: ['certification', 'certifications', 'certificate', 'credentials', 'cisco', 'modern ai', 'customer reviews'],
    text: [`The supplied resume lists ${resumeFacts.certifications.join(' and ')}. Both are from ${resumeFacts.issuer}.`],
    sources: resumeSource, followups: [suggestedQuestions[8], suggestedQuestions[11]] },
  { id: 'bank', title: 'Bank Loan Risk Analysis', aliases: ['bank', 'bank loan', 'loan risk', 'loan analysis', 'default analysis', 'credit risk'],
    text: [`This additional project is documented in the supplied resume. ${resumeFacts.bank}`],
    sources: resumeSource, followups: [suggestedQuestions[9], suggestedQuestions[6]] },
  { id: 'retail', title: 'Rossmann Retail Demand Forecasting', aliases: ['rossmann', 'retail forecasting', 'retail sales', 'retail analytics', 'xgboost', 'rmse'],
    text: [`This additional project is documented in the supplied resume. ${resumeFacts.retail}`, resumeFacts.retailMetrics],
    sources: resumeSource, followups: [suggestedQuestions[3], suggestedQuestions[11]] },
  { id: 'career', title: 'Internship interests', aliases: ['internship', 'internships', 'opportunities', 'available for work', 'hiring', 'career', 'open to work', 'machine learning career'],
    text: [`Sumantra is open to internships and collaborations. His current career focus is ${identity.careerObjective}. The supplied resume also lists ${resumeFacts.interests}.`],
    sources: [about, contact], followups: [suggestedQuestions[12], suggestedQuestions[11]] },
  { id: 'activity', title: 'Developer activity', aliases: ['leetcode', 'solved', 'problem count', 'commits', 'contributions count', 'github activity', 'coding activity', 'statistics', 'how many problems'],
    text: ['See Developer Activity for the latest available GitHub and LeetCode data and its timestamp. The dashboard labels cached data when applicable.'],
    sources: [activity, { label: 'LeetCode profile', href: developerProfiles.leetcode.url }], followups: [suggestedQuestions[13], suggestedQuestions[6]] },
  { id: 'github', title: 'GitHub repositories', aliases: ['github', 'repositories', 'repos', 'source code', 'developer profiles'],
    text: ['Sumantra’s public repositories are available through his GitHub profile. The Featured Projects section links directly to each of the three featured repositories.'],
    sources: [{ label: 'GitHub repositories', href: `${developerProfiles.github.url}?tab=repositories` }, featured], followups: [suggestedQuestions[1]] },
  { id: 'hackathon', title: 'Resume-reported activities', aliases: ['hackathon', 'bgi', 'activities', 'dsa practice'],
    text: [resumeFacts.activities], sources: resumeSource, followups: [suggestedQuestions[8]] },
  { id: 'resume', title: 'Resume', aliases: ['resume', 'cv', 'curriculum vitae', 'download resume', 'view resume', 'see resume'],
    text: [], sources: resumeSource, followups: [suggestedQuestions[8], suggestedQuestions[7]] },
  { id: 'contact', title: 'Contact', aliases: ['contact', 'reach', 'email', 'linkedin', 'phone', 'phone number', 'mobile number', 'whatsapp', 'get in touch'],
    text: ['Use the Contact section to prepare an email draft or reach out on LinkedIn.'], sources: [contact, ...identity.socials.filter(({ label }) => label === 'LinkedIn')], followups: [suggestedQuestions[10]] },
]
