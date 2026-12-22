# AI Resume & Job Matcher

A web application that compares a candidate's resume with a job description and provides a match score and AI-powered feedback using Google Gemini.

## Live Demo
https://ai-resume-matcher-frontend-d0cj.onrender.com

## Features

- User login with JWT authentication
- Upload PDF resumes
- Extract text from resumes
- Add job descriptions
- Identify matched and missing skills
- Calculate resume match percentage
- AI-generated strengths and suggestions
- ATS keyword recommendations
- Candidate suitability summary
- View previous match results

## Tech Stack

- **Backend:** Python, Django, Django REST Framework
- **Frontend:** React.js, JavaScript, CSS
- **Database:** SQLite
- **AI:** Google Gemini API
- **Authentication:** JWT (SimpleJWT)
- **PDF Processing:** PyPDF
- **Tools:** Git, GitHub, Postman, VS Code

## Project Structure

```text
ai_resume_matcher/
│
├── config/
├── resumes/
├── jobs/
├── matcher/
├── templates/
├── frontend/
├── manage.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation

### Backend Setup

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ai_resume_matcher

python -m venv myenv
myenv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Run migrations and start Django:

```bash
python manage.py migrate
python manage.py runserver
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173/`

Backend: `http://127.0.0.1:8000/`

## How It Works

1. User logs into the application.
2. Uploads a PDF resume.
3. Adds a job description.
4. The backend extracts and compares skills.
5. The application calculates a match percentage.
6. Gemini generates resume feedback and suggestions.
7. Results are saved and displayed in My Matches.

**Shashank Gupta B**

GitHub: https://github.com/Shashankguptab
