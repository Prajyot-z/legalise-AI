from services.llm_service import ask_llm

def run_timeline_agent(text):
    prompt = f"""
    Simulate 30-day impact:

    1. If user signs
    2. If user does not sign

    Provide realistic timeline breakdown.

    Document:
    {text}
    """
    return ask_llm(prompt)