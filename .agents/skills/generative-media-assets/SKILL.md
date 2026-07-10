---
name: generative-media-assets
description: |
  Guidelines for validating, processing, and maintaining integrity of local media assets.
  Use when: "process video", "compress image", "check media integrity", "file formats".
---

# Generative Media Assets Integrity

This skill defines instructions for managing static assets and generated files in `image/`, `music/`, and `output/`.

## Quality & Codec Specifications
1.  **Images (`image/`):**
    *   Formats allowed: `PNG`, `JPEG`.
    *   Resolution target: 2K or 4K.
    *   Use cases: Mockups of products or Face IDs for character consistency (`higgsfield-soul-id`).
2.  **Audio (`music/`):**
    *   Formats allowed: `WAV` (PCM 16-bit, 44.1kHz or 48kHz is preferred for Lipsync compatibility).
    *   Do not compress with lossy encoders before submission, as it degrades the quality of lipsync mapping.
3.  **Video (`output/`):**
    *   Format target: `MP4` with `H.264` codec.
    *   Aspect ratios must match the project standards: `16:9` (horizontal) or `9:16` (vertical).

## Assets Audit Checklist
*   Verify that files are not corrupt before uploading.
*   Ensure that every asset in `output/` has a corresponding registry entry in the Supabase database.
*   Never commit massive binaries (>10MB) directly to git; rely on the `.gitignore` setup and use Supabase for hosting.
