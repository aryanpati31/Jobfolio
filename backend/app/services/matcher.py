
import re
import numpy as np

from fastembed import TextEmbedding
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


# Load embedding model once and reuse it.
embedding_model = TextEmbedding(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)


# Canonical skills mapped to common resume and JD terms.
SKILLS = {
    "python": ["python", "python programming"],

    "sql": ["sql", "mysql", "postgresql", "postgres", "sqlite"],

    "machine learning": [
        "machine learning", "scikit-learn", "sklearn",
        "ml algorithms", "predictive modeling",
        "predictive modelling",
    ],

    "deep learning": [
        "deep learning", "pytorch", "tensorflow",
        "keras", "deep neural learning",
    ],

    "data analysis": [
        "data analysis", "data analytics",
        "exploratory data analysis", "eda",
        "data interpretation", "analysing data",
        "analyzing data",
    ],

    "data visualization": [
        "data visualization", "data visualisation",
        "data visualization tools", "power bi",
        "tableau", "matplotlib", "seaborn", "dashboards",
    ],

    "excel": ["excel", "microsoft excel", "spreadsheets"],

    "statistics": [
        "statistics", "statistical analysis",
        "statistical techniques", "probability",
        "hypothesis testing",
    ],

    "nlp": [
        "nlp", "natural language processing",
        "language processing", "text processing",
        "text analytics",
    ],

    "computer vision": [
        "computer vision", "opencv", "image processing",
        "visual recognition",
    ],

    "fastapi": ["fastapi"],
    "django": ["django"],
    "flask": ["flask"],

    "react": ["react", "react.js"],
    "javascript": ["javascript", "js programming"],
    "typescript": ["typescript"],
    "html": ["html"],
    "css": ["css"],

    "git": ["git", "github", "version control"],

    "docker": [
        "docker", "containerization", "containerisation",
    ],

    "aws": ["aws", "amazon web services"],

    "communication": [
        "communication", "presentation skills",
        "communicate findings", "communication skills",
    ],

    "problem solving": [
        "problem solving", "problem-solving",
        "analytical thinking", "analytical skills",
    ],

    "feature engineering": [
        "feature engineering", "feature selection",
        "feature extraction", "creating features",
    ],

    "data preprocessing": [
        "data preprocessing", "data pre-processing",
        "data cleaning", "data cleansing", "data wrangling",
        "data preparation", "preprocess datasets",
        "preprocessing datasets", "clean datasets",
        "cleaning datasets", "transforming datasets",
        "data transformation", "standardization",
        "standardisation", "one hot encoding",
        "log transformation", "feature scaling",
        "data normalization", "data normalisation",
        "categorical encoding",
        "encoding categorical variables",
    ],

    "neural networks": [
        "neural networks", "neural network",
        "artificial neural networks", "ann",
        "neural network models",
    ],

    "generative ai": [
        "generative ai", "generative artificial intelligence",
        "genai", "large language models", "llm", "llms",
    ],

    "rest api": [
        "rest api", "restful api", "rest apis",
        "api development",
    ],

    "database": [
        "database", "databases", "database management",
        "database management systems", "dbms",
    ],

    "pandas": ["pandas"],
    "numpy": ["numpy"],

    "data engineering": [
        "data engineering", "data pipelines",
        "etl", "extract transform load",
    ],

    "big data": [
        "big data", "hadoop", "spark", "pyspark",
    ],

    "cloud computing": [
        "cloud computing", "cloud platforms",
        "cloud infrastructure",
    ],

    "model evaluation": [
        "model evaluation", "model validation",
        "model performance", "model assessment",
        "evaluation metrics", "performance evaluation",
        "performance metrics", "mean absolute error",
        "mae", "r2", "r2 score", "r squared",
        "r-squared", "precision", "recall",
        "f1 score", "confusion matrix", "roc auc",
    ],

    "project management": [
        "project management", "project planning",
        "project coordination",
    ],
        # Design and creative skills
    "graphic design": ["graphic design", "graphic designing"],
    "photoshop": ["photoshop", "adobe photoshop"],
    "illustrator": ["illustrator", "adobe illustrator"],
    "figma": ["figma"],
    "typography": ["typography"],
    "logo design": ["logo design", "logo creation"],
    "brand identity": ["brand identity", "branding"],
    "color theory": ["color theory"],
    "ui design": ["ui design", "user interface design"],
    "ux design": ["ux design", "user experience design"],
    "motion graphics": ["motion graphics"],
    "video editing": ["video editing", "video production"],
}


def clean_text(text: str) -> str:
    """Normalize text before skill extraction and similarity."""

    text = text.lower()
    text = text.replace("²", "2")
    text = re.sub(r"[^a-z0-9+#.\s]", " ", text)
    text = re.sub(r"\s+", " ", text)

    return text.strip()


def extract_skills(text: str) -> set:
    """Extract canonical skills using keyword and synonym matching."""

    cleaned_text = clean_text(text)
    found_skills = set()

    for skill, keywords in SKILLS.items():

        for keyword in keywords:

            cleaned_keyword = clean_text(keyword)

            pattern = (
                r"(?<!\w)"
                + re.escape(cleaned_keyword)
                + r"(?!\w)"
            )

            if re.search(pattern, cleaned_text):
                found_skills.add(skill)
                break

    return found_skills



def calculate_similarity(
    resume_text: str,
    job_description: str,
) -> float:
    """
    Calculate resume-JD similarity using TF-IDF
    and semantic embeddings.
    """

    resume_clean = clean_text(resume_text)
    jd_clean = clean_text(job_description)

    if not resume_clean or not jd_clean:
        return 0.0

    # 1. TF-IDF similarity
    try:
        vectorizer = TfidfVectorizer(
            stop_words="english",
            ngram_range=(1, 2),
            sublinear_tf=True,
            max_features=10000,
        )

        tfidf_matrix = vectorizer.fit_transform(
            [resume_clean, jd_clean]
        )

        tfidf_score = float(
            cosine_similarity(
                tfidf_matrix[0:1],
                tfidf_matrix[1:2],
            )[0][0]
        )

    except ValueError:
        tfidf_score = 0.0

    # 2. Semantic similarity
    try:
        embeddings = np.array(
            list(
                embedding_model.embed(
                    [resume_clean, jd_clean]
                )
            )
        )

        semantic_score = float(
            cosine_similarity(
                embeddings[0:1],
                embeddings[1:2],
            )[0][0]
        )

        semantic_score = max(
            0.0,
            min(1.0, semantic_score)
        )

    except Exception as error:
        print(f"Semantic similarity error: {error}")
        semantic_score = 0.0

    # 3. Combined similarity
    combined_score = (
        0.35 * tfidf_score
        + 0.65 * semantic_score
    )

    return round(
        max(0.0, min(1.0, combined_score)) * 100,
        2
    )




def extract_preferred_section(text):
    preferred_headings = [
        "preferred qualifications",
        "preferred skills",
        "preferred experience",
        "good to have",
        "nice to have",
        "bonus skills",
        "additional skills",
        "optional qualifications",
    ]

    stopping_headings = [
        "required skills",
        "required qualifications",
        "minimum qualifications",
        "responsibilities",
        "eligibility",
        "qualifications",
        "education",
        "experience",
        "about the role",
        "about us",
        "what we offer",
        "benefits",
        "job description",
    ]

    preferred_parts = []
    inside_preferred_section = False

    for line in text.splitlines():
        cleaned_line = re.sub(r"^\s*#+\s*", "", line).strip()
        cleaned_line = cleaned_line.strip("*# ").strip()

        if not cleaned_line:
            continue

        heading_text = re.sub(r":\s*$", "", cleaned_line).strip().lower()

        # Check whether this line is a section heading.
        is_preferred = heading_text in preferred_headings
        is_stopping = heading_text in stopping_headings

        if is_preferred:
            inside_preferred_section = True

            # Capture content after an inline heading, if present.
            remainder = re.sub(
                r"^\s*#+\s*", "", line
            ).strip()

            remainder = re.sub(
                r"(?i)^\s*preferred\s+(?:skills|qualifications|experience)\s*:?\s*",
                "",
                remainder,
            )

            if remainder:
                preferred_parts.append(remainder)

            continue

        if is_stopping:
            inside_preferred_section = False
            continue

        if inside_preferred_section:
            preferred_parts.append(cleaned_line)

    return " ".join(preferred_parts)



def analyze_match(
    resume_text: str,
    job_description: str,
) -> dict:
    """Compare resume skills with required and preferred JD skills."""

    resume_skills = extract_skills(resume_text)

    all_job_skills = extract_skills(job_description)

    preferred_text = extract_preferred_section(
        job_description
    )

    preferred_skills = extract_skills(preferred_text)

    required_skills = all_job_skills - preferred_skills

    matched_required = resume_skills & required_skills
    missing_required = required_skills - resume_skills

    matched_preferred = resume_skills & preferred_skills
    missing_preferred = preferred_skills - resume_skills

    # Required skills receive 75% weight.
    if required_skills and preferred_skills:

        required_coverage = (
            len(matched_required) / len(required_skills)
        ) * 100

        preferred_coverage = (
            len(matched_preferred) / len(preferred_skills)
        ) * 100

        skill_coverage = (
            required_coverage * 0.75
            + preferred_coverage * 0.25
        )

    elif required_skills:

        required_coverage = (
            len(matched_required) / len(required_skills)
        ) * 100

        preferred_coverage = 0
        skill_coverage = required_coverage

    elif preferred_skills:

        required_coverage = 0

        preferred_coverage = (
            len(matched_preferred) / len(preferred_skills)
        ) * 100

        skill_coverage = preferred_coverage

    else:

        required_coverage = 0
        preferred_coverage = 0
        skill_coverage = 0

    # Calculate combined text and semantic similarity.
    similarity_score = calculate_similarity(
        resume_text,
        job_description,
    )

    # Final score.
    if all_job_skills:

        final_score = (
            skill_coverage * 0.80
            + similarity_score * 0.20
        )

    else:

        final_score = similarity_score

    matched_skills = sorted(
        matched_required | matched_preferred
    )

    missing_skills = sorted(
        missing_required | missing_preferred
    )

    return {
        "match_score": round(final_score, 2),

        "similarity_score": similarity_score,

        "skill_coverage": round(skill_coverage, 2),

        "required_coverage": round(required_coverage, 2),

        "preferred_coverage": round(preferred_coverage, 2),

        "matched_skills": matched_skills,

        "missing_skills": missing_skills,

        "matched_required_skills": sorted(matched_required),

        "missing_required_skills": sorted(missing_required),

        "matched_preferred_skills": sorted(matched_preferred),

        "missing_preferred_skills": sorted(missing_preferred),

        "total_resume_skills": len(resume_skills),

        "total_required_skills": len(required_skills),

        "total_preferred_skills": len(preferred_skills),
    }
