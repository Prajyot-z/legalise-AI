from flask import Blueprint, request, jsonify
from services.orchestrator import run_pipeline
import json

analyze_bp = Blueprint("analyze", __name__)

@analyze_bp.route("/analyze", methods=["POST"])
def analyze_document():
    file = request.files.get("document")
    user_intent = request.form.get("intent")

    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    # result is a string that looks like JSON from the LLM
    raw_result = run_pipeline(file, user_intent)
    
    try:
        # We try to convert that string into a real Python Dictionary
        structured_data = json.loads(raw_result)
        return jsonify(structured_data)
    except:
        # If the LLM didn't return perfect JSON, we just send the text
        return jsonify({"analysis": raw_result})