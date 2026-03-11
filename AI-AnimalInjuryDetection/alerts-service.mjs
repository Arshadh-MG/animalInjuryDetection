import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const PORT = Number.parseInt(process.env.ALERTS_PORT || "5050", 10);
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/";
const DB_NAME = process.env.MONGO_DB || "animaldetection";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const client = new MongoClient(MONGO_URL, { ignoreUndefined: true });
let ready = false;
let alertsCol = null;

async function getCollection() {
  if (!ready) {
    await client.connect();
    const db = client.db(DB_NAME);
    alertsCol = db.collection("alerts");
    await alertsCol.createIndex({ alert_id: 1 }, { unique: true });
    await alertsCol.createIndex({ createdAt: -1 });
    ready = true;
  }
  return alertsCol;
}

app.get("/health", async (_req, res) => {
  try {
    const col = await getCollection();
    await col.estimatedDocumentCount();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: e?.message || "health check failed" });
  }
});

app.post("/alerts/bulk", async (req, res) => {
  try {
    const incoming = Array.isArray(req.body?.alerts) ? req.body.alerts : [];
    if (!incoming.length) return res.status(400).json({ error: "No alerts provided" });

    const col = await getCollection();

    const ops = incoming
      .filter((a) => a && typeof a === "object" && typeof a.alert_id === "string" && a.alert_id.trim())
      .map((a) => {
        const doc = { ...a, createdAt: new Date() };
        return {
          updateOne: {
            filter: { alert_id: doc.alert_id },
            update: { $setOnInsert: doc },
            upsert: true,
          },
        };
      });

    if (!ops.length) return res.status(400).json({ error: "No valid alerts provided" });

    const result = await col.bulkWrite(ops, { ordered: false });
    res.json({ inserted: result.upsertedCount || 0 });
  } catch (e) {
    res.status(500).json({ error: e?.message || "Failed to store alerts" });
  }
});

app.get("/alerts/recent", async (req, res) => {
  try {
    const limit = Math.min(200, Math.max(1, Number.parseInt(req.query.limit || "50", 10) || 50));
    const col = await getCollection();
    const docs = await col.find({}).sort({ createdAt: -1 }).limit(limit).toArray();
    res.json(docs);
  } catch (e) {
    res.status(500).json({ error: e?.message || "Failed to load alerts" });
  }
});

app.listen(PORT, () => {
  console.log(`Alerts service running on http://localhost:${PORT}`);
  console.log(`Mongo URL: ${MONGO_URL} (db: ${DB_NAME})`);
});
