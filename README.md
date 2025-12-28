# Flowbit AI Memory Layer Assignment

## Overview
This project implements a production-style **AI Memory Layer** for invoice processing.  
Instead of only extracting fields, it **learns from human corrections**, builds vendor intelligence, improves confidence over time, detects duplicate risks, and makes explainable approval decisions.

The system demonstrates:
- Vendor-level learning
- Correction learning
- Smart decision AI
- Confidence evolution & decay
- Duplicate detection
- Persistent auditability

---

## 🚀 Core Capabilities

### 🧠 Memory Engine
The system continuously learns from human corrections:
- Stores vendor behavior
- Reinforces confidence when reused
- Penalizes wrong learning
- Confidence decay prevents stale rules from staying trusted
- Persistent storage in: src/memory/memoryStore.json



---

## 🤖 Decision Intelligence
Final approval logic uses weighted scoring:

- Extractor confidence
- Memory confidence
- Risk penalties
- Duplicate suspicion

### Decision Thresholds
| Confidence Score | Decision |
|------------------|---------|
≥ 0.80 | Auto-Approve |
0.60 – 0.79 | Auto-Correct but cautious |
< 0.60 | Human Review |

---

## 🔍 Duplicate Detection
Invoices are flagged if:
- Same vendor + same invoice number
- Same vendor + similar gross total
- Same vendor + very close dates

Result shown in: duplicateSuspected: true / false

---

## 📦 Data Used
Input datasets (provided):

src/data/invoices.json
src/data/purchase_orders.json
src/data/delivery_notes.json
src/data/human_corrections.json


---

## 📥 Output & Logging

### 1️⃣ Console Output
Each run prints:
- invoiceId  
- vendor  
- normalized fields  
- applied corrections  
- confidence score  
- duplicate flag  

---

### 2️⃣ AI Learned Memory (Persistent)
Stored here:
src/memory/memoryStore.json


---

### 3️⃣ Run Result Logs
After every execution:

logs/results.json → Full structured results of latest run
logs/audit.log → Append-only historical decision log



This demonstrates **auditability and governance**.

---

## 🎯 Expected Behavior

### First Run
- System detects inconsistencies
- Sends many invoices for review
- Applies human corrections
- Builds memory knowledge

### Second Run
- System recalls memory
- Automatically applies corrections
- Fewer human reviews
- Higher confidence scores
- Better automation

---

## 📝 Example Learning Demonstrated
✔ Supplier GmbH  
Learns:
- Service Date inference
- PO inference mapping  

✔ Parts AG  
Learns:
- VAT inclusive total correction
- Missing currency recovery  

✔ Freight & Co  
Learns:
- Discount understanding (Skonto)
- Freight SKU normalization  

---

## ▶️ How to Run

Install dependencies
 - npm install
 
Run:
 - npm start


---

## 🏁 Result
This project goes beyond extraction.  
It demonstrates a **real, enterprise-ready AI memory system** that learns, explains decisions, manages risk, and reduces human effort over time.
