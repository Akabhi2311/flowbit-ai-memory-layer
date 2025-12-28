import invoicesData from "./data/invoices.json";
import correctionsData from "./data/human_corrections.json";

import { Invoice, HumanCorrection } from "./types";

import { recallMemory } from "./engine/recall";
import { applyMemory } from "./engine/apply";
import { decide } from "./engine/decide";
import { learn } from "./engine/learn";

import fs from "fs";
import path from "path";

const invoices = invoicesData as unknown as Invoice[];
const corrections = correctionsData as unknown as HumanCorrection[];

// ensure logs folder exists
const logsDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

function run() {
  const runResults: any[] = [];

  for (const invoice of invoices) {
    // 1️⃣ Recall Learned Memory
    const memories = recallMemory(invoice);

    // 2️⃣ Apply Learnings
    const appliedCorrections = applyMemory(invoice, memories);

    // 3️⃣ Decision Engine
    const decision = decide(invoice, appliedCorrections, invoices);

    // 4️⃣ Output Object
    const output = {
      invoiceId: invoice.invoiceId,
      vendor: invoice.vendor,
      normalizedInvoice: invoice.fields,
      proposedCorrections: appliedCorrections,
      requiresHumanReview: decision.requiresHumanReview,
      confidenceScore: decision.confidenceScore,
      duplicateSuspected: decision.duplicateSuspected,
      timestamp: new Date().toISOString()
    };

    // show on console
    console.log(output);

    // save to run memory
    runResults.push(output);

    // 5️⃣ Learning Phase (from human correction dataset)
    const humanCorrection = corrections.find(
      c => c.invoiceId === invoice.invoiceId
    );

    if (humanCorrection) {
      learn(humanCorrection);
    }

    // 6️⃣ Append to audit log
    fs.appendFileSync(
      path.join(logsDir, "audit.log"),
      JSON.stringify(output) + "\n"
    );
  }

  // 7️⃣ Save complete structured output
  fs.writeFileSync(
    path.join(logsDir, "results.json"),
    JSON.stringify(runResults, null, 2)
  );
}

run();
