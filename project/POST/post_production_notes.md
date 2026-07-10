# 🎞️ Notas de Pós-Produção e Edição Final

> Diretrizes e especificações técnicas para a etapa de montagem, sincronização de áudio e renderização final do Reel.

---

## 🎵 1. Sincronização e Trilha Sonora

A trilha sonora principal é o arquivo `project/ASSETS/soundtrack.wav`. A montagem deve alinhar os pontos de corte visual com a cadência rítmica da música:

- **00:00 - 00:04 (Cena 01 - Intro)**: Entrada suave com fade-in de áudio e câmera lenta revelando o mosaico ganhando vida.
- **00:04 (Batida Forte / Início do Verso)**: Corte seco para a Cena 02.
- **00:16 (Início do Refrão)**: Transição de "Match Cut" da farinha da Cena 04 para os confetes da Cena 05. O pulo dos personagens deve atingir o ápice exatamente na primeira sílaba de *"Feliz aniversário!"*.
- **00:28 - 00:32 (Cena 08 - Clímax)**: Diminuição progressiva do volume da trilha (Fade Out de 2 segundos) terminando nas risadas finais dos amigos.

---

## 🎙️ 2. Voz (Voiceover / Emoção)

- Adicionar um pequeno filtro de voz (reverb suave e calor analógico) para a voz que recita as frases finais da homenagem.
- A voz deve ser posicionada no canal central de áudio, com volume ligeiramente acima da trilha musical nas Cenas 07 e 08 para destaque emocional.

---

## 🔤 3. Elementos de Texto (Titles / Motion Graphics)

Absolutamente nenhum texto deve ser gerado pelo modelo Veo 3 para evitar distorções de letras. Toda a tipografia deve ser adicionada no software de edição (Premiere, DaVinci Resolve ou CapCut):

- **Fonte Recomendada**: 'TT Norms Pro' ou 'Inter' (Bold / Semibold).
- **Estilo**: Texto branco simples com sombra suave, posicionado centralizado no terço inferior da tela.
- **Cena 08 (Mensagem de Fechamento)**:
  - Texto: *"Feliz aniversário, Vinicius Leal. Boa sorte em Goiânia! ❤️"*
  - Entrada: Fade-in suave de 1 segundo iniciando em `00:29`.
  - Saída: Fade-out junto com o vídeo em `00:32`.

---

## 🖥️ 4. Configurações de Exportação Final

| Parâmetro | Valor Recomendado |
|---|---|
| **Resolução** | 1080 × 1920 px (Vertical 9:16) |
| **FPS** | 24.00 fps |
| **Codec de Vídeo** | H.265 / HEVC (Main Profile, L5.1) |
| **Bitrate de Vídeo** | VBR 2-Pass, Target: 15 Mbps, Max: 20 Mbps |
| **Codec de Áudio** | AAC-LC, Stereo, 48 kHz, 320 kbps |
| **Color Space** | Rec. 709 / sRGB (Gamma 2.4) |
