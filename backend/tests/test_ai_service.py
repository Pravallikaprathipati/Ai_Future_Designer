from app.services.ai_service import MockProvider


def test_mock_provider_structure():
    provider = MockProvider()
    result = provider.analyze("", {"process_description": "A. B. C."})
    assert isinstance(result, dict)
    assert "summary" in result
    assert "recommendations" in result
    assert isinstance(result["recommendations"], list)
