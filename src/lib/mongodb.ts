import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
}

// 개발 중 핫 리로드에서 연결이 계속 늘어나지 않도록 전역에 캐시
const globalForMongo = globalThis as unknown as {
  mongoClient?: Promise<MongoClient>;
};

export const clientPromise: Promise<MongoClient> =
  globalForMongo.mongoClient ?? new MongoClient(uri).connect();

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = clientPromise;
}

export type ClickDoc = { _id: string; count: number };

export async function getClicksCollection() {
  const client = await clientPromise;
  return client.db().collection<ClickDoc>("clicks");
}
