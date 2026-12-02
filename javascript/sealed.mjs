// Sealed model: end-to-end encrypted to an attested hardware enclave.
//
// The Tinfoil SDK checks the enclave's attestation and encrypts the request on your machine.
// Oblyx only relays ciphertext and bills your balance; neither Oblyx nor the host can read
// the prompt or the answer. Sealed model ids have no "sealed/" prefix here.
import { TinfoilAI } from "tinfoil";

const client = new TinfoilAI({
  apiKey: process.env.OBLYX_API_KEY,
  baseURL: "https://oblyx.app/sealed/v1/",
  attestationBundleURL: "https://oblyx.app/sealed",
});

const r = await client.chat.completions.create({
  model: "deepseek-v4-1-flash",
  messages: [{ role: "user", content: "Draft a short note to my doctor about recurring headaches." }],
});
console.log(r.choices[0].message.content);
