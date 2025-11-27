import { OllamaEmbeddingFunction } from "@chroma-core/ollama";
import { ChromaClient } from "chromadb";

const client = new ChromaClient();
const WORDS_COLLECTION_NAME = "words";
export const embedder = new OllamaEmbeddingFunction({
  model: "embeddinggemma",
});

export async function getWordsCollection() {
  return await client.getOrCreateCollection({
    name: WORDS_COLLECTION_NAME,
    embeddingFunction: embedder,
  });
}

export async function clearWordsCollection() {
  await client.deleteCollection({ name: WORDS_COLLECTION_NAME });
}
