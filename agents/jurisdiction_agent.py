from services.llm_service import ask_llm

def run_jurisdiction_agent(text):
    prompt = f"""
    Identify jurisdiction of this contract.
    If not mentioned, infer probable country/state.

    Document:
    {text}
    """
    return ask_llm(prompt)