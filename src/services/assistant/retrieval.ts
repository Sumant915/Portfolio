import { assistantKnowledge, suggestedQuestions, type Source } from '../../data/assistantKnowledge.ts'

export const maxQuestionLength = 360

export function normalize(question: string) {
  return question.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/\b(?:ml|machine-learning)\b/g, 'machine learning')
    .replace(/\b(?:center|centre) of excellence\b/g, 'coe')
    .replace(/[^a-z0-9]+/g, ' ').trim()
}

export function retrieve(question: string) {
  const query = ` ${normalize(question)} `
  return assistantKnowledge.map((entry) => ({
    entry,
    score: Math.max(0, ...entry.aliases.map((alias) => {
      const word = normalize(alias)
      return query.includes(` ${word} `) ? 4 + word.split(' ').length * 3 : 0
    })),
  })).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score)
}

export interface ResumeAccess {
  url: string
  filename: string
}

export function answerQuestion(question: string, resume?: ResumeAccess) {
  const input = question.trim()
  if (!input || input.length > maxQuestionLength) return null

  const normalized = normalize(input)
  const matches = retrieve(input)
  const isMultiTopic = /\b(and|versus|compare|both|vs)\b/.test(normalized) && !/\bhow many\b/.test(normalized)
  const ambiguous = /^(?:what |how )?(?:about )?(?:it|that|this|they|he|his)(?: work| does| do)?$/.test(normalized)
  const picked = matches.filter(({ score }, index) => index === 0 || (isMultiTopic && score >= 7)).slice(0, 3)
  const entries = ambiguous ? [] : picked.map(({ entry }) => entry)

  if (!entries.length) return {
    parts: [{ title: 'Try a portfolio question', text: ['I couldn’t match that question confidently. Try naming a project or asking about education, skills, or experience.'], sources: [{ label: 'Contact', href: '#contact' }] }],
    followups: [suggestedQuestions[1], suggestedQuestions[8], suggestedQuestions[12]],
  }

  const parts = entries.map(({ id, title, text, sources }) => {
    if (id !== 'resume') return { title, text, sources }
    const actions: Source[] = resume ? [
      { label: 'View resume (PDF)', href: resume.url },
      { label: 'Download resume (PDF)', href: resume.url, download: resume.filename },
    ] : [{ label: 'Request a resume through Contact', href: '#contact' }]
    return { title, text: [resume ? 'The resume is available as a PDF.' : 'The resume PDF is not publicly shared. You can request a copy through Contact.'], sources: actions }
  })
  return { parts, followups: [...new Set(entries.flatMap(({ followups }) => followups))].filter((item) => normalize(item) !== normalized).slice(0, 3) }
}
