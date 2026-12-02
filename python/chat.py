"""Ask one question. Any chat model from /v1/models works."""
import os
from openai import OpenAI

client = OpenAI(base_url="https://oblyx.app/v1", api_key=os.environ["OBLYX_API_KEY"])

r = client.chat.completions.create(
    model=os.environ.get("OBLYX_MODEL", "anthropic/claude-haiku-5.5"),
    messages=[
        {"role": "system", "content": "Answer in two sentences."},
        {"role": "user", "content": "What is a context window?"},
    ],
)
print(r.choices[0].message.content)
print(f"\n{r.usage.prompt_tokens} in / {r.usage.completion_tokens} out")
