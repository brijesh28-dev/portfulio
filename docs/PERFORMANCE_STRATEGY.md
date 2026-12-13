# Performance Strategy & Measured Benchmarks

**Provisional Default Tier:** `high` (adaptive scaling via `FramePerformanceMonitor` with 90-frame hysteresis and 5s cooldown).

## Production Build Hardware Benchmarks (TASK 004)

- **Environment:** Production build (`vite preview`), Google Chrome `158.0.0.0`, `ANGLE (Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `1440x900`, `DPR 1`.
- **Hero (`layout-a`, `loop-a`, `hybrid`, `ultra`):**
  - Idle: `48 FPS` (mean `20.88ms`, `p50 20.5ms`, `p95 23.9ms`, heap `12.0 MB`)
  - Pointer + Raycast: `45 FPS` (mean `22.42ms`, `p50 20.4ms`, `p95 24.6ms`, heap `13.5 MB`)
  - Scroll Choreography: `47 FPS` (mean `21.47ms`, `p50 20.6ms`, `p95 25.2ms`, heap `12.0 MB`)
- **Loop × Material Matrix (`layout-b`, `ultra`, `DPR 1`):**
  - `loop-a` (`19,200` tris): `hybrid` `67 FPS` (`p50 15.9ms`, `p95 21.5ms`) | `glass` `49 FPS` (`p50 20.2ms`, `p95 61.8ms`)
  - `loop-b` (`19,200` tris): `hybrid` `66 FPS` (`p50 15.8ms`, `p95 18.9ms`) | `glass` `49 FPS` (`p50 19.3ms`, `p95 50.5ms`)
  - `loop-c` (`30,000` tris): `hybrid` `59 FPS` (`p50 16.9ms`, `p95 21.5ms`) | `glass` `50 FPS` (`p50 20.8ms`, `p95 63.8ms`)
- **Telemetry Accuracy Fix:** Sculpture triangle count (`19,200` / `30,000`) and draw calls (`1` / `2`) are reported directly from the sculpture mesh rather than overwritten by `EffectComposer` postprocessing passes.
