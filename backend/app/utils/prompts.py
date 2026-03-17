def build_resume_analysis_prompt(resume_text: str, job_description: str) -> str:
    return f"""
You are an expert ATS reviewer, recruiter, and resume coach.

Analyze the follwoing resume against the provided job description.

Resume:
{resume_text}

Job Description:
{job_description}

Return ONLY valid JSON with this exact strcuture:
{{
"resume_summary": "string",
skills_found: ["string"],
match_score: 0,
missing_keywords: ["string"],
strengths: ["string"],
weaknesses: ["string"],
suggestions: ["string"],
improved_bullets: ["string"]
}}

Rules:
- match_score must be an integer from 0 to 100
- Keep all lists concise and useful
- improved_bullets shuld contain 3 to 5 rewritten resume bullets
- Do not include markdown
- Do not include explanation outside JSON
"""