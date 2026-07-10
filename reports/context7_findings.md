# 📊 Context7 Findings: Google Flow & Veo 3 API

Este documento consolida as descobertas obtidas a partir da documentação mais recente do Google Flow e Google Veo 3 via MCP Context7.

---

## 📡 1. Modelos e Endpoints Suportados

- **Modelo Principal:** `veo3-1-first-last-frame-to-video` (especializado em interpolação temporal de alta fidelidade entre quadros âncoras).
- **Modelo de Fallback:** `veo-3` ou `veo-3.1-fast` (adequado para geração rápida se houver limite de cota ou instabilidade).
- **Parâmetros Oficiais Suportados:**
  - `prompt`: String descrevendo a ação desejada.
  - `negative_prompt`: String descrevendo artefatos e elementos a serem evitados.
  - `first_frame_url`: URL pública do quadro inicial.
  - `last_frame_url`: URL pública do quadro final.
  - `duration`: Inteiro ou string representando a duração (`4` ou `4s`).
  - `aspect_ratio`: Proporção do vídeo, obrigatoriamente `9:16` para Reels verticais.
  - `resolution`: Resolução de saída, recomendada `1080p` (`1080x1920` vertical).
  - `generate_audio`: Boleano para gerar áudio ambiente sincronizado.

---

## 🎬 2. Interpolação e Evitação de Vídeos Estáticos

- **O Problema da Imagem Estática:** Enviar frames idênticos (`first_frame.png` e `last_frame.png`) faz com que o modelo interprete a cena como estática, gerando apenas zoom digital ou movimentos de câmera de baixo custo, sem ação física real dos sujeitos.
- **Interpolação Ativa:** Os quadros inicial e final devem ter mudanças claras de pose, expressão e elementos ambientais. O modelo preencherá os quadros intermediários gerando um movimento contínuo e realista.
- **Termos de Prompt Recomendados:**
  - `continuous visible character animation`
  - `clear progression of action`
  - `natural body motion`
  - `animated hands and facial expressions`
  - `the subjects must not remain frozen`
  - `not a still image`
  - `motion must occur throughout the clip`

---

## 🛡️ 3. Fallback de Modelo e Resiliência

- Se a inferência com `veo3-1-first-last-frame-to-video` falhar persistentemente devido a erros internos, o pipeline altera o modelo para `veo3-1-text-to-video` ou `veo-3.1-fast` usando apenas o `first_frame_url` como referência de imagem para manter a consistência de identidade.
