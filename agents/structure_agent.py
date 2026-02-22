from services.llm_service import ask_llm

def run_structure_agent(text):
    prompt = f"""
    You are a legal structure analyzer.
    Identify:
    1. Key clauses
    2. Highlight risky sections
    3. Identify contract type
    4. Suggest jurisdiction if mentioned

    Document:
    {text}
    """
    return ask_llm(prompt)