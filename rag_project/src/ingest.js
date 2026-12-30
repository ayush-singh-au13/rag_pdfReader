// this file will have the logic to read the pdf and create its vector embedding
import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import { PineconeStore } from "@langchain/pinecone";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import {pineconeIndex, embeddings, namespace} from "./pinecone.js"

/**
 * following are the steps to read the pdf, load its data and convert it into the vector embeddings
 */

const loader = new PDFLoader("data/company-policy.pdf");
const docs = await loader.load();


// instanciating the splitter object
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100
});

const chunks = await splitter.splitDocuments(docs);

// create embeddings and store in vector DB
await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex,
    namespace
});

console.log("All data has been stored in vector DB");