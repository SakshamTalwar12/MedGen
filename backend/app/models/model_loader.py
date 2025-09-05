import os
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM, pipeline
from app.config import MODEL_DIR, BASE_MODEL, DEVICE

_model = None
_tokenizer = None
_gen_pipeline = None

# A small, license-free fallback model that can run on CPU
FALLBACK_MODEL = os.environ.get("FALLBACK_MODEL", "TinyLlama/TinyLlama-1.1B-Chat-v1.0")

def _model_dir_exists(path: str) -> bool:
    try:
        return path and os.path.isdir(path) and len(os.listdir(path)) > 0
    except Exception:
        return False

def _resolve_model_source(preferred_dir: str, preferred_hub_id: str) -> str:
    # Prefer local dir when it actually has files; otherwise use the hub id
    if _model_dir_exists(preferred_dir):
        return preferred_dir
    return preferred_hub_id

def load_tokenizer(model_dir: str = None):
    """Load tokenizer from local path if exists, else download from Hugging Face.
    Falls back to a tiny CPU-friendly model if the primary model is not accessible.
    """
    global _tokenizer
    preferred_dir = model_dir or MODEL_DIR
    primary_source = _resolve_model_source(preferred_dir, BASE_MODEL)

    try:
        _tokenizer = AutoTokenizer.from_pretrained(primary_source, trust_remote_code=True, use_fast=True)
        print(f"Tokenizer loaded from: {primary_source}")
    except Exception as e:
        print(f"Failed to load primary tokenizer '{primary_source}': {e}. Falling back to {FALLBACK_MODEL}...")
        _tokenizer = AutoTokenizer.from_pretrained(FALLBACK_MODEL, trust_remote_code=True, use_fast=True)
        print(f"Tokenizer loaded from fallback: {FALLBACK_MODEL}")

    # Ensure padding is set
    if getattr(_tokenizer, "pad_token", None) is None:
        _tokenizer.pad_token = _tokenizer.eos_token
    _tokenizer.padding_side = "right"

    return _tokenizer

def load_model(model_dir: str = None):
    """Load model. Use 4/8-bit quantization only when CUDA is available.
    On CPU/Windows, avoid bitsandbytes and load a CPU-friendly model. If the primary
    model cannot be accessed (e.g., gated Llama-2), fall back to TinyLlama.
    """
    global _model
    preferred_dir = model_dir or MODEL_DIR
    primary_source = _resolve_model_source(preferred_dir, BASE_MODEL)

    if torch.cuda.is_available():
        try:
            from transformers import BitsAndBytesConfig
            quant_config = BitsAndBytesConfig(load_in_4bit=True)
            _model = AutoModelForCausalLM.from_pretrained(
                primary_source,
                device_map="auto",
                torch_dtype=torch.float16,
                quantization_config=quant_config,
                trust_remote_code=True,
                use_safetensors=True
            )
            print("Model loaded in 4-bit successfully.")
        except Exception as e:
            print(f"4-bit loading failed: {e}, falling back to 8-bit...")
            try:
                from transformers import BitsAndBytesConfig
                quant_config = BitsAndBytesConfig(load_in_8bit=True)
                _model = AutoModelForCausalLM.from_pretrained(
                    primary_source,
                    device_map="auto",
                    torch_dtype=torch.float16,
                    quantization_config=quant_config,
                    trust_remote_code=True,
                    use_safetensors=True
                )
                print("Model loaded in 8-bit successfully.")
            except Exception as e2:
                print(f"8-bit loading failed: {e2}. Falling back to CPU model {FALLBACK_MODEL}...")
                _model = AutoModelForCausalLM.from_pretrained(
                    FALLBACK_MODEL,
                    device_map={"": "cpu"},
                    torch_dtype=torch.float32,
                    trust_remote_code=True,
                    use_safetensors=True
                )
                print("Fallback CPU model loaded.")
    else:
        # CPU path (e.g., Windows without CUDA / bitsandbytes)
        try:
            _model = AutoModelForCausalLM.from_pretrained(
                primary_source,
                device_map={"": "cpu"},
                torch_dtype=torch.float32,
                trust_remote_code=True,
                use_safetensors=True
            )
            print("Primary model loaded on CPU successfully.")
        except Exception as e:
            print(f"CPU loading of primary model '{primary_source}' failed: {e}. Falling back to {FALLBACK_MODEL}...")
            _model = AutoModelForCausalLM.from_pretrained(
                FALLBACK_MODEL,
                device_map={"": "cpu"},
                torch_dtype=torch.float32,
                trust_remote_code=True,
                use_safetensors=True
            )
            print("Fallback CPU model loaded.")

    return _model

def get_generation_pipeline(model_dir: str = None):
    """Return HuggingFace text-generation pipeline."""
    global _gen_pipeline
    if _gen_pipeline is None:
        print("Creating generation pipeline...")
        model = load_model(model_dir)
        tokenizer = load_tokenizer(model_dir)
        _gen_pipeline = pipeline(
            "text-generation",
            model=model,
            tokenizer=tokenizer
        )
        print("Generation pipeline ready.")
    return _gen_pipeline

def clear_models():
    """Clear loaded models and free CUDA memory."""
    global _model, _tokenizer, _gen_pipeline
    _model = None
    _tokenizer = None
    _gen_pipeline = None
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
    print("Models cleared from memory.")

def generate_medical_text(prompt, max_new_tokens=512, temperature=0.7):
    """Generate medical text from prompt using the pipeline."""
    try:
        pipe = get_generation_pipeline()
        formatted_prompt = f"Medical question: {prompt}\nAnswer:"
        result = pipe(
            formatted_prompt,
            max_new_tokens=max_new_tokens,
            # Avoid enforcing long minimums on small CPU models
            min_length=min(50, max_new_tokens),
            num_return_sequences=1,
            do_sample=True,
            temperature=temperature,
            top_p=0.9,
            repetition_penalty=1.2,
            pad_token_id=pipe.tokenizer.eos_token_id,
            eos_token_id=pipe.tokenizer.eos_token_id,
            return_full_text=False,
            clean_up_tokenization_spaces=True
        )
        response = result[0]['generated_text']
        response = response.replace("Medical question:", "").replace("Answer:", "")
        response = response.replace("[INST]", "").replace("[/INST]", "").strip()
        if response.endswith("]."):
            response = response[:-2].strip()
        if not response or len(response.strip()) == 0:
            print("Generation returned empty text; sending fallback message.")
            return "I'm here and ready, but I couldn't generate a response just now. Please try rephrasing or ask another question."
        return response
    except Exception as e:
        print(f"Generation error (primary pipeline): {e}")
        # Hard fallback: rebuild pipeline with TinyLlama once
        try:
            clear_models()
            print("Rebuilding pipeline with fallback model...")
            global _gen_pipeline
            tokenizer = AutoTokenizer.from_pretrained(FALLBACK_MODEL, trust_remote_code=True, use_fast=True)
            if getattr(tokenizer, "pad_token", None) is None:
                tokenizer.pad_token = tokenizer.eos_token
            model = AutoModelForCausalLM.from_pretrained(
                FALLBACK_MODEL,
                device_map={"": "cpu"},
                torch_dtype=torch.float32,
                trust_remote_code=True,
                use_safetensors=True
            )
            _gen_pipeline = pipeline(
                "text-generation",
                model=model,
                tokenizer=tokenizer
            )
            formatted_prompt = f"Medical question: {prompt}\nAnswer:"
            result = _gen_pipeline(
                formatted_prompt,
                max_new_tokens=min(max_new_tokens, 512),
                min_length=min(60, max_new_tokens),
                do_sample=True,
                temperature=min(max(temperature, 0.1), 1.0),
                top_p=0.9,
                repetition_penalty=1.15,
                pad_token_id=_gen_pipeline.tokenizer.eos_token_id,
                eos_token_id=_gen_pipeline.tokenizer.eos_token_id,
                return_full_text=False
            )
            response = result[0]['generated_text'].strip()
            if not response:
                print("Fallback generation returned empty text; sending fallback message.")
                return "I'm here and ready, but I couldn't generate a response just now. Please try rephrasing or ask another question."
            return response
        except Exception as e2:
            print(f"Generation error (fallback pipeline): {e2}")
            return "The language model is unavailable right now. Please try again later."
