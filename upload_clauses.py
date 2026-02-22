from services.supabase_service import supabase, get_embedding
import uuid

clauses = [
    "Indemnity clause protects one party from legal damages.",
    "Termination clause defines how a contract can be ended.",
    "Liability clause limits financial responsibility.",
    "Confidentiality clause protects sensitive data.",
    "Arbitration clause requires disputes to be resolved privately."
]

for clause in clauses:
    emb = get_embedding(clause)
    
    supabase.table("legal_clauses").insert({
        "id": str(uuid.uuid4()),
        "text": clause,
        "embedding": emb
    }).execute()

print("✅ Clauses uploaded successfully to Supabase!")