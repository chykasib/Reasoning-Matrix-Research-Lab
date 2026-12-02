import mongoose from "mongoose";
try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 8000,
  });
  console.log("CONNECTED");
} catch (e) {
  console.log("FAILED:", e.message);
} finally {
  await mongoose.disconnect();
}
