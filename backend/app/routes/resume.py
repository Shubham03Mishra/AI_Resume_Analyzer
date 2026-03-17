from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from app.models.schemas import AnalysisResponse
from app.services.pdf_parser import extract_text_from_pdf
from app.services.ai_analyzer import analyze_resume_with_ai

router = APIRouter()


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    try:
        if not resume.filename.lower().endswith(".pdf"):
            raise HTTPException(status_code=400, detail="Only PDF files are supported.")

        file_bytes = await resume.read()
        resume_text = extract_text_from_pdf(file_bytes)

        if not resume_text:
            raise HTTPException(status_code=400, detail="Failed to extract text from PDF.")

        if not job_description.strip():
            raise HTTPException(status_code=400, detail="Job description is required.")

        result = analyze_resume_with_ai(resume_text, job_description)
        return result

    except HTTPException:
        raise
    except Exception as e:
        print("ERROR in /analyze:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))