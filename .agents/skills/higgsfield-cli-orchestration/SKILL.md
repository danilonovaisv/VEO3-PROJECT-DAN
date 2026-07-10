---
name: higgsfield-cli-orchestration
description: |
  Advanced Higgsfield CLI command wrapper for concurrency management, retries, and job status tracking.
  Use when: "run video generation", "higgsfield job", "check render status", "parameter tuning".
---

# Higgsfield CLI Orchestration

This skill abstracts interactions with the Higgsfield CLI (`higgsfield` or `hf`). It governs job submission, parameter mapping, and failure recovery.

## CLI Execution Guide
1.  **Job Creation:** Initiate generation using `higgsfield generate create [model_name]`.
    *   **Crucial Rule:** Always pass the `--wait` flag. This avoids the manual polling loop by blocking the terminal execution until the job completes and returns the final asset URL.
    *   *Example:*
        ```bash
        higgsfield generate create seedance_2_0 \
          --prompt "slow dolly in on a perfume bottle, rim light, 4k" \
          --aspect_ratio 16:9 \
          --wait
        ```
2.  **Model Routing Rules:**
    *   For general high-fidelity images: use `gpt_image_2`.
    *   For high-fidelity cinematic video (4-15s): use `seedance_2_0`.
    *   For character-driven illustrations: use `nano_banana_2`.
    *   For e-commerce / ads (with avatars/lipsync): use `marketing_studio` or `lipsync_studio`.
3.  **Concurrency & Queues:** If submitting multiple generations, batch them sequentially rather than running parallel commands, as it optimizes credit consumption and avoids rate limits.

## Retries & Fallback Strategy
*   If a job returns `Status: Failed`, inspect the error message.
*   If the failure is due to a transient issue (timeout or rendering glitch), retry the command exactly once.
*   If the failure persists, fall back to a less demanding model (e.g., from `seedance_2_0` to `kling3_0`).
