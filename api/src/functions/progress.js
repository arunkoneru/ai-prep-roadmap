// GET/PUT /api/progress: stores one JSON progress document per signed-in user in Azure Blob Storage.
// Only the GitHub login(s) listed in ALLOWED_GITHUB_USERS (comma separated) may read or write.
const { app } = require("@azure/functions");
const { BlobServiceClient } = require("@azure/storage-blob");

const CONTAINER = process.env.PROGRESS_CONTAINER || "progress";
const MAX_BYTES = 2 * 1024 * 1024;
let containerClient;

function getContainer() {
  if (!containerClient) {
    const conn = process.env.STORAGE_CONNECTION_STRING;
    if (!conn) throw new Error("STORAGE_CONNECTION_STRING is not set");
    containerClient = BlobServiceClient.fromConnectionString(conn).getContainerClient(CONTAINER);
  }
  return containerClient;
}

function principal(request) {
  const header = request.headers.get("x-ms-client-principal");
  if (!header) return null;
  try { return JSON.parse(Buffer.from(header, "base64").toString("utf8")); } catch { return null; }
}

function allowed(p) {
  if (!p || !p.userDetails) return false;
  const list = (process.env.ALLOWED_GITHUB_USERS || "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
  return list.length > 0 && p.identityProvider === "github" && list.includes(String(p.userDetails).toLowerCase());
}

async function streamToString(stream) {
  const chunks = [];
  for await (const c of stream) chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c));
  return Buffer.concat(chunks).toString("utf8");
}

app.http("progress", {
  methods: ["GET", "PUT"],
  authLevel: "anonymous",
  route: "progress",
  handler: async (request, context) => {
    const p = principal(request);
    if (!p) return { status: 401, jsonBody: { error: "Sign in required" } };
    if (!allowed(p)) return { status: 403, jsonBody: { error: "This account is not allowed" } };

    const blob = getContainer().getBlockBlobClient(`${p.userId}.json`);
    try {
      if (request.method === "GET") {
        if (!(await blob.exists())) return { status: 204 };
        const dl = await blob.download();
        return { status: 200, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: await streamToString(dl.readableStreamBody) };
      }
      const text = await request.text();
      if (Buffer.byteLength(text) > MAX_BYTES) return { status: 413, jsonBody: { error: "Too large" } };
      let data;
      try { data = JSON.parse(text); } catch { return { status: 400, jsonBody: { error: "Invalid JSON" } }; }
      if (!data || typeof data !== "object" || typeof data.updatedAt !== "number") return { status: 400, jsonBody: { error: "Missing updatedAt" } };
      await getContainer().createIfNotExists();
      await blob.upload(text, Buffer.byteLength(text), { blobHTTPHeaders: { blobContentType: "application/json" } });
      return { status: 200, jsonBody: { ok: true, updatedAt: data.updatedAt } };
    } catch (err) {
      context.error("progress error", err);
      return { status: 500, jsonBody: { error: "Storage error" } };
    }
  }
});
