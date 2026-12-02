// No SDK, no dependencies: plain fetch with streaming. Works in Node 18+, Deno, Bun and browsers.
const BASE = process.env.OBLYX_BASE_URL ?? "https://oblyx.app";
const KEY = process.env.OBLYX_API_KEY;

const res = await fetch(`${BASE}/v1/chat/completions`, {
  method: "POST",
  headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    model: process.env.OBLYX_MODEL ?? "anthropic/claude-haiku-5.5",
    messages: [{ role: "user", content: "Three tips for writing clear commit messages." }],
    stream: true,
    oblyx_receipt: true, // Oblyx extra: the cost arrives as the last event
  }),
});
if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);

const decoder = new TextDecoder();
let buf = "", receipt = null;
for await (const part of res.body) {
  buf += decoder.decode(part, { stream: true });
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
    if (!line.startsWith("data:")) continue;
    const data = line.slice(5).trim();
    if (data === "[DONE]") continue;
    const obj = JSON.parse(data);
    if (obj.oblyx_receipt) { receipt = obj.oblyx_receipt; continue; }
    process.stdout.write(obj.choices?.[0]?.delta?.content ?? "");
  }
}
process.stdout.write("\n");
if (receipt) console.error(`▪ ${receipt.prompt_tokens} in / ${receipt.completion_tokens} out · $${Number(receipt.charged_usd).toFixed(5)}`);
