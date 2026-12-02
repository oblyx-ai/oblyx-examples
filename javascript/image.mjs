// Make an image and save it as image.png. Uses the first image model unless OBLYX_IMAGE_MODEL is set.
import OpenAI from "openai";
import { writeFile } from "node:fs/promises";

const client = new OpenAI({ baseURL: "https://oblyx.app/v1", apiKey: process.env.OBLYX_API_KEY });

let model = process.env.OBLYX_IMAGE_MODEL;
if (!model) model = (await client.models.list()).data.find((m) => m.kind === "image").id;

const r = await client.chat.completions.create({
  model,
  messages: [{ role: "user", content: "a pixel-art fox under a full moon" }],
});

// The image comes back as a base64 data URL in choices[0].message.images
const first = r.choices[0].message.images[0];
const url = typeof first === "string" ? first : first.image_url.url;
await writeFile("image.png", Buffer.from(url.split(",")[1], "base64"));
console.log(`saved image.png (${model})`);
