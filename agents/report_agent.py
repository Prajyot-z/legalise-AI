from services.llm_service import ask_llm

def run_report_agent(all_outputs):
    prompt = f"""
    Convert this legal analysis into simple language report
    understandable by a normal person.

    {all_outputs}
    """
    return ask_llm(prompt)