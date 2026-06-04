import fs from "node:fs/promises";
import path from "node:path";

type StoredRecord = Record<string, unknown> & { createdAt: string };

const dataDir = path.join(process.cwd(), "data");

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

async function readJson<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(filePath: string, value: unknown) {
  await fs.writeFile(filePath, JSON.stringify(value, null, 2), "utf8");
}

export async function appendRecord<T extends StoredRecord>(
  fileName: string,
  record: Omit<T, "createdAt">,
) {
  await ensureDataDir();
  const filePath = path.join(dataDir, fileName);
  const records = await readJson<T[]>(filePath, []);
  records.push({ ...record, createdAt: new Date().toISOString() } as T);
  await writeJson(filePath, records);
  return records[records.length - 1];
}
