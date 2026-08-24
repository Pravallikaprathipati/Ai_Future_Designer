from datetime import datetime
from typing import Any, List, Optional

from pydantic import BaseModel, ConfigDict, Field


class ProcessInput(BaseModel):
    process_name: str = Field(..., min_length=3)
    industry: Optional[str]
    process_description: str = Field(..., min_length=10)


class Recommendation(BaseModel):
    title: str
    problem: str
    recommendation: str
    reason: str
    expected_benefit: str


class AIAnalysis(BaseModel):
    summary: str
    current_steps: List[str]
    problems: List[str]
    repetitive_tasks: List[str]
    automation_opportunities: List[str]
    recommendations: List[Recommendation]
    expected_benefits: List[str]
    risks: List[str]
    confidence: str
    additional_information_needed: List[str] = []


class AnalysisOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    process_name: str
    industry: Optional[str]
    process_description: str
    ai_result: Any
    created_at: datetime
