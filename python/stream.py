"""Stream the answer as it is written."""
import os
from openai import OpenAI

client = OpenAI(base_url="https://oblyx.app/v1", api_key=os.environ["OBLYX_API_KEY"])

stream = client.chat.completions.create(
    model=os.environ.get("OBLYX_MODEL", "google/gemini-3.8-flash"),
    messages=[{"role": "user", "content": "Write a four-line poem about privacy."}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
print()
