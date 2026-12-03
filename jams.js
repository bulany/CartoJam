window.CARTOJAM_DATA = {
  jams: [
    {
      id: "2026_10_22_french_departments",
      date: "2026-10-22",
      title: "The Human Topography of France",
      subtitle: "96 Metropolitan Departments & 13 Regions extruded in 3D by INSEE population",
      path: "./2026_10_22_french_departments/index.html",
      thumb: "./2026_10_22_french_departments/thumb.jpg",
      gif: "./2026_10_22_french_departments/preview.gif", // Uses thumb.jpg until preview.gif is added so hover never breaks!
      tags: ["Three.js", "MapLibre GL", "GeoJSON", "INSEE", "Offline-First"],
      stats: {
        human_min: 117.1,
        ai_min: 38.5,
        tokens: "72k+ (Argon) + 2x Max Pass (3.8 Flash)"
      },
      ai_log: {
        dayStart: "2026-10-22T13:50:00+02:00",
        dayEnd: "2026-10-22T17:40:00+02:00",
        events: [
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "13:58", end: "14:28", dur: "30m 09s", color: "#10b981", detail: "Voice spec: Shadertoy portfolio + 3D French departments" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "14:28", end: "14:29", dur: "48.2s (8,113 tok)", color: "#3b82f6", detail: "Turn 1: AI Studio prompt & repo blueprint" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "15:56", end: "16:16", dur: "19m 50s", color: "#10b981", detail: "Feedback, launched AI Studio Max Mode" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "16:02", end: "16:18", dur: "16m 33s", color: "#f59e0b", detail: "Pass 1: Built 3D map, GeoJSON bundle & UI" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "16:16", end: "16:17", dur: "33.3s (12,856 tok)", color: "#3b82f6", detail: "Turn 2: dir_tree.py script & Jekyll fix" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "16:18", end: "16:36", dur: "17m 25s", color: "#f59e0b", detail: "Pass 2: Auto-fixed container & verified" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "16:19", end: "16:34", dur: "15m 02s", color: "#10b981", detail: "Inspected repo tree & git setup" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "16:34", end: "16:35", dur: "48.8s (19,882 tok)", color: "#3b82f6", detail: "Turn 3: dir_tree v2 + git mv archive commands" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "16:37", end: "16:59", dur: "20m 39s", color: "#10b981", detail: "Tested 3D app offline & designed AI waterfall log" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "16:59", end: "17:01", dur: "1m 24.7s (31,355 tok)", color: "#3b82f6", detail: "Turn 4: Portfolio index.html & waterfall chart" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "17:03", end: "17:34", dur: "31m 26s", color: "#10b981", detail: "Deployed GitHub Pages, created thumb.jpg, emailed live link" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "17:34", end: "17:36", dur: "79.1 (40688 tok)", color: "#3b82f6", detail: "Turn 5: Finalized ai_log.json, fixed hover thumb & Next Thursday context" }
        ]
      }
    },
    {
      id: "2026_10_29_retro_flight_paths",
      date: "2026-10-29",
      title: "Retro Flight Paths",
      subtitle: "A retro-inspired 3D holographic flight path simulator with astronomical solar terminator & great-circle tracking",
      path: "./2026_10_29_retro_flight_paths/index.html",
      thumb: "./2026_10_29_retro_flight_paths/thumb.jpg",
      gif: "./2026_10_29_retro_flight_paths/preview.gif", // Uses thumb.jpg until preview.gif is added so hover never breaks!
      tags: ["Three.js", "CRT Shader", "Aviation", "Solar Terminator", "Offline-First", "No-Build"],
      stats: {
        human_min: 27.1,
        ai_min: 32.2,
        tokens: "26.3k+ (Flash Max & Argon) + 4x Passes (App Builder 3.8 Flash)"
      },
      ai_log: {
        dayStart: "2026-10-30T01:30:00+02:00",
        dayEnd: "2026-10-30T03:05:00+02:00",
        events: [
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "01:32", end: "01:43", dur: "11m 10s", color: "#10b981", detail: "Voice spec: WarGames WOPR 3D globe, EY426 route & CRT terminator" },
          { lane: "Gemini Flash Max", actor: "Gemini Flash Max", start: "01:43", end: "01:45", dur: "1m 52.1s (20,559 tok)", color: "#8b5cf6", detail: "Turn 1: Standalone single-file prototype (flash38.html)" },
          { lane: "Gemini Argon (Architect)", actor: "Gemini Argon", start: "01:48", end: "01:50", dur: "53.6s (5,794 tok)", color: "#3b82f6", detail: "Turn 2: Modular No-Build spec prompt for Google App Builder" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "02:00", end: "02:02", dur: "1m 11s", color: "#10b981", detail: "Pasted Argon spec to App Builder, logged initial telemetry" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "02:00", end: "02:12", dur: "12m 21s", color: "#f59e0b", detail: "Pass 1: Modular scaffolding (index, style, data, app)" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "02:13", end: "02:15", dur: "1m 50s", color: "#f59e0b", detail: "Pass 2: Self-correction run for detected build errors" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "02:18", end: "02:25", dur: "7m 28s", color: "#10b981", detail: "Voice feedback: Google Earth center-pivot controls, BA15 Kangaroo preset, speed presets, loop flight" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "02:26", end: "02:31", dur: "5m 25s", color: "#f59e0b", detail: "Pass 3: Camera pivot lock, BA15 default, 1x/600x/3600x speeds & loop animation" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "02:40", end: "02:45", dur: "5m 07s", color: "#10b981", detail: "Voice feedback: Clean grid, high-res contours, translucent ocean hollow globe, flash38.html toggle button" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "02:46", end: "02:56", dur: "10m 16s", color: "#f59e0b", detail: "Pass 4: Ocean transparency, vector contours, alternate view modal switch" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "02:58", end: "03:00", dur: "2m 21s", color: "#10b981", detail: "Final voice polish: Remove inland vector artifacts, strip sun reticle/yellow ring, smooth plane motion" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "03:00", end: "03:00", dur: "0s (Quota Reached)", color: "#ef4444", detail: "Pass 5: Cancelled due to quota limit reached" }
        ]
      }
    },
    {
      id: "2026_11_05_synth_departements",
      date: "2026-11-05",
      title: "Synth-Départements",
      subtitle: "Close Encounters 1977 Edition — Web Audio ARP-2500 synth cartography, 88-key chromatic spectrum & La Marseillaise sequencer",
      path: "./2026_11_05_synth_departements/index.html",
      thumb: "./2026_11_05_synth_departements/thumb.jpg",
      gif: "./2026_11_05_synth_departements/preview.gif", // Uses thumb.jpg until preview.gif is added so hover never breaks!
      tags: ["Web Audio API", "D3 / SVG", "Cartography", "Synthesizer", "Close Encounters", "Offline-First", "No-Build"],
      stats: {
        human_min: 31.2,
        ai_min: 27.2,
        tokens: "24.3k+ (Flash Max & 3.8 Flash) + 3x Passes (App Builder 3.8 Flash)"
      },
      ai_log: {
        dayStart: "2026-11-05T21:52:00+01:00",
        dayEnd: "2026-11-06T00:31:00+01:00",
        events: [
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "21:52", end: "22:06", dur: "14m 10s", color: "#10b981", detail: "Voice spec: Spielberg Close Encounters synth colors, 88-key chromatic + La Marseillaise mapping, ÎdF inset & tracker keyboard" },
          { lane: "Gemini Flash Max", actor: "Gemini Flash Max", start: "22:06", end: "22:07", dur: "26.2s (5,498 tok)", color: "#8b5cf6", detail: "Turn 1: Comprehensive No-Build architectural spec prompt for Google AI Studio App Builder" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "22:07", end: "22:19", dur: "12m 26s", color: "#f59e0b", detail: "Pass 1: Full scaffold generation (index, style, app, data, pure Web Audio ARP-2500 engine)" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "22:26", end: "22:27", dur: "0m 35s", color: "#10b981", detail: "Interim log & test verification of initial build output" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "22:28", end: "22:32", dur: "3m 23s", color: "#10b981", detail: "Voice feedback: Mothership motif intro trigger, halve default volume, synth controls drawer, ÎdF inset glow sync" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "22:34", end: "22:40", dur: "6m 19s", color: "#f59e0b", detail: "Pass 2: Close Encounters 5-note intro hook, ÎdF active state synchronization, collapsible drawer" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "22:41", end: "22:41", dur: "0m 15s", color: "#10b981", detail: "Log check on Pass 2 results" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "22:46", end: "22:54", dur: "7m 52s", color: "#10b981", detail: "Voice feedback: Overlay drawer, bottom transport HUD redesign (tempo, master vol @ 10%, synth button), stop at dept 99, mobile/tablet simplified mode" },
          { lane: "AI Studio Build (3.8 Flash)", actor: "Gemini 3.8 Flash", start: "22:55", end: "23:02", dur: "7m 10s", color: "#f59e0b", detail: "Pass 3: Transport line layout, 10% gain default, stop-on-end logic & responsive mobile strip-down" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "23:23", end: "23:23", dur: "13.6s (2,465 tok)", color: "#3b82f6", detail: "Prompt turn: Alignment bug fixes and CSS positioning pass" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "23:53", end: "23:53", dur: "11.2s (4,084 tok)", color: "#3b82f6", detail: "Prompt turn: Layout tuning and control alignment fixes" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "00:00", end: "00:00", dur: "9.5s (5,090 tok)", color: "#3b82f6", detail: "Prompt turn: Midnight edge-case cleanup & state polish" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "00:13", end: "00:13", dur: "9.0s (1,356 tok)", color: "#3b82f6", detail: "Prompt turn: Oscilloscope render pipeline & canvas sync fix" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "00:17", end: "00:17", dur: "5.6s (1,850 tok)", color: "#3b82f6", detail: "Prompt turn: Final oscilloscope waveform visual polish" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "00:25", end: "00:31", dur: "5m 12s", color: "#10b981", detail: "Final voice wrap-up: Session telemetry collation, jams.js registration & deploy prep" }
        ]
      }
    },
    {
      id: "2026_11_12_rendezvous_planner",
      date: "2026-11-12",
      title: "Rendezvous Travel Planner",
      subtitle: "Spatial-temporal journey scrubber, conversational multi-leg wizard, live timezone clocks & 2D D3 world map tracker",
      path: "./2026_11_12_rendezvous_planner/index.html",
      thumb: "./2026_11_12_rendezvous_planner/thumb.jpg",
      gif: "./2026_11_12_rendezvous_planner/preview.gif",
      tags: ["Cartography", "Timezone Scrubber", "D3 / SVG", "Offline-First", "No-Build", "Google Flights UX", "Great Circle"],
      stats: {
        human_min: 108.9,
        ai_min: 35.8,
        tokens: "29.4k+ (Flash Max & 3.8 Flash) + 3x Passes (AI Studio App Builder)"
      },
      ai_log: {
        dayStart: "2026-11-12T10:41:00+01:00",
        dayEnd: "2026-11-13T00:05:00+01:00",
        events: [
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "10:41", end: "10:57", dur: "15m 43s", color: "#10b981", detail: "Initial voice briefing: CartoJam rendezvous concept, two-party sync, Sydney/Lyon journey specs" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "10:57", end: "10:59", dur: "105s", color: "#8b5cf6", detail: "Turn 1: Initial architecture outline, state structures & coordinate interpolation methods" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "11:03", end: "11:27", dur: "23m 24s", color: "#10b981", detail: "Voice session: Refined constraints, 3-panel split (Three.js globe + dual MapLibre), offline-safe no-build guidelines" },
          { lane: "Gemini Flash Max", actor: "Gemini Flash Max", start: "11:27", end: "11:30", dur: "21.2s (9,346 tok)", color: "#8b5cf6", detail: "Prompt Turn: Generated CartoJam Max Mode prompt (Tri-panel 3D/2D sync, zero-build rules, hash export)" },
          { lane: "AI Studio Build", actor: "App Builder (Pass 1)", start: "11:32", end: "11:40", dur: "8m 18s", color: "#f59e0b", detail: "Pass 1: Core scaffold generation (3-panel Three.js/MapLibre split, timeline scrubber, baseline data.js)" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "17:02", end: "17:06", dur: "3m 30s", color: "#10b981", detail: "Voice review: Verification of Pass 1 build output & initial test observations" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "17:12", end: "17:12", dur: "17.9s", color: "#3b82f6", detail: "Interim turn: Diagnostic review & UI layout positioning audit" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "17:13", end: "17:30", dur: "16m 17s", color: "#10b981", detail: "Voice review & refactor prep: Testing card layouts, scrubber interaction & airport code lookups" },
          { lane: "Gemini 3.8 Flash", actor: "Gemini 3.8 Flash", start: "17:30", end: "17:30", dur: "19.4s (8,000 tok)", color: "#3b82f6", detail: "Prompt Turn: Pass 2 adjustments for timezone display and scrubber bar alignment" },
          { lane: "AI Studio Build", actor: "App Builder (Pass 2)", start: "17:35", end: "17:46", dur: "11m 32s", color: "#f59e0b", detail: "Pass 2: Refactoring cards, timezone badges, snap-to-live logic & scrubbing behavior" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "22:49", end: "23:34", dur: "44m 34s", color: "#10b981", detail: "Major voice pivot: Drop rendezvous/Bob complexity, pivot to single traveler wizard, Google Flight cards, D3 map toggle, French 24h clocks" },
          { lane: "Gemini Flash Max", actor: "Gemini Flash Max", start: "23:34", end: "23:35", dur: "28.2s (10,676 tok)", color: "#8b5cf6", detail: "Prompt Turn: Master Refactor Prompt (Single-traveler Travel Planner, sequential step wizard, dual-track scrubber, D3 SVG map)" },
          { lane: "AI Studio Build", actor: "App Builder (Pass 3)", start: "23:38", end: "23:52", dur: "14m 12s", color: "#f59e0b", detail: "Pass 3: Full single-traveler overhaul, auto-advancing wizard, dual-view toggle, auto-scroll itinerary cards & D3 world map" },
          { lane: "Human (Voice Spec & Test)", actor: "Bulany", start: "00:00", end: "00:05", dur: "5m 19s", color: "#10b981", detail: "Voice wrap-up: Final session timing reconciliation, stats collation & jams.js registration" }
        ]
      }
    },
    {
      id: "2026_11_19_inverted_world",
      date: "2026-11-19",
      title: "Inverted World Oscilloscope Globe",
      subtitle: "Dual latitude-mirrored globe comparison laboratory with spherical land masks, bloom scanline reveals, independent continent twisting & interactive overlays",
      path: "./2026_11_19_inverted_world/index.html",
      thumb: "./2026_11_19_inverted_world/thumb.jpg",
      gif: "./2026_11_19_inverted_world/preview.gif",
      tags: [
        "Cartography",
        "Three.js",
        "WebGL / GLSL Shaders",
        "Bloom / Oscilloscope",
        "Earcut / Spherical Geometry",
        "Interactive Globe",
        "Comparative Geography"
      ],
      stats: {
        human_min: 68.5,
        ai_min: 6.2,
        tokens: "106.3k tokens (Turns 1–5; Turn 1 Gemini 3.8 Flash, Turns 2–5 Gemini Argon)"
      },
      ai_log: {
        dayStart: "2026-11-19T23:27:00+00:00",
        dayEnd: "2026-11-20T01:33:00+00:00",
        events: [
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "23:27",
            end: "23:41",
            dur: "11m 39s",
            color: "#10b981",
            detail: "Turn 1 Briefing: Strip CRT glitch/telemetry/auto-drift, establish baseline 4 view modes, viewport framing & input controls"
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "23:41",
            end: "23:42",
            dur: "40s (12,125 tok)",
            color: "#8b5cf6",
            detail: "Turn 1: Initial codebase refactor, clean UI hierarchy, and base oscilloscope shaders"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "23:44",
            end: "23:54",
            dur: "9m 26s",
            color: "#10b981",
            detail: "Turn 2 Review: Flat polygon chord clipping fix request, dual latitude-inversion architecture (lat -> -lat), trackball MOVE modes & N-S snap lock"
          },
          {
            lane: "Gemini Argon",
            actor: "Gemini Argon",
            start: "23:54",
            end: "23:55",
            dur: "52s (13,329 tok)",
            color: "#3b82f6",
            detail: "Turn 2: Normal-dot-view attenuation shader, dual-pivot trackball, MOVE toggle (Base/Mirror/Both), and snap lock"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "23:59",
            end: "00:12",
            dur: "12m 10s",
            color: "#10b981",
            detail: "Turn 3 Review: Land-mask request for opaque back-facing continents, earcut spherical tessellation, Archive theme default, and continent twist controls"
          },
          {
            lane: "Gemini Argon",
            actor: "Gemini Argon",
            start: "00:12",
            end: "00:13",
            dur: "82s (19,864 tok)",
            color: "#3b82f6",
            detail: "Turn 3: Earcut + recursive subdivision spherical land-mask (r=0.994), Archive colorways, dynamic UI badges, twist buttons (↺/↻) & Upright North"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "00:17",
            end: "00:30",
            dur: "13m 26s",
            color: "#10b981",
            detail: "Turn 4 Review: Opposite-direction reveals (T->B Base, B->T Mirror), reorder view modes (Land-Mask #1), turntable pole-locking vs. Shift/Right-click twist drag"
          },
          {
            lane: "Gemini Argon",
            actor: "Gemini Argon",
            start: "00:30",
            end: "00:32",
            dur: "87s (23,648 tok)",
            color: "#3b82f6",
            detail: "Turn 4: Bidirectional GLSL scan reveals, reordered modes, polar-locked turntable rotation with modifier-based continent twisting"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "00:53",
            end: "01:15",
            dur: "21m 41s",
            color: "#10b981",
            detail: "Turn 5 Review: MOVE: BOTH LOCKED default, color-matched action controls, smooth quaternion slerp tweening (0.65s), Timor/Australia centering & 5-stage choreographed reveal tour"
          },
          {
            lane: "Gemini Argon",
            actor: "Gemini Argon",
            start: "01:15",
            end: "01:17",
            dur: "103.8s (27,344 tok)",
            color: "#3b82f6",
            detail: "Turn 5: Dynamic color state sync, cubic ease-out slerpQuaternions, Australia 132°E framing, 5-stage automated tour with instant user pointer takeover"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "01:29",
            end: "01:33",
            dur: "3m 21s",
            color: "#10b981",
            detail: "Wrap-up: Assets verification (thumb.jpg, preview.gif), session timing collation & jams.js tile registration"
          }
        ]
      }
    },
    {
      id: "2026_11_26_lyon_tcl",
      date: "2026-11-26",
      title: "Lyon SYTRAL/TCL Transit Cartography",
      subtitle: "Zero-dependency 2D Canvas stream ingest, Swiss modernist architectural palette, predictive route search, contextual line isolation & auto-splat animation across 9,778 transit stops",
      path: "./2026_11_26_lyon_tcl/index.html",
      thumb: "./2026_11_26_lyon_tcl/thumb.jpg",
      gif: "./2026_11_26_lyon_tcl/preview.gif",
      tags: [
        "Cartography",
        "HTML5 Canvas",
        "Zero-Dependency",
        "Stream Ingest",
        "Public Transit / GTFS",
        "Predictive Search",
        "Network Topology",
        "Data Visualization"
      ],
      stats: {
        human_min: 44.9,
        ai_min: 4.7,
        tokens: "95.4k tokens (Turns 1–4; Gemini 3.8 Flash)"
      },
      ai_log: {
        dayStart: "2026-11-26T18:14:00+00:00",
        dayEnd: "2026-11-26T22:40:00+00:00",
        events: [
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "18:14",
            end: "18:19",
            dur: "3m 38s",
            color: "#10b981",
            detail: "Turn 1 Briefing: Zero-dependency ingest of 8.5MB GeoJSON, stream progress loader, local file drag-drop, initial analytics & Retina Canvas scatter plot"
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "18:19",
            end: "18:20",
            dur: "41.0s (8,653 tok)",
            color: "#8b5cf6",
            detail: "Turn 1: ReadableStream loader bar, fallback drag-and-drop, bounding box analytics, lat-corrected equirectangular Canvas & hover tooltips"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "21:12",
            end: "21:30",
            dur: "18m 4s",
            color: "#10b981",
            detail: "Turn 2 Review: Clarify PMR & route suffixes (:A/:R), elevate canvas to hero stage, add pinch/pan controls, graticules, predictive search & sequential splat engine"
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "21:30",
            end: "21:31",
            dur: "80.8s (23,719 tok)",
            color: "#8b5cf6",
            detail: "Turn 2: Top hero canvas, touch/trackpad navigation, decimal graticule grid, client-side autocomplete, fare zone filter & multi-mode splat engine with HUD ticker"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "21:53",
            end: "22:04",
            dur: "10m 55s",
            color: "#10b981",
            detail: "Turn 3 Review: Maximize stage to 100vh full-screen, replace binary PMR with line-derived golden-ratio hues, add camera tweening, coordinate dock & smart search routing"
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "22:04",
            end: "22:06",
            dur: "72.8s (36,623 tok)",
            color: "#8b5cf6",
            detail: "Turn 3: Edge-to-edge canvas, golden-ratio HSL spectrum, cubic ease-out camera gliding, floating coordinate pill, smart numeric/text query routing & refined glass controls"
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "22:25",
            end: "22:38",
            dur: "12m 38s",
            color: "#10b981",
            detail: "Turn 4 Review: Architectural modernist palette shift, auto-splat bloom on load, live header counter, stop/line network isolation dimming & color-matched line badge pills"
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "22:38",
            end: "22:40",
            dur: "87.4s (26,415 tok)",
            color: "#8b5cf6",
            detail: "Turn 4: Modernist editorial palette (teals/rusts/ochres), auto-splat on ingest, live stop count header ticker, contextual network dimming & dual route search with colored line chips"
          }
        ]
      }
    },
    {
      id: "2026_12_03_lyon_json",
      date: "2026-12-03",
      title: "Lyon SYTRAL/TCL Transit Map & Network Explorer",
      subtitle: "High-performance Leaflet canvas rendering across ~9.8k stops with dynamic fare-zone filtering, metadata-driven corridor search, and ESRI Dark Canvas integration",
      path: "./2026_12_03_lyon_json/index.html",
      thumb: "./2026_12_03_lyon_json/thumb.jpg",
      gif: "./2026_12_03_lyon_json/preview.gif",
      tags: [
        "Cartography",
        "Leaflet.js",
        "HTML5 Canvas",
        "Public Transit / GTFS",
        "DataGrandLyon",
        "Client-Side Profiling",
        "Spatial Indexing",
        "Dynamic Filtering"
      ],
      stats: {
        human_min: 21.3,
        ai_min: 2.5,
        tokens: "20.8k tokens (Turns 1–5; Gemini 3.8 Flash)"
      },
      ai_log: {
        dayStart: "2026-12-03T16:22:00+00:00",
        dayEnd: "2026-12-03T17:50:00+00:00",
        events: [
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "16:22",
            end: "16:25",
            dur: "3m 14s",
            color: "#10b981",
            detail: "Turn 1 Briefing: Spec'd single-file zero-config map prototype (`index.html` + JSON) targeting Grand Lyon open data and evaluated Simon Willison's Datasette for frontend browser data exploration."
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "16:25",
            end: "16:26",
            dur: "15.3s (1,715 tok)",
            color: "#8b5cf6",
            detail: "Turn 1: Clarified Datasette's role as a Python/WASM backend rather than a JS map client; provided standalone Leaflet boilerplate with local `fetch()` integration and mapped out Datasette CLI / Datasette Lite alternatives."
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "16:37",
            end: "16:42",
            dur: "5m 21s",
            color: "#10b981",
            detail: "Turn 2 Review: Reported browser DOM choking under 8MB Sytral TCL Lyon transit GeoJSON (~15k stops) in Live Server, and hit sandbox/CORS limitations attempting local disk access via Datasette Lite."
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "16:42",
            end: "16:43",
            dur: "16.5s (4,228 tok)",
            color: "#8b5cf6",
            detail: "Turn 2: Diagnosed DOM node saturation from default SVG/image markers; refactored implementation to `L.circleMarker` on HTML5 Canvas via `preferCanvas: true`, detailed Leaflet.markercluster with `chunkedLoading`, and explained WASM disk I/O constraints."
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "16:51",
            end: "16:56",
            dur: "5m 05s",
            color: "#10b981",
            detail: "Turn 3 Briefing: Targeted sytral_tcl_sytral.tclarret.json; requested client-side stream progress toasts, hover JSON inspector HUD, automated column cardinality profiling, and companion line datasets."
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "16:56",
            end: "16:57",
            dur: "30.3s (5,716 tok)",
            color: "#8b5cf6",
            detail: "Turn 3: Implemented fetch streaming progress, latency benchmarks, rollover raw JSON HUD, in-browser property profiler (console.table), and linked DataGrandLyon polyline layer via 'desserte' joining."
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "17:13",
            end: "17:16",
            dur: "3m 26s",
            color: "#10b981",
            detail: "Turn 4 Review: Confirmed 19ms schema profile on 9,778 features; spec'd dynamic UI checkboxes to filter stops by tariff zone and color-coded CircleMarkers without UI lag."
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "17:16",
            end: "17:17",
            dur: "26.2s (4,021 tok)",
            color: "#8b5cf6",
            detail: "Turn 4: Built dynamic zone filter panel with natural-sorted checkboxes, reactive Leaflet GeoJSON layer re-filtering, zone color palette mapping, and a structured UI inspector with PMR/accessibility status pills."
          },
          {
            lane: "Human (Voice Spec & Test)",
            actor: "Bulany",
            start: "17:44",
            end: "17:49",
            dur: "4m 57s",
            color: "#10b981",
            detail: "Turn 5 Review: Diagnose tile rate-limiting ('API key required' across multi-tab live reloads), resolve initial zoom bounding to show full stop network, and request portfolio manifest compiler prompt."
          },
          {
            lane: "Gemini 3.8 Flash",
            actor: "Gemini 3.8 Flash",
            start: "17:49",
            end: "17:50",
            dur: "35.0s (5,088 tok)",
            color: "#8b5cf6",
            detail: "Turn 5: Replaced CARTO tiles with keyless ESRI Dark Canvas layer; added geoJsonLayer.getBounds() auto-fit on boot; generated conversation log and manifest meta-prompt."
          }
        ]
      }
    }
  ],
  archived: [
    { title: "France Trip 01", path: "./archive_2026_10_21/docs/france_trip_01.html" },
    { title: "Gemini Flights 04", path: "./archive_2026_10_21/docs/gemini_flights_04.html" },
    { title: "Gemini Globe 04", path: "./archive_2026_10_21/docs/gemini_globe_04.html" },
    { title: "Projection Lab", path: "./archive_2026_10_21/docs/projection.html" },
    { title: "R Gemini 01", path: "./archive_2026_10_21/docs/r_gemini_01.html" }
  ]
};