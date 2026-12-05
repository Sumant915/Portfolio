import { identity } from './identity'

export { developerProfiles } from './identity'

declare const __PORTFOLIO_PORTRAIT__: string | null
declare const __PORTFOLIO_RESUME__: string | null
declare const __PORTFOLIO_EMAIL__: string | null

const publicBase = import.meta.env.BASE_URL

export const profile = {
  ...identity,
  email: __PORTFOLIO_EMAIL__,
  portraitUrl: __PORTFOLIO_PORTRAIT__ ? `${publicBase}${__PORTFOLIO_PORTRAIT__}` : null,
  resumeUrl: __PORTFOLIO_RESUME__ ? `${publicBase}${__PORTFOLIO_RESUME__}` : null,
  resumeFilename: 'Sumantra_Singh_Resume.pdf',
}
