
import type { MatchedSkill, MissingSkill } from '../../types/matching'

interface SkillsAlignmentMatrixProps {
  matchedSkills: MatchedSkill[]
  missingSkills: MissingSkill[]
}

// Format technical acronyms and product names correctly.
function formatSkillName(name: string): string {
  const specialNames: Record<string, string> = {
    sql: 'SQL',
    numpy: 'NumPy',
    pandas: 'Pandas',
    fastapi: 'FastAPI',
    api: 'API',
    nlp: 'NLP',
    aws: 'AWS',
    html: 'HTML',
    css: 'CSS',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    react: 'React',
    git: 'Git',
    dbms: 'DBMS',
    llm: 'LLM',
    llms: 'LLMs',
    genai: 'GenAI',
    eda: 'EDA',
    opencv: 'OpenCV',
    sklearn: 'Scikit-learn',
    pytorch: 'PyTorch',
    tensorflow: 'TensorFlow',
    keras: 'Keras',
    mae: 'MAE',
    ann: 'ANN',
    etl: 'ETL',
    ui: 'UI',
    ux: 'UX',
    r2: 'R²',
  }

  return name
    .split(' ')
    .map((word) => {
      const key = word.toLowerCase()
      return specialNames[key] ?? word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
}

function MatchedSkillList({ skills }: { skills: MatchedSkill[] }) {
  if (skills.length === 0) {
    return (
      <p className="py-3 text-sm text-[#898477]">
        No matched skills identified.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {skills.map((skill) => (
        <li key={skill.name} className="flex gap-3">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E7EEE3] text-xs font-bold text-[#55704C]">
            ✓
          </span>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#252720]">
              {formatSkillName(skill.name)}
            </p>

            {skill.evidence && (
              <p className="mt-1 text-sm leading-6 text-[#77766F]">
                {skill.evidence}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

function MissingSkillList({ skills }: { skills: MissingSkill[] }) {
  if (skills.length === 0) {
    return (
      <p className="py-3 text-sm text-[#898477]">
        No missing skills identified.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {skills.map((skill) => (
        <li key={skill.name} className="flex gap-3">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5E9E2] text-xs font-bold text-[#A45D3F]">
            !
          </span>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#252720]">
              {formatSkillName(skill.name)}
            </p>

            {skill.recommendation && (
              <p className="mt-1 text-sm leading-6 text-[#77766F]">
                {skill.recommendation}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function SkillsAlignmentMatrix({
  matchedSkills,
  missingSkills,
}: SkillsAlignmentMatrixProps) {
  const matchedRequired = matchedSkills.filter(
    (skill) => skill.priority !== 'preferred',
  )

  const matchedPreferred = matchedSkills.filter(
    (skill) => skill.priority === 'preferred',
  )

  const missingRequired = missingSkills.filter(
    (skill) => skill.importance === 'critical',
  )

  const missingPreferred = missingSkills.filter(
    (skill) => skill.importance !== 'critical',
  )

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

      {/* Required skills */}
      <section className="overflow-hidden rounded-xl border border-[#E1DFD7] bg-[#FFFDFC]">
        <div className="border-b border-[#EAE7DF] px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-[#252720]">
                Required skills
              </h3>
              <p className="mt-1 text-sm text-[#898477]">
                Essential job requirements
              </p>
            </div>

            <span className="rounded-lg bg-[#EDEAE2] px-3 py-1.5 text-xs font-semibold text-[#625F56]">
              {matchedRequired.length} / {matchedRequired.length + missingRequired.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#EAE7DF] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="min-w-0 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#78916C]" />
              <h4 className="text-sm font-semibold text-[#55704C]">
                Matched ({matchedRequired.length})
              </h4>
            </div>

            <MatchedSkillList skills={matchedRequired} />
          </div>

          <div className="min-w-0 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C17B5B]" />
              <h4 className="text-sm font-semibold text-[#A45D3F]">
                Missing ({missingRequired.length})
              </h4>
            </div>

            <MissingSkillList skills={missingRequired} />
          </div>
        </div>
      </section>

      {/* Preferred skills */}
      <section className="overflow-hidden rounded-xl border border-[#E1DFD7] bg-[#FFFDFC]">
        <div className="border-b border-[#EAE7DF] px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-[#252720]">
                Preferred skills
              </h3>
              <p className="mt-1 text-sm text-[#898477]">
                Additional qualifications
              </p>
            </div>

            <span className="rounded-lg bg-[#EDEAE2] px-3 py-1.5 text-xs font-semibold text-[#625F56]">
              {matchedPreferred.length} / {matchedPreferred.length + missingPreferred.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#EAE7DF] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="min-w-0 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#78916C]" />
              <h4 className="text-sm font-semibold text-[#55704C]">
                Matched ({matchedPreferred.length})
              </h4>
            </div>

            <MatchedSkillList skills={matchedPreferred} />
          </div>

          <div className="min-w-0 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C17B5B]" />
              <h4 className="text-sm font-semibold text-[#A45D3F]">
                Missing ({missingPreferred.length})
              </h4>
            </div>

            <MissingSkillList skills={missingPreferred} />
          </div>
        </div>
      </section>
    </div>
  )
}
