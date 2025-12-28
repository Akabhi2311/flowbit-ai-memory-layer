import { Invoice } from "../types";

/**
 * Duplicate detection
 */
function isPossibleDuplicate(invoice: Invoice, allInvoices: Invoice[]): boolean {
  return allInvoices.some(other =>
    other.invoiceId !== invoice.invoiceId &&
    other.vendor === invoice.vendor &&
    (
      other.fields.invoiceNumber === invoice.fields.invoiceNumber ||
      (other.fields.grossTotal &&
       invoice.fields.grossTotal &&
       Math.abs(other.fields.grossTotal - invoice.fields.grossTotal) <= 5) ||
      other.fields.invoiceDate === invoice.fields.invoiceDate
    )
  );
}

/**
 * Decision Engine
 */
export function decide(
  invoice: Invoice,
  appliedCorrections: any[],
  allInvoices: Invoice[]
) {
  const extractorConfidence = invoice.confidence ?? 0.5;

  const memoryConfidence = appliedCorrections.length
    ? appliedCorrections.reduce(
        (a: number, b: any) => a + (b.memoryConfidence ?? 0.6),
        0
      ) / appliedCorrections.length
    : 0.5;

  let riskPenalty = 0;

  // Missing key fields = risk
  if (!invoice.fields.currency) riskPenalty += 0.1;
  if (!invoice.fields.poNumber) riskPenalty += 0.1;
  if (!invoice.fields.serviceDate) riskPenalty += 0.05;

  // Duplicate suspicion = big risk
  const duplicate = isPossibleDuplicate(invoice, allInvoices);
  if (duplicate) riskPenalty += 0.3;

  // Final weighted score
  const score =
    (0.4 * extractorConfidence) +
    (0.4 * memoryConfidence) -
    (0.2 * riskPenalty);

  let requiresHumanReview = false;

  if (score >= 0.8) {
    requiresHumanReview = false; // Fully auto-approve
  } else if (score >= 0.6) {
    requiresHumanReview = false; // Auto-correct but lower trust
  } else {
    requiresHumanReview = true;
  }

  return {
    requiresHumanReview,
    confidenceScore: Number(score.toFixed(2)),
    duplicateSuspected: duplicate
  };
}
