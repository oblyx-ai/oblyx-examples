"""Function calling, OpenAI format. The model asks for a tool, we run it, the model answers."""
import json
import os
from openai import OpenAI

client = OpenAI(base_url="https://oblyx.app/v1", api_key=os.environ["OBLYX_API_KEY"])
MODEL = os.environ.get("OBLYX_MODEL", "openai/gpt-6-luna")

tools = [{
    "type": "function",
    "function": {
        "name": "get_weather",
        "description": "Current weather for a city",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]},
    },
}]

def get_weather(city: str) -> dict:
    return {"city": city, "temp_c": 31, "sky": "light rain"}  # stand-in for a real weather API

messages = [{"role": "user", "content": "Do I need an umbrella in Jakarta right now?"}]
r = client.chat.completions.create(model=MODEL, messages=messages, tools=tools)
msg = r.choices[0].message

if msg.tool_calls:
    messages.append(msg)
    for call in msg.tool_calls:
        result = get_weather(**json.loads(call.function.arguments))
        messages.append({"role": "tool", "tool_call_id": call.id, "content": json.dumps(result)})
    r = client.chat.completions.create(model=MODEL, messages=messages, tools=tools)

print(r.choices[0].message.content)
