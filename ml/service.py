from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class JobInput(BaseModel):
    id: str
    title: str
    company: str
    description: str
    required_skills: List[str]


class RecommendRequest(BaseModel):
    resume_text: str
    jobs: List[JobInput]


app = FastAPI(title="Job Recommendation ML Service")


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/recommend")
def recommend(req: RecommendRequest) -> Dict[str, Any]:
    """
    Compute job recommendations using TF-IDF and cosine similarity.

    - Combines job description and required skills into a single text blob
    - Builds a corpus: [resume_text, job1_text, job2_text, ...]
    - Returns sorted list of job IDs with similarity scores
    """
    resume_text = req.resume_text

    job_texts = []
    for job in req.jobs:
        combined = f"{job.title} {job.company} {job.description} " + " ".join(
            job.required_skills
        )
        job_texts.append(combined)

    corpus = [resume_text] + job_texts

    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(corpus)

    # First vector is resume, others are jobs
    resume_vec = tfidf_matrix[0:1]
    job_vecs = tfidf_matrix[1:]

    similarities = cosine_similarity(resume_vec, job_vecs)[0]

    scored = [
        {"id": job.id, "score": float(score)}
        for job, score in zip(req.jobs, similarities)
    ]

    scored.sort(key=lambda x: x["score"], reverse=True)

    return {"recommendations": scored}


# To run locally:
# uvicorn service:app --reload --host 0.0.0.0 --port 8000

