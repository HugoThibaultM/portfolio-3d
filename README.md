# HUGO THIBAULT // PIT-WALL & DATA OS (`v4.0`)

Interactive 3D Motorsport Telemetry & Real-Time Data Engineering Portfolio — built with **Next.js**, **TypeScript**, **Three.js / React Three Fiber**, **Custom GLSL Shaders**, **Lenis**, **GSAP**, and **Trilingual (`ES` / `EN` / `FR`) Architecture**.

## Architecture Stack
- **Creative Direction:** `AERO WIND-TUNNEL // PIT-WALL OS` (Carbon `#050608`, `Papaya Telemetry #FF5500`, `LiDAR Cyan #00F0FF`)
- **Trilingual Engine:** Instant hot-swap (`ES` | `EN` | `FR`) via Zustand without unmounting the WebGL context
- **Telemetry & Motion:** 60 Hz scroll physics (`km/h`, longitudinal `G-Force`, live `FPS`), Lenis smooth scroll + GSAP ScrollTrigger
- **3D Engine:** Three.js + React Three Fiber + Drei + Postprocessing + GPGPU Wind-Tunnel Shaders
- **Deployment:** Automated GitHub Actions static export (`output: 'export'`) & Vercel-ready

## Local Development
```bash
npm install
npm run dev
```
