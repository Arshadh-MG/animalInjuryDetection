# React Frontend (Vite) — served by Flask

This React app builds directly into `finalProject/static/react/` and is served by the existing Flask routes (backend code unchanged).

## Build the frontend

```powershell
cd AI-AnimalInjuryDetection
npm install
npm run build
```

## Run with the Python backend

```powershell
cd finalProject
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements-full.txt
python app.py
```

Open `http://localhost:5000`.

## (Optional) MongoDB alert storage

React cannot connect directly to `mongodb://...` in the browser, so a small local Node service is included.

1) Start MongoDB (local)
2) Start the alerts service:

```powershell
cd AI-AnimalInjuryDetection
npm install
$env:MONGO_URL="mongodb://localhost:27017/"
$env:MONGO_DB="animaldetection"
npm run alerts:dev
```

3) In a new terminal, run React/Flask as usual and set:
- Create `AI-AnimalInjuryDetection/.env.local` with:

```env
VITE_ALERTS_SERVICE_URL=http://localhost:5050
```

Then rebuild (`npm run build`) so Flask serves the configured frontend.
