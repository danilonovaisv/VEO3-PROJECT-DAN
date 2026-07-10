# Conventions - VINE (Higgsfield AI Workspace)

Este documento detalha as convenções de estilo, prompts, nomenclatura de assets e desenvolvimento no projeto **VINE**.

## 1. Convenções de Prompting (Generative Media)
*   **Parâmetros de Câmera:** Sempre utilize terminologia de direção técnica de câmera. Exemplos: `slow dolly in`, `crane shot`, `crash zoom`, `shallow depth of field`, `pan left`.
*   **Aspect Ratios Suportados:**
    *   `16:9` (Paisagem para TV e YouTube)
    *   `9:16` (Vertical para TikTok, Instagram Reels e YouTube Shorts)
    *   `1:1` / `4:3` (Formatos de postagem em feed)
*   **Iluminação e Textura:** Especifique as condições de luz de estúdio. Exemplo: `studio softbox`, `high contrast`, `rim light`, `cinematic lighting`, `highly realistic textures`.
*   **Zero Placeholders:** Nunca envie prompts contendo termos de fallback. Os prompts devem descrever precisamente a cena baseados no briefing.

## 2. Nomenclatura de Arquivos e Organização
*   **Imagens Base:** Devem ser salvas no diretório `image/` utilizando nomes descritivos em minúsculo e hífens (ex: `vina-source-face.png`).
*   **Áudios de Lipsync/Trilhas:** Devem ser salvos no diretório `music/` em formato `.wav` ou `.mp3` (ex: `vina-speech-v1.wav`).
*   **Mídias Finais:** Os outputs exportados devem seguir o padrão `output/job_[job-id]_[model-name].mp4`.

## 3. Padrões de Integração Tecnológica
*   **Supabase:** Todas as chamadas para o banco de dados devem respeitar as políticas de Row Level Security (RLS) habilitadas. Nunca bypassar políticas RLS para operações de client ou scripts locais não-autorizados.
*   **Higgsfield CLI:** Toda chamada de geração de vídeo que demande bloqueio imediato do terminal deve incluir a flag `--wait` de forma explícita.
