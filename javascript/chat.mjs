// Ask one question. Any chat model from /v1/models works.
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://oblyx.app/v1", apiKey: process.env.OBLYX_API_KEY });

const r = await client.chat.completions.create({
  model: process.env.OBLYX_MODEL ?? "anthropic/claude-haiku-5.5",
  messages: [
    { role: "system", content: "Answer in two sentences." },
    { role: "user", content: "What is a context window?" },
  ],
});
console.log(r.choices[0].message.content);
console.log(`\n${r.usage.prompt_tokens} in / ${r.usage.completion_tokens} out`);
