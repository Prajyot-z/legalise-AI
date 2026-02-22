from supabase import create_client, Client
from sentence_transformers import SentenceTransformer
from config import Config

# Initialize Supabase
supabase: Client = create_client(Config.SUPABASE_URL, Config.SUPABASE_KEY)

# Load the free local model (it will download once, about 80MB)
model = SentenceTransformer('all-MiniLM-L6-v2')

def get_embedding(text):
    # This runs on YOUR CPU/GPU, no API key needed!
    embedding = model.encode(text).tolist()
    return embedding

def search_similar_clauses(text):
    embedding = get_embedding(text)
    
    try:
        results = supabase.rpc(
            "match_legal_clauses", 
            {
                "query_embedding": embedding,
                "match_threshold": 0.3,
                "match_count": 5
            }
        ).execute()

        return [match["text"] for match in results.data]
    except Exception as e:
        print(f"Supabase search error: {e}")
        return []