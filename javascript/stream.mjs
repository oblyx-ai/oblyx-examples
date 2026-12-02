// Stream the answer as it is written.
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://oblyx.app/v1", apiKey: process.env.OBLYX_API_KEY });

const stream = await client.chat.completions.create({
  model: process.env.OBLYX_MODEL ?? "google/gemini-3.8-flash",
  messages: [{ role: "user", content: "Write a four-line poem about privacy." }],
  stream: true,
});
for await (const chunk of stream) process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
process.stdout.write("\n");
