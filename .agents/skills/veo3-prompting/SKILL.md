---
name: veo3-prompting
description: Use para formatar prompts JSON avançados para a API VEO3.
---

# Diretrizes de Prompt VEO3

Este documento fornece as diretrizes para a estruturação de prompts JSON enviados para a API do VEO3.

## Padrões de Resolução e Viewport
1.  **Resolução Editorial:** Sempre defina parâmetros que exijam alta fidelidade de detalhes e iluminação de estúdio no renderizador (ex: texturas de luxo, rim light, alta nitidez).
2.  **Instagram Reels (9:16):** Formate a viewport e o aspect ratio estritamente para `9:16` para manter a conformidade do layout vertical do Reels.
3.  **Validação Estruturada:** Antes de submeter qualquer payload de cena à API, execute o validador JSON executando o script correspondente:
    ```bash
    bash .agents/skills/veo3-prompting/scripts/validate_json.sh [caminho_do_roteiro.json]
    ```

## Exemplo de Payload JSON VEO3
```json
{
  "veo3_config": {
    "aspect_ratio": "9:16",
    "resolution": "1080p",
    "lighting": "studio softbox, rim light, volumetric lighting",
    "camera_motion": "slow dolly in, shallow depth of field",
    "scenes": [
      {
        "id": 1,
        "prompt": "Macro shot of a luxury product in dark backgrounds, elegant dynamic reflections.",
        "duration_seconds": 5
      }
    ]
  }
}
```
