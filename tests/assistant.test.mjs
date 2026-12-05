import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { answerQuestion, normalize, maxQuestionLength } from '../src/services/assistant/retrieval.ts'
import { suggestedQuestions } from '../src/data/assistantKnowledge.ts'
import { approvedResume, resumePath } from '../build/portfolioAssets.ts'

const reply = (question) => answerQuestion(question).parts.map(({ title, text }) => [title, ...text].join(' ')).join('\n')

test('normalizes accents, punctuation, case and synonyms', () => {
  assert.equal(normalize('RÉSUMÉ, ML + EPAM Center of Excellence'), 'resume machine learning epam coe')
})

test('all recruiter prompts retrieve relevant supported entries', () => {
  const expected = ['About', 'FreightIQ', 'EPAM', 'Models', 'RenewalIQ', 'StudyMate', 'Applied skills', 'certifications', 'Education', 'Rossmann', 'Internship', 'Resume', 'Contact', 'GitHub']
  suggestedQuestions.forEach((prompt, index) => assert.ok(answerQuestion(prompt).parts[0].title.includes(expected[index]), prompt))
})

test('retrieves paraphrases, multiple matches, and clear fallback for unknown or ambiguous questions', () => {
  assert.match(reply('What is his GPA at LNCT?'), /8\.2\/10/)
  assert.match(reply('Which credentials are from Cisco?'), /Introduction to Modern AI.*Analyze Customer Reviews/)
  const combined = reply('Compare FAISS and the Random Forest project')
  assert.match(combined, /StudyMate AI/)
  assert.match(combined, /RenewalIQ/)
  for (const inquiry of ['How does it work?', 'How do volcanoes erupt?']) assert.match(reply(inquiry), /couldn’t match/)
})

test('separates sprint statuses, mentorship participation and synthetic historical freight data', () => {
  assert.match(reply('What was his contribution in Team Binary?'), /educational and industry mentorship program.*AI\/ML Project Contributor/)
  assert.match(reply('What was his contribution in Team Binary?'), /Formal acceptance for forecasting is pending/)
  assert.match(reply('Explain vessel optimization'), /Vessel optimization is upcoming.*dashboard is planned/)
  assert.match(reply('Does FreightIQ use synthetic data?'), /synthetic or calibrated data/)
})

test('cites resume metrics and delegates time-sensitive stats to the dashboard', () => {
  assert.match(reply('What are the Rossmann results?'), /Resume-reported.*0\.935.*793\.81.*546\.14/)
  const response = answerQuestion('How many LeetCode problems has he solved? I heard 400 or 469.')
  assert.ok(response.parts[0].sources.some(({ href }) => href === '#activity'))
  assert.doesNotMatch(reply('How many LeetCode problems has he solved?'), /400|469/)
})

test('uses safe fixed links and gates resume actions', () => {
  const question = 'Can I download his résumé?'
  assert.equal(answerQuestion(question).parts[0].sources[0].href, '#contact')
  const url = '/portfolio/resume/Sumantra_Singh_Resume.pdf'
  const available = answerQuestion(question, { url, filename: 'Sumantra_Singh_Resume.pdf' }).parts[0].sources
  assert.deepEqual(available.map(({ href }) => href), [url, url])
  assert.equal(available[1].download, 'Sumantra_Singh_Resume.pdf')
  for (const question of [...suggestedQuestions, '<img src=x onerror=alert(1)>certifications']) {
    for (const part of answerQuestion(question).parts) {
      assert.ok(part.sources.every(({ href }) => /^(#|https:\/\/)/.test(href)))
      assert.doesNotMatch(part.text.join(' '), /onerror|<script/)
    }
  }
})

test('validates empty and oversized questions', () => {
  assert.equal(answerQuestion(' \t '), null)
  assert.equal(answerQuestion('a'.repeat(maxQuestionLength + 1)), null)
})

test('requires an explicit exact fingerprint and valid PDF signature', () => {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-consent-'))
  try {
    const sample = Buffer.from('%PDF-1.4\nSynthetic test fixture')
    const sha = createHash('sha256').update(sample).digest('hex')
    assert.equal(approvedResume(sha, dir), null)
    mkdirSync(join(dir, 'resume'))
    writeFileSync(join(dir, resumePath), sample)
    assert.equal(approvedResume(undefined, dir), null)
    assert.equal(approvedResume('0'.repeat(64), dir), null)
    assert.deepEqual(approvedResume(sha, dir), sample)
    writeFileSync(join(dir, resumePath), 'Replacement document')
    assert.equal(approvedResume(sha, dir), null)
  } finally {
    rmSync(join(dir, resumePath), { force: true })
  }
})
