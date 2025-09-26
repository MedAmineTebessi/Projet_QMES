const { OpenAI } = require("openai");

const DeepSeek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

module.exports = { DeepSeek };
