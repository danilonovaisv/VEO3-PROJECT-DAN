---
description: Workflow para orquestração e geração de Reels via VEO3.
---

# Workflow: Generate Reels (/generate-reels)

Este fluxo automatiza a leitura do roteiro, formatação dos prompts e submissão de jobs para a API do VEO3.

## Slash Command Mapeado
*   **Comando:** `/generate-reels`

## Fluxo de Execução
1.  **Leitura do Roteiro:** O `@veo3-orchestrator` lê o arquivo de roteiro JSON localizado em `roteiro/` usando o conector `local-fs/read`.
2.  **Validação Estrutural:** O `@veo3-orchestrator` invoca o validador `bash .agents/skills/veo3-prompting/scripts/validate_json.sh` sobre o arquivo JSON.
3.  **Enriquecimento de Prompt:** O `@prompt-engineer` é acionado para converter os dados brutos de cena em prompts altamente descritivos e compatíveis com a estética vertical do Instagram Reels (9:16).
4.  **Revisão Humana:** O `@veo3-orchestrator` solicita aprovação explícita do usuário (`ASK`) exibindo o payload final.
5.  **Geração e Download:** O `@veo3-orchestrator` submete o job para o conector `veo3-api/generate` e aguarda a conclusão da renderização.
6.  **Gerenciamento Física/Arquivos:** O `@media-manager` faz o download do vídeo gerado e o salva em `output/` aplicando as políticas de não-sobrescrita.
7.  **Atualização da UI:** O `@frontend-architect` atualiza o dashboard Next.js para exibir o novo vídeo na galeria local.
