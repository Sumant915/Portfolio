export const developerProfiles = {
  github: { username: 'Sumant915', url: 'https://github.com/Sumant915' },
  leetcode: { username: 'sumant915_singh', url: 'https://leetcode.com/u/sumant915_singh/' },
} as const

export const identity = {
  name: 'Sumantra Singh',
  initials: 'SS',
  role: 'Aspiring AI/ML Engineer',
  careerObjective: 'Machine Learning Engineer or AI Engineer',
  location: 'Bhopal, India',
  email: 'singhsumantra920@gmail.com',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    institution: 'LNCT Bhopal',
    graduationYear: 2028,
  },
  affiliation: {
    organization: 'EPAM Center of Excellence',
    team: 'Team Binary',
  },
  socials: [
    { label: 'GitHub', href: developerProfiles.github.url },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sumantra-singh-a85956317/' },
    { label: 'LeetCode', href: developerProfiles.leetcode.url },
  ],
} as const
