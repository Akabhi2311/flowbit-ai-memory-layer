import { loadMemory } from "../memory/memoryEngine";
import { Invoice } from "../types";

export function recallMemory(invoice: Invoice) {
  const memory = loadMemory();

  return memory.filter(m => m.vendor === invoice.vendor);
}
