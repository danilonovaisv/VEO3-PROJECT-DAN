# Media Policy & Security Guidelines - VEO3 Project

Este documento define as regras de acesso e manipulação de arquivos físicos no workspace do VEO3.

## Regras de Leitura e Escrita de Mídia
*   **ALLOW (Leitura):** Os agentes têm permissão para ler arquivos contidos nos seguintes diretórios de entrada:
    *   `image/` (Imagens de referência e assets)
    *   `roteiro/` (JSON com instruções de cenas)
    *   `music/` (Arquivos de áudio para lipsync ou música de fundo)
*   **ALLOW (Escrita):** Gravação de novos arquivos de mídia e renders finais é permitida **estritamente** sob o diretório:
    *   `output/`
*   **DENY (Deleção/Modificação):**
    *   É expressamente proibido que agentes deletem ou alterem arquivos fonte nos diretórios `image/`, `roteiro/` ou `music/`.
    *   Comandos destrutivos como `rm -rf` ou exclusões de diretórios principais estão sob política de bloqueio absoluto (`DENY`).
