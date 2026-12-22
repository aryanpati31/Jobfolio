
from datetime import datetime, timezone
from uuid import uuid4

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from app.services.resume_parser import extract_resume_text
from app.services.matcher import analyze_match


app = FastAPI(
    title="TalentMatch AI",
    description="Explainable Resume and Job Matching API",
    version="1.1.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
        "https://jobfolio-jade.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


MAX_FILE_SIZE = 10 * 1024 * 1024


@app.get("/")
def home():
    return {
        "message": "Welcome to TalentMatch AI API",
        "status": "running",
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


def get_skill_category(skill: str) -> str:
    categories = {
        "Programming": [
            "python", "javascript", "typescript", "html", "css"
        ],
        "Data": [
            "sql", "data analysis", "data visualization",
            "excel", "statistics", "pandas", "numpy",
            "database", "data preprocessing", "feature engineering"
        ],
        "Machine Learning": [
            "machine learning", "deep learning", "nlp",
            "computer vision", "neural networks", "generative ai"
        ],
        "Frameworks": [
            "fastapi", "django", "flask", "react", "rest api"
        ],
        "Tools": ["git", "docker", "aws"],
        "Professional Skills": [
            "communication", "problem solving"
        ],
    }

    for category, skills in categories.items():
        if skill in skills:
            return category

    return "General"


def get_recommendation(skill: str) -> str:
    recommendations = {
        "python": "Practise Python programming and build practical projects.",
        "sql": "Practise SQL queries, joins, aggregations and database operations.",
        "machine learning": "Build an end-to-end machine learning project.",
        "deep learning": "Explore neural networks and practical deep learning projects.",
        "data analysis": "Practise analysing datasets and communicating insights.",
        "data visualization": "Build dashboards using Power BI or Tableau.",
        "excel": "Practise spreadsheet analysis and pivot tables.",
        "statistics": "Strengthen statistical concepts and practical applications.",
        "nlp": "Build a natural language processing project.",
        "computer vision": "Explore image processing and computer vision projects.",
        "fastapi": "Build and deploy a REST API using FastAPI.",
        "django": "Build a small web application using Django.",
        "flask": "Create a REST API using Flask.",
        "react": "Build an interactive application using React.",
        "javascript": "Practise modern JavaScript.",
        "typescript": "Practise TypeScript and application development.",
        "git": "Practise version control using Git and GitHub.",
        "docker": "Learn containerisation by packaging an application.",
        "aws": "Explore AWS fundamentals and deploy a small application.",
        "communication": "Practise explaining technical work clearly.",
        "problem solving": "Work on practical analytical exercises.",
        "feature engineering": "Practise creating and selecting useful ML features.",
        "data preprocessing": "Practise cleaning, transforming and preparing datasets.",
        "neural networks": "Build a basic neural network using PyTorch or TensorFlow.",
        "generative ai": "Build a small application using generative AI.",
        "rest api": "Build an API to serve machine learning predictions.",
        "database": "Practise database design and SQL operations.",
        "pandas": "Practise data manipulation using Pandas.",
        "numpy": "Practise numerical computing using NumPy.",
    }

    return recommendations.get(
        skill,
        f"Explore practical applications of {skill}."
    )


@app.post("/api/v1/analyze")
async def analyze_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    role_title: str = Form(default=""),
):
    filename = resume.filename or ""

    if not filename.lower().endswith((".pdf", ".docx")):
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX resumes are supported.",
        )

    file_bytes = await resume.read()

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded resume is empty.",
        )

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Resume file exceeds the 10 MB limit.",
        )

    if not job_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Please provide a job description.",
        )

    if len(job_description.strip()) < 30:
        raise HTTPException(
            status_code=400,
            detail="Job description must contain at least 30 characters.",
        )

    try:
        resume_text = extract_resume_text(file_bytes, filename)

    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error))

    except Exception:
        raise HTTPException(
            status_code=422,
            detail="Could not read the resume. Please check the file format.",
        )

    if len(resume_text.strip()) < 50:
        raise HTTPException(
            status_code=422,
            detail="Not enough readable text found in the resume.",
        )

    try:
        result = analyze_match(
            resume_text,
            job_description.strip(),
        )

    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error))

    # Retrieve separate skill groups
    matched_required = result["matched_required_skills"]
    missing_required = result["missing_required_skills"]

    matched_preferred = result["matched_preferred_skills"]
    missing_preferred = result["missing_preferred_skills"]

    score = result["match_score"]
    similarity = result["similarity_score"]

    required_coverage = result["required_coverage"]
    preferred_coverage = result["preferred_coverage"]
    overall_coverage = result["skill_coverage"]

    required_total = result["total_required_skills"]
    preferred_total = result["total_preferred_skills"]

    # Build matched skills with correct priority
    matched_skills = []

    for skill in matched_required:
        matched_skills.append({
            "name": skill.title(),
            "category": get_skill_category(skill),
            "priority": "core",
        })

    for skill in matched_preferred:
        matched_skills.append({
            "name": skill.title(),
            "category": get_skill_category(skill),
            "priority": "preferred",
        })

    # Build missing skills with correct importance
    missing_skills = []

    for skill in missing_required:
        missing_skills.append({
            "name": skill.title(),
            "category": get_skill_category(skill),
            "importance": "critical",
            "recommendation": get_recommendation(skill),
        })

    for skill in missing_preferred:
        missing_skills.append({
            "name": skill.title(),
            "category": get_skill_category(skill),
            "importance": "nice_to_have",
            "recommendation": get_recommendation(skill),
        })

    # Skill comparison dimensions
    skill_gap_dimensions = []

    if required_total:
        skill_gap_dimensions.append({
            "dimension": "Required skill coverage",
            "candidate_score": round(required_coverage),
            "role_requirement": 100,
            "gap": round(100 - required_coverage),
        })

    if preferred_total:
        skill_gap_dimensions.append({
            "dimension": "Preferred skill coverage",
            "candidate_score": round(preferred_coverage),
            "role_requirement": 100,
            "gap": round(100 - preferred_coverage),
        })

    # Generate accurate insights
    insights = []

    matched_total = len(matched_required) + len(matched_preferred)
    identified_total = required_total + preferred_total

    if matched_total:
        insights.append({
            "id": "insight-strength",
            "category": "strength",
            "title": "Relevant skills identified",
            "detail": (
                f"Your resume contains {len(matched_required)} of "
                f"{required_total} required skills and "
                f"{len(matched_preferred)} of {preferred_total} "
                "preferred skills identified in the job description."
            ),
            "evidence": ", ".join(
                matched_required + matched_preferred
            ),
        })

    if missing_required:
        insights.append({
            "id": "insight-required-gap",
            "category": "risk",
            "title": "Required skills to strengthen",
            "detail": (
                f"{len(missing_required)} required "
                f"{'skill was' if len(missing_required) == 1 else 'skills were'} "
                "not identified in your resume. Consider gaining these "
                "skills or adding relevant experience if you already "
                "have them."
            ),
            "evidence": ", ".join(missing_required),
        })

    if missing_preferred:
        insights.append({
            "id": "insight-preferred-gap",
            "category": "trajectory",
            "title": "Additional skills to explore",
            "detail": (
                f"{len(missing_preferred)} preferred skills were "
                "not identified. These may help strengthen your profile."
            ),
            "evidence": ", ".join(missing_preferred),
        })

    if not identified_total:
        insights.append({
            "id": "insight-no-skills",
            "category": "interview_focus",
            "title": "Limited skill information",
            "detail": (
                "The job description did not contain skills from "
                "the current skill dictionary. Text similarity is "
                "available, but skill coverage cannot be meaningfully assessed."
            ),
        })

    # Score interpretation
    if score >= 75:
        verdict = "Strong alignment"
    elif score >= 50:
        verdict = "Moderate alignment"
    else:
        verdict = "Areas to improve"

    summary = (
        f"Your resume matches {len(matched_required)} of "
        f"{required_total} identified required skills and "
        f"{len(matched_preferred)} of {preferred_total} "
        f"preferred skills. Weighted skill coverage is "
        f"{overall_coverage:.1f}%, while text similarity is "
        f"{similarity:.1f}%. This is an indicative matching "
        "score, not a hiring prediction."
    )

    return {
        "analysis_id": str(uuid4()),
        "analyzed_at": datetime.now(timezone.utc).isoformat(),
        "role_title": role_title.strip() or "Target Role",
        "resume_file_name": filename,

        "compatibility_score": score,
        "verdict_label": verdict,
        "summary": summary,

        "matched_skills": matched_skills,
        "missing_skills": missing_skills,

        "matched_required_skills": matched_required,
        "missing_required_skills": missing_required,
        "matched_preferred_skills": matched_preferred,
        "missing_preferred_skills": missing_preferred,

        "required_skill_count": required_total,
        "preferred_skill_count": preferred_total,

        "skill_gap_dimensions": skill_gap_dimensions,

        "score_breakdown": {
            "required_coverage": required_coverage,
            "preferred_coverage": preferred_coverage,
            "weighted_skill_coverage": overall_coverage,
            "text_similarity": similarity,
            "skill_weight": 80,
            "text_weight": 20,
        },

        "insights": insights,

        "model_metadata": (
            "TF-IDF + cosine similarity + weighted curated skill dictionary"
        ),
    }
