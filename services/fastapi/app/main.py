from datetime import datetime, timezone
import platform

from fastapi import FastAPI

app = FastAPI(
    title="Distributed Compute FastAPI Service",
    version="0.1.0",
    docs_url=None,
    redoc_url=None,
)


@app.get("/api/fastapi/health", tags=["health"])
async def health() -> dict[str, str]:
    return {
        "service": "fastapi",
        "runtime": platform.python_version(),
        "status": "ok",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/fastapi/compute", tags=["compute"])
def compute() -> dict[str, int | str]:
    checksum = 0
    for number in range(100_000):
        checksum = (checksum + ((number * 17) % 997)) % 1_000_003
    return {
        "service": "fastapi",
        "status": "ok",
        "iterations": 100_000,
        "checksum": checksum,
    }
