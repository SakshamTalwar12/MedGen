import os

MODEL_DIR = os.environ.get("MODEL_DIR", "app/models/llama_finetuned")
BASE_MODEL = os.environ.get("BASE_MODEL",  "meta-llama/Llama-2-7b-chat-hf")
TRAIN_DATASET = os.environ.get("TRAIN_DATASET", "aboonaji/wiki_medical_terms_llam2_format")
DEVICE = "cuda" if (os.environ.get("USE_CUDA", "1") == "1") else "cpu"
TRAINING_ARGS = {
    "output_dir": "./results",
    "per_device_train_batch_size": 1,
    "max_steps": 100
}
PAD_TO_EOS = True
PADDING_SIDE = "right"
