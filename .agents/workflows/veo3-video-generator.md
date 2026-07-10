---
description: VEO3 Video Generation & Orchestration Workflow for Instagram Reels
---

## VEO3 Video Generation & Orchestration Workflow for Instagram Reels

# target_stack_summary

Next.js App Router (under src/app), React, TypeScript, and Tailwind CSS for the orchestration interface, integrated with Google Gemini VEO 3 API for video generation. Firebase Hosting is designated as the deployment target. Media assets and JSON payloads are strictly mapped to local source-of-truth directories: image/, roteiro/, music/, and output/.

# invoque o agente '.agents/agents/veo3-orchestrator.md'

# USE AS SKILLS: `.agents/skills/veo3-prompting`, `.agents/skills/video-generation`, `.agents/skills/veo-3-image-to-video`, `.agents/skills/veo3-1-first-last-frame-to-video` e '.agents/skills/veo3-1-extend-video'

# antigravity_execution_steps

1. Initiate the new project scaffold by triggering the /create workflow command in Google Antigravity to establish the base Next.js App Router architecture.

2. Inspect the repository environment, package manager, and package.json to infer validation scripts, ensuring all technical capabilities and dependencies (e.g., Google Cloud SDKs) are validated before any execution begins.

3. Verify the existence and structure of the project source of truth paths (image/ for reference images, roteiro/ for JSON prompts, music/ for audio tracks, and output/ for final videos).

4. Generate implementation_plan.md outlining the architecture-level steps for the VEO 3 API integration, alongside task.md to define the exact sequence of parsing, API calls, and file-saving operations.

5. Implement the orchestration logic within server-side components and Next.js Route Handlers to isolate the VEO 3 API calls and secret management from the React client boundary.

6. Parse the JSON prompts located in the roteiro/ path, map the corresponding visual assets from the image/ path and audio assets from the music/ path, and structure the data payloads for the VEO 3 API handoff.

7. Execute the VEO 3 API generation loops for all scenes, enforcing high-resolution editorial render quality and a 9:16 portrait viewport specific to Instagram Reels.

8. Stitch and save the generated video scenes autonomously into the output/ directory as structured delivery data for final agent handoff.

9. Execute all required project scripts inferred from package.json (build, lint, TypeScript checks) to ensure the Next.js scaffold maintains architectural integrity and strict type safety.

# verification_and_artifacts

1. Output the implementation_plan.md and task.md artifacts to document the VEO 3 integration architecture and the step-by-step agent workflow.
2. Provide comprehensive terminal logs demonstrating the successful execution of JSON parsing, VEO 3 API payload submissions, and the writing of final media files to the output/ directory.
3. Capture browser screenshots of the Next.js execution interface (if a UI was scaffolded) to confirm operational status and Tailwind CSS styling consistency.
4. Generate a Full Verification Artifact explicitly confirming that the final videos exhibit high-resolution editorial quality, respect the Instagram Reels aspect ratio, match the JSON prompt directives, and that the project passes all TypeScript, linting, and build validation checks.
