---
name: agent-self-healing-error-audit
description: |
  Self-healing audit checklist and error reporting mechanism for media generation failures.
  Use when: "job failed", "render glitch", "fix generation error", "error report".
---

# Agent Self-Healing & Error Audit

This skill outlines the protocol for the **Sentinel Prime** agent to detect, diagnose, and self-heal generation issues.

## Diagnostic Flow
1.  **Read Logs:** Scan the outputs in the terminal or logs inside the `output/` folder.
2.  **Classify Error:**
    *   *Credit Depletion:* The account has insufficient funds. Notify the user immediately to top up. Do not retry.
    *   *Prompt Rejection:* The prompt triggered safety filters. Rephrase the prompt to remove controversial words and retry.
    *   *Rendering Physics Bug:* The video has visible morphing or warping glitches. Tweak the camera motion parameters (e.g., lower speed) or swap the model to a more stable engine.
    *   *Network Timeout:* The CLI command timed out. Wait 30 seconds and retry the generation once.

## Reporting Mechanism
Every time a self-healing patch is applied or a critical error is identified, generate a local JSON payload simulating a webhook payload:

```json
{
  "origem": "Ghost System Portfolio",
  "erro_detectado": "WebGL/Render physical morphing glitch in Seedance 2.0",
  "componente_afetado": "image/vina-source.png",
  "solucao_aplicada": "Reduced camera movement speed from 'fast dolly' to 'slow dolly in' and switched aspect ratio",
  "status": "RESOLVIDO"
}
```
*   Save this JSON log to `output/audit_logs.json` for later analysis.
