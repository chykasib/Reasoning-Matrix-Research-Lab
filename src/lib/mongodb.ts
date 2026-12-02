import mongoose from "mongoose";

type Cache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  failedAt: number;
};

const g = globalThis as unknown as {
  _mongoose?: Cache;
};

const cached: Cache = (g._mongoose ??= {
  conn: null,
  promise: null,
  failedAt: 0,
});

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (Date.now() - cached.failedAt < 30_000) {
    throw new Error("Database is unreachable. Retry shortly.");
  }

  cached.promise ??= mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 5000,
    })
    .catch((err) => {
      cached.promise = null;
      cached.failedAt = Date.now();

      throw err;
    });

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
}
