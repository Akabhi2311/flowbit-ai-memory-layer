import fs from "fs";
import path from "path";
import { MemoryRecord } from "../types";

const memoryPath = path.join(__dirname, "memoryStore.json");

export function loadMemory(): MemoryRecord[] {
  if (!fs.existsSync(memoryPath)) return [];

  let memory = JSON.parse(fs.readFileSync(memoryPath, "utf-8"));

  // Confidence decay (if not used for 14+ days)
  const now = Date.now();

  memory.forEach((m: MemoryRecord) => {
    const days = (now - m.lastUpdated) / (1000 * 60 * 60 * 24);
    if (days > 14) {
      m.confidence = Math.max(m.confidence - 0.05, 0.4);
    }
  });

  return memory;
}

export function saveMemory(data: MemoryRecord[]) {
  fs.writeFileSync(memoryPath, JSON.stringify(data, null, 2));
}

export function updateMemory(record: MemoryRecord) {
  let memory = loadMemory();

  const existing = memory.find(
    m =>
      m.vendor === record.vendor &&
      m.field === record.field
  );

  if (existing) {
    existing.confidence = Math.min(existing.confidence + 0.2, 1);
    existing.timesApplied++;
    existing.lastUpdated = Date.now();
  } else {
    record.confidence = 0.6;
    record.timesApplied = 1;
    record.lastUpdated = Date.now();
    memory.push(record);
  }

  saveMemory(memory);
}
