import { clearWordsCollection, getWordsCollection } from "@/libs/chroma";
import { readFileSync } from "fs";
import { resolve } from "path";

const BATCH_SIZE = 100;

async function seed() {
  const wordsFolder = resolve(__dirname, "..", "words");
  const lexico = new Set(
    readFileSync(resolve(wordsFolder, "lexico.txt"), "utf-8")
      .split("\n")
      .filter(Boolean)
  );

  const negativas = new Set(
    readFileSync(resolve(wordsFolder, "negativas.txt"), "utf-8")
      .split("\n")
      .filter(Boolean)
  );

  const icf: Record<string, number> = Object.fromEntries(
    readFileSync(resolve(wordsFolder, "icf.txt"), "utf-8")
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line) => {
        const [palavra, icf] = line.split(",");
        return [palavra, Number(icf)];
      })
  );
  const palavras = Array.from(lexico);

  await clearWordsCollection();
  const collection = await getWordsCollection();

  // Processa em lotes para melhor performance
  for (let i = 0; i < palavras.length; i += BATCH_SIZE) {
    const batch = palavras.slice(i, i + BATCH_SIZE);
    await collection.add({
      documents: batch,
      ids: batch.map((_, idx) => (i + idx).toString()),
      metadatas: batch.map((word) => ({
        icf: icf[word],
        negativa: negativas.has(word),
      })),
    });
    console.log(
      `Added words ${i + 1}-${Math.min(i + BATCH_SIZE, palavras.length)}/${
        palavras.length
      } = ${((Math.min(i + BATCH_SIZE, palavras.length) / palavras.length) * 100).toFixed(2)}%`
    );
  }

  console.log("Seed completed!");
}

seed();
