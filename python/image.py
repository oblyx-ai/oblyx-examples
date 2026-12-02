"""Make an image and save it as image.png. Uses the first image model unless OBLYX_IMAGE_MODEL is set."""
import base64
import os
from openai import OpenAI

client = OpenAI(base_url="https://oblyx.app/v1", api_key=os.environ["OBLYX_API_KEY"])

model = os.environ.get("OBLYX_IMAGE_MODEL")
if not model:
    models = client.models.list().data
    model = next(m.id for m in models if (m.model_extra or {}).get("kind") == "image")

r = client.chat.completions.create(
    model=model,
    messages=[{"role": "user", "content": "a pixel-art fox under a full moon"}],
)

# The image comes back as a base64 data URL in choices[0].message.images
msg = r.choices[0].message
images = getattr(msg, "images", None) or (msg.model_extra or {}).get("images") or []
first = images[0]
url = first if isinstance(first, str) else first["image_url"]["url"]
with open("image.png", "wb") as f:
    f.write(base64.b64decode(url.split(",", 1)[1]))
print(f"saved image.png ({model})")
