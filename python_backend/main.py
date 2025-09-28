from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class PredictRequest(BaseModel):
    material: str
    raw_share: Optional[float] = 60.0
    recycled_share: Optional[float] = 40.0
    energy_source: Optional[str] = "grid"

@app.get('/health')
async def health():
    return {"status": "ok", "service": "python_backend"}

@app.post('/predict')
async def predict(req: PredictRequest):
    # Simple mock prediction logic for demo purposes
    # Returns some fake indicators
    raw = req.raw_share or 0
    recycled = req.recycled_share or 0
    ghg_per_unit = 10 * (1 - recycled/100) + (req.energy_source == 'renewable') * -2
    energy_per_unit = 5 * (raw/100) + 2 * (recycled/100)
    return {
        "material": req.material,
        "ghg_estimate": round(ghg_per_unit * (raw + recycled) / 100, 2),
        "energy_estimate": round(energy_per_unit, 2),
        "notes": "Mock prediction — integrate real ML model for production"
    }
