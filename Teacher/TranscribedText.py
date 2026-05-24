import os
import io
try:
    from google import genai
except Exception:
    genai = None
from PIL import Image
from dotenv import load_dotenv

# Load API keys from .env file
load_dotenv()

def get_client():
    api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
    if genai is None:
        return None
    if not api_key:
        return None
    return genai.Client(api_key=api_key)

def transcribe_image(image_input, client=None, model_id="gemini-2.5-flash"):
    """
    Extracts text and LaTeX equations from an image using Gemini Flash.
    Supports file paths and PIL Image objects.
    """
    if client is None:
        client = get_client()
        if client is None:
            return "Error: Gemini client not configured."

    try:
        if isinstance(image_input, (str, os.PathLike)):
            if not os.path.exists(image_input):
                return f"Error: File {image_input} not found."
            image = Image.open(image_input)
        elif isinstance(image_input, bytes):
            image = Image.open(io.BytesIO(image_input))
        else:
            image = image_input # Assume it's already a PIL Image or compatible

        prompt = (
            "You are an expert NCTB curriculum assistant. "
            "Extract all handwritten Bangla text and math equations from this image. "
            "Rules:\n"
            "1. Output in clean Markdown.\n"
            "2. Wrap math formulas in LaTeX ($ or $$).\n"
            "3. Ensure Bangla conjuncts (যুক্তাক্ষর) are correctly interpreted.\n"
            "4. Maintain the original layout (headings, lists).\n"
            "5. If a word is unclear, place it in [square brackets].\n"
            "No introductions or conversational filler."
        )

        response = client.models.generate_content(
            model=model_id,
            contents=[image, prompt]
        )
        return response.text
    except Exception as e:
        return f"An error occurred: {str(e)}"

if __name__ == "__main__":
    # Test the OCR function
    test_image = "student_math_script.jpg"
    if os.path.exists(test_image):
        print(f"--- Transcribing {test_image} ---")
        print(transcribe_image(test_image))
    else:
        print(f"Please place a file named '{test_image}' in the directory to test.")