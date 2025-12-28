export interface Invoice {
  invoiceId: string;
  vendor: string;
  fields: any;
  confidence: number;
  rawText: string;
}

export interface HumanCorrection {
  invoiceId: string;
  vendor: string;
  corrections: {
    field: string;
    from: any;
    to: any;
    reason: string;
  }[];
  finalDecision: string;
}

export interface MemoryRecord {
  vendor: string;
  field: string;
  pattern?: string;
  learnedValue?: any;
  confidence: number;
  timesApplied: number;
  lastUpdated: number;
  type: "vendor" | "correction" | "resolution";
}
