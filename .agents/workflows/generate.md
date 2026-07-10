---
description: # Workflow: Video/Image Generation (/generate)
---



Este fluxo automatiza a geração de mídia utilizando o Higgsfield CLI com base nas instruções da skill `higgsfield-cli-orchestration`.

## Slash Command Mapeado

* **Comando:** `/generate`

## Fluxo Passo a Passo

1. **Briefing do Usuário:** Solicitar os detalhes da cena, o estilo desejado (ex: fotorrealismo, anime) e a proporção de tela (16:9, 9:16).
2. **Escolha do Modelo:**
    * Se for vídeo de alta fidelidade: usar `seedance_2_0`.
    * Se for imagem promocional: usar `gpt_image_2`.
    * Se for personagem consistente: usar `nano_banana_2` com referência ID de Face.
3. **Montagem do Comando:** Estruturar a linha de comando incluindo as flags de aspect ratio, qualidade, resolução e o crucial `--wait`.
4. **Execução e Captura:** Disparar o comando no terminal. Aguardar a execução bloqueante e capturar a URL final.
5. **Output Visual:** Mostrar o link do render e salvar uma cópia metadada no histórico do projeto.
6. **Erro / Fallback:** Caso falhe, rotear para o workflow `/debug-mode`.
