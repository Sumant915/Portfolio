import type { Project } from '../../data/projects'

const captions = {
  'freight-iq': 'Illustrative schematic · historical inputs and Q10, Q50, Q90 forecast bands',
  'renewal-iq': 'Illustrative schematic · policy signals, renewal likelihood, incentive options',
  'studymate-ai': 'Illustrative schematic · textbook passages, FAISS retrieval, sourced answer',
}

export function ProjectArtwork({ id }: { id: Project['id'] }) {
  return (
    <figure className="project-artwork" data-project={id}>
      <svg viewBox="0 0 420 200" fill="none" aria-hidden="true" focusable="false">
        {id === 'freight-iq' && (
          <>
            <path className="project-art-axis" d="M27 20v151h366M27 63h366M27 102h366M27 143h366M103 20v151M174 20v151M244 20v151M315 20v151" />
            <path className="project-art-axis" strokeDasharray="3 6" d="M244 20v151" />
            <path className="project-art-band" d="M244 108c46-24 82-62 149-56v87c-63 30-101-11-149-31Z" />
            <path className="project-art-violet" d="M244 108c46-24 82-62 149-56m-149 56c48 20 86 61 149 31" />
            <path className="project-art-cyan" d="m27 143 32-13 23 8 27-32 26 12 23-36 28 8 31-21 27 39c47 7 97-35 149-16" />
            <circle className="project-art-point" cx="244" cy="108" r="5" />
          </>
        )}
        {id === 'renewal-iq' && (
          <>
            <path className="project-art-axis" d="M45 100h60m32-39 52 39m-52 39 52-39m54 0 46-39m-46 39 46 39m34-78 45 39m-45 39 45-39" />
            <path className="project-art-violet" d="M136 61h-33m33 78h-33m186-78h32m-32 78h32" />
            <path className="project-art-cyan" d="M45 100h60m32-39 52 39m54 0 46 39m34 0 45-39" />
            <rect className="project-art-module" x="185" y="75" width="60" height="50" rx="8" />
            <path className="project-art-cyan" d="m198 104 10-13 11 9 11-13" />
            {[45, 368].map((x) => <circle className="project-art-point" key={x} cx={x} cy="100" r="5" />)}
            {[103, 323].flatMap((x) => [61, 139].map((y) => <circle className="project-art-point" key={`${x}-${y}`} cx={x} cy={y} r="4" />))}
          </>
        )}
        {id === 'studymate-ai' && (
          <>
            <rect className="project-art-module" x="37" y="45" width="74" height="98" rx="8" />
            <path className="project-art-cyan" d="M54 72h39m-39 19h39m-39 19h29" />
            <path className="project-art-axis" d="m112 94 60-39 46 41-46 47-60-49m60-39 48 88m-48 0h48l42-49-42-39h-48m90 39h52" />
            <path className="project-art-violet" d="m112 94 60-39 46 41 44-2h52" />
            <path className="project-art-module" d="M325 66h44a12 12 0 0 1 12 12v27a12 12 0 0 1-12 12h-25l-19 15v-15a12 12 0 0 1-12-12V78a12 12 0 0 1 12-12Z" />
            <path className="project-art-cyan" d="M330 88h35m-35 12h24" />
            {[[172, 55], [218, 96], [262, 94], [172, 143], [220, 143]].map(([x, y]) => <circle className="project-art-point" key={`${x}-${y}`} cx={x} cy={y} r="4" />)}
          </>
        )}
      </svg>
      <figcaption>{captions[id]}</figcaption>
    </figure>
  )
}
