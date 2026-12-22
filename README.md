# Jobfolio

\<p align="center">   \<strong>Understand your resume. Decode the job description. Find your gaps.\</strong> \</p>

\<p align="center">   An intelligent resume-to-job matching platform that helps candidates evaluate their skills, understand compatibility, and identify areas for improvement. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Machine%20Learning-NLP-orange?style=for-the-badge](https://img.shields.io/badge/Machine%20Learning-NLP-orange?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Status-Active-success?style=for-the-badge](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)" /> \</p>

---

## Overview

Jobfolio is an AI-powered resume analysis application designed to help job seekers understand how closely their resumes align with specific job descriptions.

Instead of relying on simple keyword matching, Jobfolio combines semantic similarity and skill-based analysis to provide a more informative assessment of candidate-role compatibility.

**The goal:** Make resume evaluation more transparent, actionable, and understandable.

## Key Features

| Feature               | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| Resume Parsing        | Upload resumes in PDF or DOCX format.                        |
| Semantic Matching     | Compare resume and job description using text embeddings.    |
| Skill Analysis        | Identify matched and missing skills.                         |
| Compatibility Score   | Generate an indicative resume-job match score.               |
| Skill Gap Analysis    | Highlight areas where candidates can improve.                |
| Candidate Insights    | Provide actionable suggestions based on identified gaps.     |
| Interactive Dashboard | View matching results through a clean, responsive interface. |

## How It Works

1. **Upload your resume** — Provide your resume in PDF or DOCX format.
2. **Add a job description** — Paste the job description for the role you're targeting.
3. **Analyse the match** — Jobfolio processes the resume and job description.
4. **Explore the results** — Review the compatibility score, matched skills, missing skills, and improvement suggestions.

## Matching Methodology

Jobfolio uses a hybrid matching approach combining two techniques:

- **TF-IDF and cosine similarity:** Evaluates textual similarity between the resume and job description.
- **Semantic similarity:** Uses sentence embeddings to capture contextual relationships between text.

The matching system combines these signals:

| Component           | Weight |
| ------------------- | -----: |
| Semantic Similarity |    65% |
| TF-IDF Similarity   |    35% |

Skill coverage is also analysed to identify relevant and missing skills.

> **Important:** The match score is an indicative analysis, not a hiring prediction or guarantee of selection. Actual recruitment decisions involve many factors beyond resume similarity.

## Technology Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Recharts

### Backend

- Python
- FastAPI
- Uvicorn
- PyMuPDF
- python-docx

### Machine Learning

- FastEmbed
- Sentence Transformers — `all-MiniLM-L6-v2`
- Scikit-learn
- NumPy
- TF-IDF
- Cosine Similarity

## Project Structure

```text
Jobfolio/
│
├── backend/
│   ├── app/
│   │   ├── services/
│   │   │   ├── matcher.py
│   │   │   └── resume_parser.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aryanpati31/Jobfolio.git
cd Jobfolio
```

### 2. Set up the backend

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

**Windows PowerShell**

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` and configure:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint          | Description                              |
| ------ | ----------------- | ---------------------------------------- |
| GET    | `/`               | API information                          |
| GET    | `/health`         | Backend health check                     |
| POST   | `/api/v1/analyze` | Analyse resume against a job description |

Interactive API documentation is available at `/docs`.

## Future Improvements

- More comprehensive skill extraction and synonym handling.
- Support for additional resume formats.
- Role-specific recommendations.
- Improved matching evaluation using real-world feedback.
- Deployment with publicly accessible frontend and backend.

## Author

**Aryan Pati**

B.Tech — National Institute of Technology, Rourkela

[GitHub](https://github.com/aryanpati31)

---

\<p align="center">
&#x20; \<strong>Jobfolio\</strong>\<br/>
&#x20; Make every application more informed.
\</p>
