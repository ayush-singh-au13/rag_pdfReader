import { AIMessageResponse } from "./src/llm.js"

const prompt = "What is carry forward leave policy of techsoft?"

const response = await AIMessageResponse(prompt);

console.log(response);