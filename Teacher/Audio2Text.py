import os
from groq import Groq
from dotenv import load_dotenv

# Load API keys from .env file
load_dotenv()

def get_client():
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return None
    return Groq(api_key=api_key)

def transcribe_audio(audio_path_or_bytes, client=None, filename="audio.wav"):
    """
    Transcribes audio to Bangla text using Groq Whisper-3 Large.
    Supports both file paths and raw bytes.
    """
    if client is None:
        client = get_client()
        if client is None:
            return "Error: Groq client not configured."

    try:
        if isinstance(audio_path_or_bytes, (str, os.PathLike)):
            if not os.path.exists(audio_path_or_bytes):
                return f"Error: File {audio_path_or_bytes} not found."
            with open(audio_path_or_bytes, "rb") as file:
                content = file.read()
                fname = os.path.basename(audio_path_or_bytes)
        else:
            content = audio_path_or_bytes
            fname = filename

        transcription = client.audio.transcriptions.create(
            file=(fname, content),
            model="whisper-large-v3",
            language="bn", # Explicitly forcing Bangla language decoding
            response_format="text"
        )
        return transcription
    except Exception as e:
        return f"An error occurred: {str(e)}"

if __name__ == "__main__":
    # Test the transcription function
    test_audio = "student_voice_query.wav"
    if os.path.exists(test_audio):
        print(f"--- Transcribing {test_audio} ---")
        print(transcribe_audio(test_audio))
    else:
        print(f"Please place a file named '{test_audio}' in the directory to test.")
