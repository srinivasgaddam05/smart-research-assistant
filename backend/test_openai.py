# backend/test_openai.py
from dotenv import load_dotenv
import os
from openai import OpenAI

load_dotenv()
key = os.getenv("OPENAI_API_KEY")
print("OPENAI_API_KEY found:", bool(key))

if not key:
    print("ERROR: OPENAI_API_KEY missing. Fix backend/.env")
    raise SystemExit(1)

client = OpenAI(api_key=key)

try:
    resp = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role":"user","content":"Say hello in one sentence."}],
        max_tokens=30,
        temperature=0.0
    )
    print("Model reply:", resp.choices[0].message.content.strip())
except Exception as e:
    print("OpenAI API call failed:", type(e).__name__, e)
