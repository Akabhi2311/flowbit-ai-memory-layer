import { Invoice, MemoryRecord } from "../types";

export function applyMemory(invoice: Invoice, memories: MemoryRecord[]) {
  const applied: any[] = [];

  for (const m of memories) {
    if (m.confidence < 0.7) continue;

    if (m.field === "serviceDate" && !invoice.fields.serviceDate) {
      invoice.fields.serviceDate = m.learnedValue;
      applied.push({
        field: "serviceDate",
        value: m.learnedValue,
        reason: "Learned vendor service date pattern",
        memoryConfidence: m.confidence
      });
    }

    if (m.field === "poNumber" && !invoice.fields.poNumber) {
      invoice.fields.poNumber = m.learnedValue;
      applied.push({
        field: "poNumber",
        value: m.learnedValue,
        reason: "PO inference learned",
        memoryConfidence: m.confidence
      });
    }

    if (m.field === "grossTotal") {
      invoice.fields.grossTotal = m.learnedValue;
      applied.push({
        field: "grossTotal",
        value: m.learnedValue,
        reason: "VAT correction learned",
        memoryConfidence: m.confidence
      });
    }

    if (m.field === "currency" && !invoice.fields.currency) {
      invoice.fields.currency = m.learnedValue;
      applied.push({
        field: "currency",
        value: m.learnedValue,
        reason: "Recovered currency from memory",
        memoryConfidence: m.confidence
      });
    }
  }

  return applied;
}
