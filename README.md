<div align="center">

# ShelfGuard AI

### Know your stock. Protect your margins.

**Mobile-first retail intelligence and loss prevention for kirana stores and small retailers**

[![Live Prototype](https://img.shields.io/badge/Live_Prototype-Vercel-2563EB?style=for-the-badge&logo=vercel)](https://shelfguard-ai-parthbhoi1476-1566.vercel.app/)
[![Demo Video](https://img.shields.io/badge/Watch_Demo-45_sec-0EA5E9?style=for-the-badge)](https://shelfguard-ai-parthbhoi1476-1566.vercel.app/demo.html)
[![Stage](https://img.shields.io/badge/Stage-Round_1_Concept-64748B?style=for-the-badge)](#prototype-scope)

**Team Vertex Victors | iQOO Builders Cup 2026 | FinTech and Commerce**

</div>

## Overview

ShelfGuard AI is a mobile-first retail intelligence concept designed to help small retailers maintain accurate stock records, review near-expiry batches, recognize low-stock items and identify the recorded value of stock at risk. It combines a phone-centric capture workflow with accessible, actionable retail insights.

## Problem Statement

Kirana stores and independent retailers often manage stock manually. Unnoticed expiry dates, incomplete records, stock shortages and slow-moving products can cause wastage and avoidable financial losses. Complex inventory tools may create additional cost and adoption barriers.

ShelfGuard AI proposes a smartphone-based assistant that simplifies recording, verification and prioritization of inventory data without requiring dedicated scanning hardware.

## Features

| Feature | Current concept status |
|---|---|
| Responsive navy-blue interface | Implemented |
| Camera photo capture / upload and local preview | Implemented (browser/device dependent) |
| Sample label extraction | Simulated, clearly labeled |
| Batch confirmation and inventory management | Implemented |
| Expiry and low-stock alerts | Implemented, rule-based |
| Stock value and risk calculations | Implemented |
| English, Hindi and Marathi voice summaries | Browser speech synthesis; voice support may vary |
| CSV export | Implemented |
| Local data storage | Implemented using browser localStorage |
| Native offline OCR and barcode recognition | Planned Android prototype |
| Advanced AI recommendations and predictive analytics | Planned |

## Workflow

1. Open Product Capture and capture a photo or try the sample label.
2. Confirm the product name, batch, quantity, unit price and expiry date.
3. Save the batch to local inventory.
4. Review alerts and retail insights.
5. Export the stock records as CSV if needed.

## Technology Stack

**Current web concept:** HTML5, CSS3, vanilla JavaScript, browser File API, localStorage, Speech Synthesis API and Vercel.

**Planned native Android build:** CameraX, ML Kit on-device OCR and barcode scanning, Room database, WorkManager reminders, and optional AI-assisted explanations.

## Run Locally

```bash
git clone https://github.com/parthbhoi1476/ShelfGuard-AI.git
cd ShelfGuard-AI
python -m http.server 8080
```

Open `http://localhost:8080` in a browser. Camera capture and available voices depend on the device and browser. The concept also works directly by opening `index.html`.

To run the core stock logic smoke test (Node.js):

```bash
node tests/stock.test.js
```

## Repository Structure

```text
ShelfGuard-AI/
├── index.html                           # Interactive mobile-first concept
├── demo.html                            # Demo video landing page
├── demo.mp4                             # 45-second concept walkthrough
├── docs/
│   └── ShelfGuard_AI_Idea_Deck.pdf        # Idea proposal
├── tests/
│   └── stock.test.js                    # Stock workflow smoke test
└── README.md
```

## Team Vertex Victors

| Member | Role |
|---|---|
| **[Parth Bhoi](https://github.com/parthbhoi1476)** | **Team Leader** |
| **[Lokesh Magare](https://github.com/lokeshm2845)** | Team Member |

## Prototype Scope

This repository contains an idea-stage interactive web concept, not a production-ready native Android application. The sample label extraction is simulated; the inventory, expiry rules and local stock calculations are functional. The native Android AI implementation is proposed for a subsequent prototype round. No real-world performance or financial savings are claimed.

---

Developed for the **iQOO Builders Cup 2026 — FinTech and Commerce** track.
