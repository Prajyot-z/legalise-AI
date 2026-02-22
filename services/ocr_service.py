import pytesseract
from pdf2image import convert_from_bytes
from PIL import Image
import os

# --- ADD THESE LINES TO TELL PYTHON WHERE THE TOOLS ARE ---
# Only needed if you didn't add them to your Windows Path
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
POPPLER_PATH = r'C:\poppler\Library\bin' 
# ---------------------------------------------------------

def extract_text(file):
    try:
        if file.filename.lower().endswith(".pdf"):
            file_bytes = file.read()
            # We tell pdf2image where poppler is here:
            images = convert_from_bytes(file_bytes, poppler_path=POPPLER_PATH)
            text = ""
            for img in images:
                text += pytesseract.image_to_string(img)
            return text
        else:
            image = Image.open(file)
            return pytesseract.image_to_string(image)
    except Exception as e:
        return f"Error during OCR: {str(e)}"