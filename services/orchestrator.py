from services.ocr_service import extract_text
from services.llm_service import ask_llm
from services.supabase_service import search_similar_clauses

def run_pipeline(file, user_intent):
    text = extract_text(file)

    # Get similar clauses from Supabase
    similar_clauses = search_similar_clauses(text)

    master_prompt = f"""
    You are an advanced Legal AI System consisting of multiple internal agents:

    Agent 1: Structure Agent
    Agent 2: Risk Engine Agent
    Agent 3: Jurisdiction Agent
    Agent 4: Intent + Context Agent
    Agent 5: Timeline Simulation Agent
    Agent 6: Report Synthesizer Agent

    USER INTENT:
    {user_intent}

    DOCUMENT:
    {text}

    DATABASE CLAUSES:
    {similar_clauses}

    Perform the following:

    1. Identify key clauses and highlight risky sections.
    2. Calculate risk percentage (0-100%) with calm explanation.
    3. Identify jurisdiction.
    4. Check if document satisfies user intent.
    5. Simulate 30-day impact:
       - If signed
       - If not signed
    6. Provide simple final report.

    Return response in structured JSON format:
    {{
      "structure": "...",
      "risk": "...",
      "jurisdiction": "...",
      "intent_analysis": "...",
      "timeline": "...",
      "final_report": "..."
    }}
    """

    result = ask_llm(master_prompt)
    return result