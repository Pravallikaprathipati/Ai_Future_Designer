import os
import json
from typing import Dict, Any
import requests
from ..core.config import settings


class BaseProvider:
    def analyze(self, prompt: str, context: Dict[str, Any]) -> Dict[str, Any]:
        raise NotImplementedError()


class MockProvider(BaseProvider):
    def analyze(self, prompt: str, context: Dict[str, Any]) -> Dict[str, Any]:
        # Return a simple structured response based on the provided description.
        desc = context.get("process_description", "")
        summary = desc[:200] + ("..." if len(desc) > 200 else "")
        steps = [s.strip() for s in desc.split('.') if s.strip()][:6]
        recommendations = [
            {
                "title": "Automate manual approvals",
                "problem": "Manual approval causes delays",
                "recommendation": "Introduce an approval workflow with notifications",
                "reason": "Reduces wait time and centralises approvals",
                "expected_benefit": "Faster turnaround and audit trail",
            }
        ]
        return {
            "summary": summary,
            "current_steps": steps,
            "problems": ["Manual steps", "Lack of tracking"],
            "repetitive_tasks": ["Email forwarding", "Manual data entry"],
            "automation_opportunities": ["Workflow automation", "Form-driven input"],
            "recommendations": recommendations,
            "expected_benefits": ["Time savings", "Improved accuracy"],
            "risks": ["Change management", "Integration cost"],
            "confidence": "medium",
            "additional_information_needed": [],
        }


class OpenAIProvider(BaseProvider):
    API_URL = "https://api.openai.com/v1/chat/completions"

    def analyze(self, prompt: str, context: Dict[str, Any]) -> Dict[str, Any]:
        api_key = settings.OPENAI_API_KEY or os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OpenAI API key not configured")

        model = getattr(settings, "OPENAI_MODEL", "gpt-3.5-turbo")

        system_prompt = (
            "You are an Enterprise Process Improvement Analyst. Return ONLY valid JSON "
            "following this schema: {summary, current_steps, problems, repetitive_tasks, "
            "automation_opportunities, recommendations, expected_benefits, risks, confidence, "
            "additional_information_needed}. Analyse only the provided information and identify "
            "assumptions when needed."
        )

        user_prompt = (
            f"Process Name: {context.get('process_name')}\n"
            f"Industry: {context.get('industry')}\n"
            f"Description: {context.get('process_description')}"
        )

        headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
        body = {
            "model": model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            "temperature": 0.0,
            "max_tokens": 1000,
        }

        resp = requests.post(self.API_URL, headers=headers, json=body, timeout=30)
        if resp.status_code != 200:
            raise ValueError(f"OpenAI API error: {resp.status_code} {resp.text}")

        payload = resp.json()
        # Extract assistant content safely
        try:
            choices = payload.get("choices") or []
            text = choices[0].get("message", {}).get("content") if choices else None
        except Exception:
            text = None

        if not text:
            raise ValueError("Unexpected OpenAI response format: missing message content")

        # Attempt to parse JSON from the model's reply, with a fallback to extracting a JSON block
        try:
            data = json.loads(text)
        except Exception:
            start = text.find("{")
            end = text.rfind("}")
            if start != -1 and end != -1 and end > start:
                try:
                    data = json.loads(text[start:end+1])
                except Exception:
                    raise ValueError("Failed to parse JSON from OpenAI response")
            else:
                raise ValueError("OpenAI response did not contain JSON")

        return data


class AIService:
    def __init__(self):
        provider_name = settings.AI_PROVIDER.lower()
        if provider_name == "mock":
            self.provider = MockProvider()
        elif provider_name == "openai":
            self.provider = OpenAIProvider()
        else:
            # Default to mock for safety
            self.provider = MockProvider()

    def analyze_process(self, process_name: str, industry: str, process_description: str) -> Dict[str, Any]:
        prompt = self._build_prompt(process_name, industry, process_description)
        context = {
            "process_name": process_name,
            "industry": industry,
            "process_description": process_description,
        }
        result = self.provider.analyze(prompt, context)
        # Minimal validation of structure
        if not isinstance(result, dict) or "summary" not in result:
            raise ValueError("Invalid AI response format")
        return result

    def _build_prompt(self, process_name: str, industry: str, process_description: str) -> str:
        system = (
            "You are an Enterprise Process Improvement Analyst. Analyse the following process "
            "and return a structured JSON. Only use provided information, identify assumptions, "
            "and explain recommendations."
        )
        user = (
            f"Process Name: {process_name}\n"
            f"Industry: {industry}\n"
            f"Description: {process_description}"
        )
        return system + "\n\n" + user
