import type { JobDescriptionPreset, MatchAnalysisResult } from '../types/matching'

export const SAMPLE_ROLE_PRESETS: JobDescriptionPreset[] = [
  {
    id: 'staff-fe-architect',
    roleTitle: 'Staff Frontend Architect — Intelligence Systems',
    department: 'Product Engineering',
    location: 'New York / Hybrid',
    summary: 'Design high-density analytical interfaces, React + TypeScript architecture, and design systems.',
    description: `Role Overview
We are seeking a Staff Frontend Architect to lead the architecture and craft of our enterprise intelligence workbench. You will partner closely with design, ML platform engineers, and product leadership to transform complex structured outputs into calm, legible, high-precision user experiences.

Core Technical Requirements
- 7+ years of production frontend engineering experience with deep mastery of React 18/19, TypeScript, and modern Vite/ESM toolchains.
- Proven ownership of editorial or data-dense design systems using Tailwind CSS, semantic design tokens, and accessible component primitives (WCAG AA).
- Practical experience building interactive data visualizations (Recharts, D3, or SVG canvas rendering) with strong attention to typography and information hierarchy.
- Expertise in asynchronous state modeling, REST/FastAPI integration, multipart document upload pipelines, and resilient error/empty/loading state design.
- Strong automated testing habits across unit, integration, and browser E2E checks.

Preferred Experience
- Prior exposure to recruitment technology, NLP/LLM evaluation interfaces, or document intelligence workflows.
- Experience mentoring senior engineers through architecture reviews and UI craft critiques.`,
  },
  {
    id: 'ml-platform-eng',
    roleTitle: 'Senior ML Systems Engineer — Document Parsing',
    department: 'Applied Intelligence',
    location: 'London / Remote (EU)',
    summary: 'Build FastAPI extraction pipelines, vector ranking services, and structured skill-gap models.',
    description: `Role Overview
Join our Applied Intelligence team to architect low-latency resume parsing, semantic skill taxonomy alignment, and explainable candidate-role scoring services powered by Python and FastAPI.

Core Technical Requirements
- 5+ years building production Python services using FastAPI, Pydantic v2, and asynchronous I/O.
- Hands-on experience with PDF/DOCX extraction pipelines (PyMuPDF, pdfplumber, python-docx) and layout-aware chunking.
- Experience designing hybrid retrieval and ranking systems using embeddings, cross-encoders, or structured LLM extraction with deterministic validation.
- Solid background in PostgreSQL, pgvector, Docker containerization, and observability (OpenTelemetry, structured logging).

Preferred Experience
- Familiarity with fairness auditing, bias mitigation in talent analytics, and human-in-the-loop evaluation harnesses.`,
  },
]

/**
 * Static UI layout fixture strictly for inspecting the Results Dossier visual
 * architecture prior to connecting the FastAPI backend. Never generated from
 * user-uploaded files and always explicitly labeled as illustrative data.
 */
export const SAMPLE_DOSSIER_FIXTURE: MatchAnalysisResult = {
  analysisId: 'UI-FIXTURE-SCHEMA-01',
  analyzedAt: '2026-12-22T09:30:00Z',
  roleTitle: 'Staff Frontend Architect — Intelligence Systems',
  resumeFileName: 'sample-illustrative-fixture.pdf',
  compatibilityScore: 84,
  verdictLabel: 'Illustrative Reference Profile',
  summary:
    'Static UI layout fixture demonstrating how FastAPI analysis results render across compatibility scoring, skill categorization, competency gap charts, and evidence-linked candidate insights.',
  source: 'sample_fixture',
  modelMetadata: 'UI Schema Preview · Static Fixture (Not Live AI Output)',
  matchedSkills: [
    {
      name: 'React & TypeScript Architecture',
      category: 'Core Frontend',
      priority: 'core',
      confidence: 96,
      evidence: 'Illustrative fixture: 8 yrs leading React + TypeScript enterprise platforms.',
    },
    {
      name: 'Tailwind CSS & Design Systems',
      category: 'UI Craft',
      priority: 'core',
      confidence: 92,
      evidence: 'Illustrative fixture: Authored tokenized component library across 4 product surfaces.',
    },
    {
      name: 'Data Visualization (Recharts / D3)',
      category: 'Visual Analytics',
      priority: 'core',
      confidence: 88,
      evidence: 'Illustrative fixture: Built comparative scoring & multi-axis analytics dashboards.',
    },
    {
      name: 'REST / FastAPI Client Integration',
      category: 'API Architecture',
      priority: 'core',
      confidence: 85,
      evidence: 'Illustrative fixture: Designed typed multipart upload & abortable fetch layers.',
    },
    {
      name: 'WCAG AA Accessibility',
      category: 'UI Craft',
      priority: 'preferred',
      confidence: 82,
      evidence: 'Illustrative fixture: Keyboard navigation & semantic landmark audits.',
    },
    {
      name: 'Technical Mentorship',
      category: 'Leadership',
      priority: 'preferred',
      confidence: 89,
      evidence: 'Illustrative fixture: Mentored 6 engineers through RFC and design critique cycles.',
    },
  ],
  missingSkills: [
    {
      name: 'NLP / LLM Evaluation Harnesses',
      category: 'Domain Depth',
      importance: 'recommended',
      recommendation: 'Explore candidate experience designing calibration UIs for non-deterministic model outputs.',
    },
    {
      name: 'Automated E2E Browser Testing (Playwright)',
      category: 'Quality Engineering',
      importance: 'critical',
      recommendation: 'Verify depth of end-to-end regression coverage beyond unit/component tests.',
    },
    {
      name: 'Document Layout Parsing UX',
      category: 'Domain Depth',
      importance: 'nice_to_have',
      recommendation: 'Assess familiarity with PDF bounding-box citation or side-by-side document inspection.',
    },
  ],
  skillGapDimensions: [
    {
      dimension: 'Frontend Architecture',
      candidateScore: 94,
      roleRequirement: 90,
      gap: 0,
    },
    {
      dimension: 'Design Systems & Craft',
      candidateScore: 91,
      roleRequirement: 88,
      gap: 0,
    },
    {
      dimension: 'Data Visualization',
      candidateScore: 86,
      roleRequirement: 85,
      gap: 0,
    },
    {
      dimension: 'API & Async Pipelines',
      candidateScore: 83,
      roleRequirement: 85,
      gap: 2,
    },
    {
      dimension: 'Quality & E2E Testing',
      candidateScore: 62,
      roleRequirement: 84,
      gap: 22,
    },
    {
      dimension: 'AI / Document UX',
      candidateScore: 58,
      roleRequirement: 78,
      gap: 20,
    },
  ],
  insights: [
    {
      id: 'fixture-insight-1',
      category: 'strength',
      title: 'High Architectural & Editorial Design Alignment',
      detail:
        'Illustrative fixture indicates sustained ownership of React/TypeScript systems paired with strong tokenized UI discipline.',
      evidence: 'Design system stewardship + 94/100 Frontend Architecture score.',
    },
    {
      id: 'fixture-insight-2',
      category: 'risk',
      title: 'End-to-End Verification Depth Unconfirmed',
      detail:
        'Illustrative fixture shows unit testing proficiency but omits browser-level E2E automation pipelines required for critical upload flows.',
      evidence: '22-point competency delta in Quality & E2E Testing.',
    },
    {
      id: 'fixture-insight-3',
      category: 'interview_focus',
      title: 'Probe AI Uncertainty & Error Recovery Patterns',
      detail:
        'Ask how the candidate models partial failures, latency budgets, and explainability when integrating probabilistic backend services.',
    },
    {
      id: 'fixture-insight-4',
      category: 'trajectory',
      title: 'Clear Staff-Level Mentorship Progression',
      detail:
        'Career arc reflects increasing cross-functional scope across product architecture, RFC governance, and design engineering.',
    },
  ],
}
