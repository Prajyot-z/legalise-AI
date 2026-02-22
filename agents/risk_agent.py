from services.llm_service import ask_llm

def run_risk_agent(text):
    prompt = f"""
    Analyze the legal risk level (0-100%).
    Provide:
    - Risk percentage
    - Clear explanation
    - Why user should not panic

    Document:
    {text}
    """
    return ask_llm(prompt)