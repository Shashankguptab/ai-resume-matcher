from google import genai
from django.conf import settings
from pydantic import BaseModel, Field
from google.genai import types


class ResumeAnalysis(BaseModel):
    strengths: list[str] = Field(
        description="Important strengths from the resume that match the job"
    )
    missing_skills: list[str] = Field(
        description="Important job skills missing from the resume"
    )
    suggestions: list[str] = Field(
        description="Practical suggestions to improve the resume"
    )
    ats_keywords: list[str] = Field(
        description="Important ATS keywords from the job description"
    )
    candidate_summary: str = Field(
        description="Short summary of candidate suitability"
    )


client = genai.Client(
    api_key=settings.GEMINI_API_KEY,
    http_options=types.HttpOptions(
        timeout=15000,
        retry_options=types.HttpRetryOptions(
            attempts=1
        )
    )
)


def analyze_resume_with_ai(resume_text, job_text):

    prompt = f"""
You are an AI Resume Analyzer.

Compare the candidate's resume with the job description.
Only use information actually present in the resume
and job description.

Identify:
- Candidate strengths relevant to the job
- Important missing skills
- Resume improvement suggestions
- Useful ATS keywords
- A short candidate suitability summary

RESUME:
{resume_text}

JOB DESCRIPTION:
{job_text}
"""

    models = [
        "gemini-3.8-flash",
        "gemini-3.6-flash"
    ]

    for model in models:
        try:
            print(f"Trying Gemini model: {model}")

            interaction = client.interactions.create(
                model=model,
                input=prompt,
                response_format={
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": ResumeAnalysis.model_json_schema(),
                },
            )

            analysis = ResumeAnalysis.model_validate_json(
                interaction.output_text
            )

            print(f"AI analysis successful using {model}")

            return analysis.model_dump()

        except Exception as error:
            print(f"{model} failed: {error}")

    raise Exception("All Gemini models failed")