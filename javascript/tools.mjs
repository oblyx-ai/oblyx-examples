// Function calling, OpenAI format. The model asks for a tool, we run it, the model answers.
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "https://oblyx.app/v1", apiKey: process.env.OBLYX_API_KEY });
const model = process.env.OBLYX_MODEL ?? "openai/gpt-6-luna";

const tools = [{
  type: "function",
  function: {
    name: "get_weather",
    description: "Current weather for a city",
    parameters: { type: "object", properties: { city: { type: "string" } }, required: ["city"] },
  },
}];
const getWeather = ({ city }) => ({ city, temp_c: 31, sky: "light rain" }); // stand-in for a real weather API

const messages = [{ role: "user", content: "Do I need an umbrella in Jakarta right now?" }];
let r = await client.chat.completions.create({ model, messages, tools });
const msg = r.choices[0].message;

if (msg.tool_calls?.length) {
  messages.push(msg);
  for (const call of msg.tool_calls) {
    const result = getWeather(JSON.parse(call.function.arguments));
    messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
  }
  r = await client.chat.completions.create({ model, messages, tools });
}
console.log(r.choices[0].message.content);
