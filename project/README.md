# 🎬 Parabéns Vini — Nova Fase

> *Um vídeo de aniversário artístico gerado por IA para Vinicius Leal, celebrando amizade e uma nova etapa em Goiânia.*

---

## 📋 Visão Geral

| Propriedade | Valor |
|---|---|
| **Formato** | Instagram Reel — 9:16 vertical |
| **Resolução** | 1080 × 1920 px |
| **FPS** | 24 fps |
| **Duração** | 32 segundos (8 cenas × 4s) |
| **Estilo** | 3D estilizado premium — animação estilo filme, memórias cartoon de amizade |
| **Tecnologia** | Google Flow API + Veo 3 (first/last frame anchors) |
| **Modelos** | `veo-3.1-quality` / `veo-3.1-fast` |
| **Música** | Pop brasileiro — `Vinaaaaa.wav` |

---

## 🎭 Personagens

### Character A — Danilo
O melhor amigo que organiza a homenagem. Presente em todas as cenas como companheiro de aventuras, risadas e momentos emocionantes. Aparência, roupas e expressões definidas no **Character Bible** (`CHARACTER/character_bible.json`).

### Character B — Vinicius (Vini)
O aniversariante que está de mudança para Goiânia. Protagonista emocional do vídeo — cada cena celebra um aspecto da amizade entre os dois. Referências visuais e guia de consistência no **Character Bible**.

---

## 🎞️ Resumo das 8 Cenas

| # | Tempo | Título | Descrição |
|---|---|---|---|
| 01 | 0–4s | **Mosaic Awakens** | Dolly in lento, personagens respiram, piscam e sorriem |
| 02 | 4–8s | **Close Friendship** | Braços um no ombro do outro, risadas, olham para a câmera |
| 03 | 8–12s | **Puppy Scene** | Segurando filhote de golden retriever, carinho, sorrisos |
| 04 | 12–16s | **Cooking** | Mexendo massa, brincadeira com farinha, gargalhadas |
| 05 | 16–20s | **Celebration** | Confete, pulo sincronizado, roupas de festa |
| 06 | 20–24s | **Formal / Social** | Ternos elegantes, sorrisos compostos a orgulhosos |
| 07 | 24–28s | **Emotional** | Expressões ternas, abraço lateral, lágrima enxugada |
| 08 | 28–32s | **Living Mosaic Finale** | Todas as memórias vivas, grand dolly out, fade |

---

## 📂 Estrutura do Projeto

```
project/
│
├── 📄 README.md                    ← Este arquivo
├── 📄 Workflow.md                  ← Fluxo de trabalho completo
├── 📄 Pipeline.md                  ← Pipeline técnico da API
├── 📄 StoryBoard.md                ← Storyboard visual das 8 cenas
├── 📄 PromptGuide.md               ← Guia de prompts para Veo 3
│
├── ⚙️ CONFIG/
│   ├── project.json                ← Configurações gerais do projeto
│   ├── render.json                 ← Configurações de renderização
│   ├── camera_presets.json         ← Presets de câmera reutilizáveis
│   ├── motion_presets.json         ← Presets de movimento dos personagens
│   ├── negative_prompt.txt         ← Prompt negativo global
│   └── validation_rules.json       ← Regras de validação de qualidade
│
├── 🎭 CHARACTER/
│   ├── character_bible.json        ← Bíblia dos personagens (aparência, roupas, emoções)
│   └── *.png / *.jpg               ← Imagens de referência dos personagens
│
├── 🎨 ASSETS/
│   ├── *.png                       ← Imagens do mosaico master
│   ├── Vinaaaaa.wav                ← Trilha sonora (pop brasileiro)
│   └── *.mp4                       ← Vídeos de teste / referência
│
├── 🎬 SCENES/
│   ├── scene01/                    ← Cena 1: Mosaic Awakens
│   │   ├── prompt.json             ← Prompt completo da cena
│   │   ├── camera.json             ← Movimentação de câmera
│   │   ├── motion.json             ← Movimentação dos personagens
│   │   ├── validation.json         ← Critérios de validação específicos
│   │   ├── notes.md                ← Notas e observações da cena
│   │   ├── first_frame.png         ← Frame âncora inicial
│   │   └── last_frame.png          ← Frame âncora final
│   ├── scene02/                    ← Cena 2: Close Friendship
│   ├── scene03/                    ← Cena 3: Puppy Scene
│   ├── scene04/                    ← Cena 4: Cooking
│   ├── scene05/                    ← Cena 5: Celebration
│   ├── scene06/                    ← Cena 6: Formal / Social
│   ├── scene07/                    ← Cena 7: Emotional
│   └── scene08/                    ← Cena 8: Living Mosaic Finale
│
├── 📜 ROTEIRO/
│   └── *.md / *.txt                ← Roteiros originais e rascunhos
│
├── 📦 OUTPUT/
│   └── old/                        ← Gerações anteriores (histórico)
│
├── 🎞️ POST/
│   └── post_production_notes.md    ← Notas de pós-produção
│
└── 📚 DOCS/
    └── *.pdf                       ← Documentação em PDF
```

---

## 🚀 Quick Start — Como Usar Este Projeto

### 1. Pré-requisitos

| Requisito | Detalhes |
|---|---|
| **Conta Google Flow** | Acesso ativo à plataforma Google Flow |
| **API Key** | Chave de API com permissão para endpoints de vídeo |
| **Créditos Veo 3** | Créditos suficientes para ~40-80 gerações (conta regenerações) |
| **Editor de Vídeo** | DaVinci Resolve, Premiere Pro ou CapCut para pós-produção |
| **Editor de Imagem** | Photoshop ou GIMP para recortar frames do mosaico PSD |
| **FFmpeg** | Para concatenação e encoding final via CLI (opcional) |

### 2. Preparação

```bash
# 1. Verifique se todos os assets estão presentes
ls -la ASSETS/
ls -la CHARACTER/

# 2. Confirme os frames de cada cena
for i in $(seq -w 1 8); do
  echo "--- scene$i ---"
  ls SCENES/scene$i/first_frame.png SCENES/scene$i/last_frame.png
done

# 3. Valide o character_bible.json
cat CHARACTER/character_bible.json | python3 -m json.tool
```

### 3. Geração Cena por Cena

```bash
# Para cada cena, envie o prompt com first/last frame
# Veja Pipeline.md para comandos curl completos

# Exemplo rápido para scene01:
curl -X POST https://api.google-flow.com/v1/google-flow/videos \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d @SCENES/scene01/prompt.json
```

### 4. Validação e QA

Após cada geração, valide contra `CONFIG/validation_rules.json`:
- ✅ Consistência dos personagens
- ✅ Movimento de câmera correto
- ✅ Enquadramento 9:16
- ✅ Duração de 4 segundos
- ✅ Sem artefatos visuais

### 5. Pós-Produção

Consulte `POST/post_production_notes.md` e `Workflow.md` para o fluxo completo.

---

## 📛 Convenções de Nomenclatura

| Tipo | Formato | Exemplo |
|---|---|---|
| **Diretórios de cena** | `sceneNN` | `scene01`, `scene08` |
| **Frames âncora** | `first_frame.png` / `last_frame.png` | — |
| **Prompts** | `prompt.json` | — |
| **Outputs gerados** | `sceneNN_vXX.mp4` | `scene01_v03.mp4` |
| **Output final** | `final_reel_YYYY-MM-DD.mp4` | `final_reel_2026-07-10.mp4` |
| **Assets de referência** | Descritivo em snake_case | `danilo_front_ref.png` |

---

## 🔄 Resumo do Workflow de Geração

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Preparação │ ──▶ │   Cropping   │ ──▶ │   Upload     │
│  de Assets  │     │  dos Frames  │     │  na Flow     │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                                              ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    Export    │ ◀── │   Pós-Prod   │ ◀── │   Geração    │
│    Final    │     │  Música+Texto│     │  Cena a Cena │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                                         ┌────┴────┐
                                         │   QA    │
                                         │Validação│
                                         └────┬────┘
                                              │
                                         (Se falhar)
                                              │
                                         ┌────┴────┐
                                         │  Ajustar │
                                         │ Seed/    │
                                         │ Prompt   │
                                         └─────────┘
```

---

## 🎵 Notas de Pós-Produção

- **Música**: A trilha `Vinaaaaa.wav` é adicionada em pós-produção — as cenas são geradas sem áudio final
- **Vocais**: Overlay de voz sincronizado com as cenas emocionais (cenas 7–8)
- **Texto Final**: Card com a mensagem *"Feliz aniversário, Vinicius Leal. Boa sorte em Goiânia! ❤️"* sobreposto na cena 8
- **Cortes**: Sincronizados com as batidas da música para fluidez rítmica
- **Codec Final**: H.265 (HEVC) para qualidade máxima com tamanho otimizado

---

## 🏆 Créditos

| Papel | Nome |
|---|---|
| **Direção Criativa & Produção** | Danilo Novais |
| **Homenageado** | Vinicius Leal |
| **Geração de Vídeo** | Google Veo 3 via Flow API |
| **Trilha Sonora** | `Vinaaaaa.wav` — Pop Brasileiro |
| **Pós-Produção** | Danilo Novais |
| **Orquestração AI** | GhostCommander / Antigravity IDE |

---

## 📖 Documentação Relacionada

- [Workflow.md](./Workflow.md) — Fluxo de trabalho completo passo a passo
- [Pipeline.md](./Pipeline.md) — Pipeline técnico com exemplos de API
- [StoryBoard.md](./StoryBoard.md) — Storyboard visual das 8 cenas
- [PromptGuide.md](./PromptGuide.md) — Guia completo de prompts para Veo 3
- [POST/post_production_notes.md](./POST/post_production_notes.md) — Notas de pós-produção

---

> *"Não se vê o design. Mas ele vê você."* — Ghost System 👻

**Última atualização**: Julho 2026
