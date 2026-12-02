"""Balance behind your key, and the models you can use."""
import os
import httpx

KEY = os.environ["OBLYX_API_KEY"]
h = {"Authorization": f"Bearer {KEY}"}

bal = httpx.get("https://oblyx.app/v1/balance", headers=h).json()
print(f"balance: ${bal['balance_usd']}")

models = httpx.get("https://oblyx.app/v1/models").json()["data"]
for kind in ("text", "image"):
    ids = [m["id"] for m in models if m.get("kind", "text") == kind]
    print(f"{kind}: {len(ids)} models, e.g. {', '.join(ids[:3])}")
print(f"sealed: {sum(1 for m in models if m.get('sealed'))} models")
