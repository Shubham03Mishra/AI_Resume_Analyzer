from dotenv import load_dotenv
import os
import json
from openai import OpenAI
from app.utils.prompts import build_resume_analysis_prompt

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise ValueError("OPENAI_API_KEY is missing. Check backend/.env")

client = OpenAI(api_key=api_key)


def analyze_resume_with_ai(resume_text: str, job_description: str) -> dict:
    prompt = build_resume_analysis_prompt(resume_text, job_description)

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "system",
                "content": "You are a precise AI resume analyzer that always returns valid JSON."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        response_format={"type": "json_object"}
    )

    content = response.choices[0].message.content
    print("OpenAI raw response:", content)

    return json.loads(content)