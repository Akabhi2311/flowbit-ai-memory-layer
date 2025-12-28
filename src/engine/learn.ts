import { HumanCorrection } from "../types";
import { updateMemory } from "../memory/memoryEngine";

export function learn(correction: HumanCorrection) {
  correction.corrections.forEach(c => {
    updateMemory({
      vendor: correction.vendor,
      field: c.field,
      learnedValue: c.to,
      confidence: 0.6,
      timesApplied: 1,
      lastUpdated: Date.now(),
      type: "correction",
    });
  });
}
