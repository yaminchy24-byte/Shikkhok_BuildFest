import os
import time
from llama_cpp import Llama

# Define the local path where your GGUF file is stored
# Place the file in the same directory as this script, or provide the absolute path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.getenv("TIGER_LLM_MODEL_PATH", os.path.join(BASE_DIR, "TigerLLM-1B-it.f16.gguf"))
LLM_MAX_TOKENS = int(os.getenv("TIGER_LLM_MAX_TOKENS", "256"))

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Could not find {MODEL_PATH}. Please ensure the file is in the correct directory.")

print("Loading TigerLLM locally into Apple Silicon GPU Memory...")
def load_local_llm():
    common_options = {
        "model_path": MODEL_PATH,
        "n_ctx": 2048,
        "n_batch": 512,
        "n_threads": max(1, (os.cpu_count() or 2) - 1),
        "verbose": False,
    }
    attempts = [
        ("GPU", {"n_gpu_layers": -1}),
        ("CPU", {"n_gpu_layers": 0, "offload_kqv": False, "op_offload": False}),
    ]

    for label, options in attempts:
        try:
            print(f"Loading TigerLLM with {label} settings...")
            return Llama(**common_options, **options)
        except Exception as e:
            print(f"Failed to load TigerLLM with {label} settings: {e}")
    raise RuntimeError("Could not initialize TigerLLM. Check llama-cpp-python and Metal support.")

llm = load_local_llm()
print("Model loaded successfully!")

def query_tiger_llm_local(payload):
    """
    Simulates the Hugging Face structure but routes inference locally via llama.cpp
    """
    try:
        prompt = payload.get("inputs", "")
        params = payload.get("parameters", {})
        
        # Run inference locally
        started_at = time.perf_counter()
        response = llm.create_chat_completion(
            messages=[{"role": "user", "content": prompt}],
            max_tokens=params.get("max_new_tokens", LLM_MAX_TOKENS),
            temperature=params.get("temperature", 0.7),
            stop=["<end_of_turn>", "</s>"],
        )
        print(f"TigerLLM response completed in {time.perf_counter() - started_at:.2f}s")
        
        # Format the output data to mirror your old Hugging Face API format
        generated_text = response["choices"][0]["message"]["content"]
        return [{"generated_text": generated_text}]
        
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    # Test the Bangla model locally
    test_input = {
        "inputs": "বলবিদ্যার ৩ নম্বর সূত্রটি বুঝিয়ে দাও",
        "parameters": {"max_new_tokens": 250, "temperature": 0.7}
    }
    
    output = query_tiger_llm_local(test_input)
    
    if isinstance(output, list) and len(output) > 0:
        print("\n--- TigerLLM Local Response ---")
        print(output[0].get('generated_text', 'No response text found.'))
    else:
        print("Error Response:", output)
