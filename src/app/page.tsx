import { getWordsCollection } from "@/libs/chroma";
import { Suspense } from "react";

async function fetchData() {
  const collection = await getWordsCollection();
  const count = await collection.count();
  const randomId = Math.floor(Math.random() * count);
  // const {
  //   documents: [randomWord],
  // } = await collection.get({
  //   ids: [randomId.toString()],
  // });
  const randomWord = "pólen";
  if (!randomWord) {
    return "No words available.";
  }
  console.log("Random word:", randomWord);
  const {
    documents: [relatedWords],
  } = await collection.query({
    queryTexts: [randomWord],
    nResults: 10000,
    where: {
      $and: [{ negativa: false }, { icf: { $gte: 5 } }, { icf: { $lte: 15 } }],
    },
  });

  return relatedWords;
}

export default function Home() {
  return (
    <main className="flex flex-col">
      <div className="text-2xl">Meu Contexto</div>
      <div>Feito por Eduardo Dadalt</div>
      <Suspense fallback={<div>Loading form...</div>}>
        <FormGame />
      </Suspense>
    </main>
  );
}

async function FormGame() {
  const data = await fetchData();
  return (
    <div>
      Form Game
      <div>{JSON.stringify(data, null, 2)}</div>
    </div>
  );
}
