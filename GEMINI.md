# Teacher Assistant AI Project

## Overview
This project is a Teacher Assistant AI designed to help teachers transcribe student work (Bangla text and LaTeX math) from images and audio, and analyze student performance.

## Architecture & Workflow

### 1. Optical Character Recognition (OCR)
- **Model**: `gemini-2.5-flash`
- **SDK**: `google-genai` (Stable generation layer)
- **File**: `Teacher/TranscribedText.py`, `Teacher/app.py`
- **Functionality**: Extracts Bangla handwritten text and LaTeX equations from images.

### 2. Audio Transcription
- **Model**: `whisper-large-v3` via Groq
- **File**: `Teacher/Audio2Text.py`, `Teacher/app.py`
- **Functionality**: Transcribes Bangla audio to text.

### 3. Performance Analysis
- **Model**: `llama-3.1-8b-instant` via Groq by default (`ANALYSIS_MODEL` can override it)
- **Engine**: Groq Chat Completions
- **File**: `Teacher/app.py`
- **Functionality**: Provides evidence-bound feedback on student performance based on transcribed text. The prompt tells the model to use only submitted student text and to admit when the text is incomplete.

## API Endpoints (`Teacher/app.py`)
- `GET /`: Serves the `index.html` UI.
- `POST /transcribe-audio`: Transcribes uploaded audio files.
- `POST /ocr-image`: Performs OCR on uploaded images.
- `POST /analyze-performance`: Analyzes student text performance.

## Conventions
- Use `python-dotenv` for managing environment variables (`GOOGLE_API_KEY`, `GROQ_API_KEY`, `HF_API_KEY`, optional `ANALYSIS_MODEL`).
- Follow surgical edit patterns for code modifications.
- Maintain consistency with existing naming conventions and layout structures.

## Recent Upgrades
- Migrated from `google-generativeai` to `google-genai`.
- Upgraded model from `gemini-1.5-flash` to `gemini-2.5-flash` for better math and layout parsing.
- Migrated student performance analysis to Groq Llama 3.1 8B and grounded the prompt to reduce unsupported claims.
- Ensured all Gemini calls use the `client.models.generate_content` schema.
