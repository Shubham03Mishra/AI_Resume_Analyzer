from pydantic import BaseModel
from typing import List

class AnalysisResponse(BaseModel):
    resume_summary: str
    skills_found: List[str]
    match_score: int
    missing_keywords: List[str]
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]
    improved_bullets: List[str]