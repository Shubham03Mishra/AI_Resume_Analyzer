"use client";

import { useMemo, useState } from "react";

type AnalysisResult = {
  resume_summary: string;
  skills_found: string[];
  match_score: number;
  missing_keywords: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  improved_bullets: string[];
};

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const fileLabel = useMemo(() => {
    if (!file) return "No file selected";
    return file.name;
  }, [file]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !jobDescription.trim()) {
      alert("Please upload a resume and paste a job description.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDescription);

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/resume/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze resume");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-sm font-medium text-slate-600 shadow-sm">
            AI-Powered Resume Review
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            AI Resume Analyzer
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Upload your resume, paste a job description, and get instant
            feedback on match score, missing keywords, strengths, weaknesses,
            and stronger bullet suggestions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">
                Analyze your resume
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Add a PDF resume and the target job description to get tailored
                feedback.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800">
                  Resume Upload
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-slate-400 hover:bg-slate-100">
                  <span className="text-sm font-medium text-slate-700">
                    Click to upload PDF
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Only PDF files are supported
                  </span>
                  <span className="mt-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
                    {fileLabel}
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-800">
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={12}
                  className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  placeholder="Paste the job description here..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Analyzing Resume..." : "Analyze Resume"}
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-semibold text-slate-900">
              What you’ll get
            </h2>
            <div className="mt-6 grid gap-4">
              <FeatureCard
                title="Match Score"
                description="See how closely your resume aligns with the role."
              />
              <FeatureCard
                title="Missing Keywords"
                description="Find important skills and terms missing from your resume."
              />
              <FeatureCard
                title="Strengths & Weaknesses"
                description="Understand what stands out and what needs improvement."
              />
              <FeatureCard
                title="Bullet Improvements"
                description="Get stronger, more achievement-oriented resume bullets."
              />
            </div>

            {!result && !loading && (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">
                  Your analysis results will appear here after submission.
                </p>
              </div>
            )}

            {loading && (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-700">
                  Processing your resume...
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  This may take a few moments.
                </p>
              </div>
            )}
          </div>
        </div>

        {result && (
          <div className="mt-10 space-y-8">
            <div className="grid gap-6 md:grid-cols-[280px_1fr]">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">Match Score</p>
                <div className="mt-4 flex items-end gap-2">
                  <span className="text-5xl font-bold tracking-tight text-slate-900">
                    {result.match_score}
                  </span>
                  <span className="pb-1 text-lg font-medium text-slate-500">%</span>
                </div>

                <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-slate-900 transition-all"
                    style={{ width: `${Math.max(0, Math.min(100, result.match_score))}%` }}
                  />
                </div>

                <p className="mt-3 text-sm text-slate-600">
                  A higher score indicates stronger alignment with the role.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">
                  Resume Summary
                </h2>
                <p className="mt-3 leading-7 text-slate-700">
                  {result.resume_summary}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Section title="Skills Found" items={result.skills_found} />
              <Section title="Missing Keywords" items={result.missing_keywords} />
              <Section title="Strengths" items={result.strengths} />
              <Section title="Weaknesses" items={result.weaknesses} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Section title="Suggestions" items={result.suggestions} />
              <Section title="Improved Bullets" items={result.improved_bullets} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>

      {items.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li
              key={`${title}-${index}`}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-500">No items available.</p>
      )}
    </div>
  );
}