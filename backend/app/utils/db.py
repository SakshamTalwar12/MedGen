import os

try:
    import psycopg  # type: ignore
    _PSYCOPG_AVAILABLE = True
except Exception as _e:
    print(f"psycopg not available or misconfigured: {_e}. Chat logging will be disabled.")
    _PSYCOPG_AVAILABLE = False


DB_HOST = os.environ.get("DB_HOST", "localhost")
DB_PORT = int(os.environ.get("DB_PORT", "5432"))
DB_USER = os.environ.get("DB_USER", "postgres")
DB_PASSWORD = os.environ.get("DB_PASSWORD", "")
DB_NAME = os.environ.get("DB_NAME", "medgen")


def get_connection():
    if not _PSYCOPG_AVAILABLE:
        raise RuntimeError("psycopg not available")

    return psycopg.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        dbname=DB_NAME,
        autocommit=True
    )


def log_chat_interaction(user_id: int | None, prompt: str, reply: str):
    if not _PSYCOPG_AVAILABLE:
        return

    try:
        with get_connection() as conn:
            with conn.cursor() as cur:
                # ensure table exists
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS chat_interactions (
                      id BIGSERIAL PRIMARY KEY,
                      user_id BIGINT NULL,
                      prompt TEXT NOT NULL,
                      reply TEXT NOT NULL,
                      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                    )
                    """
                )

                cur.execute(
                    """
                    INSERT INTO chat_interactions (user_id, prompt, reply)
                    VALUES (%s, %s, %s)
                    """,
                    (user_id, prompt, reply)
                )

    except Exception as e:
        # avoid crashing API on logging failure
        print(f"DB logging error: {e}")