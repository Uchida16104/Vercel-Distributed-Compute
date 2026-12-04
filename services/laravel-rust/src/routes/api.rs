use laravel::prelude::*;
use serde_json::json;

pub fn routes(route: &mut Router) {
    route.get(
        "/rust/health",
        async || Json(json!({
            "service": "laravel-rust",
            "status": "ok"
        })),
    );

    route.get("/rust/compute", async || {
        let checksum = (0_u64..100_000).fold(0_u64, |acc, n| {
            (acc + ((n * 17) % 997)) % 1_000_003
        });
        Json(json!({
            "service": "laravel-rust",
            "status": "ok",
            "iterations": 100_000,
            "checksum": checksum
        }))
    });
}
