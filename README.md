# ShelfGuard AI

**Mobile inventory prototype for kirana stores**  
Team Vertex Victors · iQOO Builders Cup 2026 · FinTech and Commerce

[**Try ShelfGuard**](https://shelfguardai.vercel.app/) · [45-second walkthrough](https://shelfguardai.vercel.app/demo.html) · [Idea deck](docs/ShelfGuard_AI_Idea_Deck.pdf) · [Stock test](tests/stock.test.js)

A shopkeeper has 16 packets of biscuits worth ₹30 each, due to expire in three days. ShelfGuard flags the batch and shows **₹480 of stock to review**. That figure is the recorded value of the batch. Actual losses depend on what sells before expiry.

## Reproduce the example

1. Choose **Scan a product** and then **Try sample label**. The demo fills in a batch of chocolate biscuits using simulated label extraction.
2. Check the details and choose **Confirm and save to stock**. Open **Stock** to find the batch.
3. Open **Insights** to review stock value and alerts. Select **Read stock summary** to try the available voices.

The prototype stores batches in the current browser. Photo capture provides a local preview. **Automatic text recognition is planned** and the sample button always fills the same example.

## How alerts work

| Rule | Result |
| --- | --- |
| Expiry is within seven days or has passed | The batch appears in the expiry list. The status distinguishes expired stock from stock due today. |
| Quantity is five units or fewer | The batch counts as low stock. |
| Quantity × recorded unit price | The batch contributes this amount to total stock value. |

The [JavaScript in the app](index.html) calculates these values locally. The [smoke test](tests/stock.test.js) exercises sample capture, saving, the inventory list, expiry alerts and a write to simulated browser storage.

## Prototype scope

| Feature | Current concept status |
|---|---|
| Responsive navy-blue interface | Implemented |
| Camera photo capture / upload and local preview | Implemented (browser/device dependent) |
| Sample label extraction | Simulated, clearly labeled |
| Batch confirmation and inventory management | Implemented |
| Expiry and low-stock alerts | Implemented, rule-based |
| Stock value and risk calculations | Implemented |
| English, Hindi and Marathi voice summaries | Voice support depends on the browser |
| CSV export | Implemented |
| Local data storage | Implemented using browser localStorage |
| Native offline OCR and barcode recognition | Planned Android prototype |
| Advanced AI recommendations and predictive analytics | Planned |

## Technology Stack

**Web prototype** — HTML5, CSS3, vanilla JavaScript, browser File API, localStorage, Speech Synthesis API and Vercel.

**Android roadmap** — CameraX, ML Kit on-device OCR and barcode scanning, Room database, WorkManager reminders, and optional AI-assisted explanations.

## Run Locally

```bash
git clone https://github.com/parthbhoi1476/ShelfGuard-AI.git
cd ShelfGuard-AI
python -m http.server 8080
```

Open `http://localhost:8080` in a browser. Camera capture and available voices depend on the device and browser. The concept also works directly by opening `index.html`.

Run the stock test with Node.js from the project root.

```bash
node tests/stock.test.js
```

## Team Vertex Victors

| Member | Role |
|---|---|
| **[Parth Bhoi](https://github.com/parthbhoi1476)** | **Team Leader** |
| **[Lokesh Magare](https://github.com/lokeshm2845)** | Team Member |
