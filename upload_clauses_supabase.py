from services.supabase_service import supabase
from openai import OpenAI
import uuid
import os
from dotenv import load_dotenv

load_dotenv()


client = OpenAI(api_key=Config.OPENAI_API_KEY) # Use the variable, not the actual key!

clauses = [
    "Indemnity clause protects one party from legal damages.",
    "Termination clause defines how a contract can be ended.",
    "Liability clause limits financial responsibility.",
    "Confidentiality clause protects sensitive data.",
    "Arbitration clause requires disputes to be resolved privately."
]

def get_embedding(text):
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

for clause in clauses:
    emb = get_embedding(clause)

    supabase.table("legal_clauses").insert({
        "id": str(uuid.uuid4()),
        "text": clause,
        "embedding": emb
    }).execute()

print("✅ Clauses uploaded to Supabase!")
