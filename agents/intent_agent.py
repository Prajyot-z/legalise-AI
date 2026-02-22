from services.llm_service import ask_llm

def run_intent_agent(text, intent):
    prompt = f"""
    User intent: {intent}

    Evaluate whether this contract fulfills user's goal.
    Warn if conflict exists.

    Document:
    {text}
    """
    return ask_llm(prompt)