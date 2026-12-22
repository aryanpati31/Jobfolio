\# Jobfolio



\*\*Understand how well your resume aligns with a job description.\*\*



Jobfolio is a resume–job description matching application that helps candidates evaluate their suitability for a target role, identify relevant skills, uncover skill gaps, and discover areas for improvement.



It combines semantic text similarity, TF-IDF, and a curated skill-matching system to generate an explainable analysis report.



\## Features



\- \*\*Resume parsing:\*\* Upload PDF or DOCX resumes.

\- \*\*Match score:\*\* Get an indicative compatibility score for a target role.

\- \*\*Skill alignment:\*\* Identify matched required and preferred skills.

\- \*\*Skill gap analysis:\*\* Discover skills that are not identified in your resume.

\- \*\*Text similarity:\*\* Compare resume content with the job description.

\- \*\*Actionable insights:\*\* Receive suggestions for improving your profile.

\- \*\*Interactive interface:\*\* View results through a responsive React application.



\## Technology Stack



| Layer | Technologies |

|---|---|

| Frontend | React, TypeScript, Vite |

| Styling | Tailwind CSS |

| Charts | Recharts |

| Backend | Python, FastAPI |

| NLP and matching | FastEmbed, TF-IDF, Cosine Similarity |

| Machine Learning | NumPy, Scikit-learn |

| Resume parsing | PyMuPDF, python-docx |



\## Project Architecture



```text

Jobfolio/

├── backend/

│   ├── app/

│   │   ├── main.py

│   │   └── services/

│   │       ├── matcher.py

│   │       └── resume\_parser.py

│   └── requirements.txt

│

├── frontend/

│   ├── public/

│   ├── src/

│   ├── package.json

│   └── package-lock.json

│

├── .gitignore

└── README.md

```



\## How the Matching Works



1\. The user uploads a resume in PDF or DOCX format.

2\. The backend extracts readable text from the resume.

3\. The user provides a job description.

4\. The matching engine identifies skills in both documents using a curated skill dictionary.

5\. TF-IDF and semantic similarity are used to compare the resume and job description.

6\. The system calculates skill coverage and an indicative compatibility score.

7\. The frontend displays matched skills, missing skills, and improvement insights.



\## Local Setup



\### Prerequisites



\- Python 3.12

\- Node.js and npm

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/YOUR\_USERNAME/Jobfolio.git

cd Jobfolio

```



\### 2. Set up the backend



```bash

cd backend



python -m venv venv

```



Activate the virtual environment:



\*\*Windows PowerShell\*\*



```powershell

.\\venv\\Scripts\\Activate.ps1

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



\### 3. Set up the frontend



Open another terminal:



```bash

cd frontend

npm install

```



Create your local environment file if needed:



```powershell

Copy-Item .env.example .env

```



Start the frontend:



```bash

npm run dev

```



Frontend runs at:



`http://localhost:5173`



\## API Endpoint



| Method | Endpoint | Description |

|---|---|---|

| GET | `/` | API welcome message |

| GET | `/health` | Backend health check |

| POST | `/api/v1/analyze` | Analyse resume against job description |



\## Important Note



The compatibility score is an indicative measure based on identified skills and text similarity. It is not a hiring prediction and does not guarantee interview selection.



The system may not identify every skill, synonym, or equivalent experience. Results should be interpreted as guidance rather than a definitive assessment.



\## Screenshots



Screenshots of the application and analysis results will be added here.



\## Future Improvements



\- Expand the skill dictionary and synonym recognition.

\- Improve skill extraction and matching accuracy.

\- Add more detailed explanations for matching decisions.

\- Deploy the frontend and backend for public access.



\## Author



\*\*Aryan Pati\*\*



GitHub: \[@aryanpati31](https://github.com/aryanpati31)

