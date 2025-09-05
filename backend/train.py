import os
import torch
from datasets import load_dataset
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, TrainingArguments
from trl import SFTTrainer
from peft import LoraConfig
from app.config import BASE_MODEL, TRAIN_DATASET, TRAINING_ARGS, MODEL_DIR, DEVICE
from app.utils.logger import logger

def main():
    logger.info("Starting training run...")
    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_compute_dtype=getattr(torch, "float16"),
        bnb_4bit_quant_type="nf4"
    )

    logger.info(f"Loading base model {BASE_MODEL} ...")
    model = AutoModelForCausalLM.from_pretrained(
        BASE_MODEL,
        quantization_config=bnb_config,
        device_map="auto"
    )
    model.config.use_cache = False
    model.config.pretraining_tp = 1

    logger.info("Loading tokenizer...")
    tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL, trust_remote_code=True)
    if getattr(tokenizer, "pad_token", None) is None:
        tokenizer.pad_token = tokenizer.eos_token
    tokenizer.padding_side = "right"

    logger.info(f"Loading dataset {TRAIN_DATASET} ...")
    dataset = load_dataset(path=TRAIN_DATASET, split="train")

    # Training args (you can modify TRAINING_ARGS in config.py or env)
    training_args = TrainingArguments(**TRAINING_ARGS)

    logger.info("Creating PEFT LoRA config ...")
    peft_config = LoraConfig(task_type="CAUSAL_LM", r=64, lora_alpha=16, lora_dropout=0.1)

    logger.info("Initializing SFTTrainer ...")
    trainer = SFTTrainer(
        model=model,
        args=training_args,
        train_dataset=dataset,
        tokenizer=tokenizer,
        peft_config=peft_config,
    )

    logger.info("Starting training ...")
    trainer.train()

    # After training, save the final model + tokenizer to MODEL_DIR
    os.makedirs(MODEL_DIR, exist_ok=True)
    logger.info(f"Saving fine-tuned model to {MODEL_DIR} ...")
    trainer.save_pretrained(MODEL_DIR)
    tokenizer.save_pretrained(MODEL_DIR)
    logger.info("Training finished and model saved.")

if __name__ == "__main__":
    main()
