// Fills an EMPTY database with the placeholder content. Safe to run again: it never overwrites existing data.
//   npm run seed
import mongoose from "mongoose";
import { connectDB } from "../src/lib/mongodb";
import { getModel } from "../src/lib/models";
import { resources } from "../src/lib/resources";
import { defaults } from "../src/data/defaults";

async function main() {
  await connectDB();
  for (const r of Object.values(resources)) {
    if (r.readOnly) continue;
    const Model = getModel(r.key);
    const data = defaults[r.key];
    if (r.singleton) {
      if (await Model.findOne()) { console.log(`skip   ${r.key} (already has data)`); continue; }
      await Model.create(data);
      console.log(`seeded ${r.key}`);
    } else {
      if ((await Model.estimatedDocumentCount()) > 0) { console.log(`skip   ${r.key} (already has data)`); continue; }
      await Model.insertMany(data as Record<string, unknown>[]);
      console.log(`seeded ${r.key} (${(data as unknown[]).length})`);
    }
  }
  await mongoose.disconnect();
}

main().catch((err) => { console.error(err); process.exit(1); });
