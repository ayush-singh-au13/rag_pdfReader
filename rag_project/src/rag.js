import { AIMessageResponse } from "./llm.js";
import { getVectorStore } from "./pinecone.js";

const question = "About the notice period for the novabyte employee ?";

let vectorStoreInterface = await getVectorStore();

const result = await vectorStoreInterface.similaritySearch(question, 3);

const context = result.map((doc) => doc.pageContent).join("\n");

const prompt = `Answer the questions from only this context if the answer is not in the context just say "I don't know"
context:
${context}

question: 
${question}
`
const response = await AIMessageResponse(prompt);

console.log(response);