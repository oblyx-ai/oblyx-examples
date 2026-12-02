"""Sealed model: end-to-end encrypted to an attested hardware enclave.

The Tinfoil SDK checks the enclave's attestation and encrypts the request on your machine.
Oblyx only relays ciphertext and bills your balance; neither Oblyx nor the host can read
the prompt or the answer. Sealed model ids have no "sealed/" prefix here.
"""
import os
from tinfoil import TinfoilAI

client = TinfoilAI(
    api_key=os.environ["OBLYX_API_KEY"],
    base_url="https://oblyx.app/sealed/v1/",
    attestation_bundle_url="https://oblyx.app/sealed",
)

r = client.chat.completions.create(
    model="deepseek-v4-1-flash",
    messages=[{"role": "user", "content": "Draft a short note to my doctor about recurring headaches."}],
)
print(r.choices[0].message.content)
