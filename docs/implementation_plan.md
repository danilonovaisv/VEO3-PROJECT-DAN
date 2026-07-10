# 🎬 Organização Profissional do Projeto "Parabéns Vini — Nova Fase"

## Contexto

Projeto de geração de vídeo/Reel de aniversário para Vinicius Leal utilizando Google Flow + Veo 3. O vídeo é um mosaico animado de memórias de amizade em estilo 3D estilizado (feature-film look), com 8 cenas de 4 segundos cada (total 32s), formato 9:16.

### Discovery Completo — Assets Encontrados

| # | Arquivo Original | Tipo | Tamanho | Classificação |
|---|-----------------|------|---------|---------------|
| 1 | `image/vina.png` | PNG | 1.7 MB | **Mosaico principal** — Grid 4x3, 12 cenas 3D dos dois amigos |
| 2 | `image/vina.psd` | PSD | 112.6 MB | **Master editável** — Fonte Photoshop do mosaico (NÃO mover/alterar) |
| 3 | `image/vina3.jpg` | JPG | 2.5 MB | **Mosaico alternativo** — Grid 4x3 vertical, variações das cenas |
| 4 | `image/vine2.png` | PNG | 1.7 MB | **Mosaico variante** — Grid 3x3, cenas com roupas e fundos diferentes |
| 5 | `image/vine4.png` | PNG | 1.5 MB | **Mosaico variante** — Grid 3x3, mais cenas de lifestyle |
| 6 | `image/vine5.png` | PNG | 1.5 MB | **Mosaico variante** — Grid 3x3, cenas variadas (café, viagem, escritório) |
| 7 | `image/af4c7dc0...mp4` | MP4 | 9.9 MB | **Vídeo teste** — Geração prévia |
| 8 | `music/Vinaaaaa.wav` | WAV | 2.2 MB | **Trilha sonora** — Música Pop BR de aniversário |
| 9 | `roteiro/ROTEIRO-VINE.md` | MD | 4.3 KB | **Roteiro completo** — Letra + Storyboard + Prompts |
| 10 | `roteiro/prompt_veo3_...json` | JSON | 19.6 KB | **Prompts Veo3** — 8 cenas detalhadas, character lock, negative prompts |
| 11 | `roteiro/reels_roteiro.json` | JSON | 633 B | **Config auxiliar** — Reel alternativo (produto/garrafa) — NÃO RELACIONADO |
| 12 | `docs/IMG_0996.JPG` | JPG | 277 KB | **Ref. fotográfica** — Selfie Danilo (óculos, barba, blazer, rua) |
| 13 | `docs/IMG_1529.jpeg` | JPEG | 1.8 MB | **Ref. fotográfica** — Selfie Danilo + Vinicius juntos |
| 14 | `docs/IMG_3355.JPG` | JPG | 1.8 MB | **Ref. fotográfica** — Selfie noturna Danilo + Vinicius |
| 15 | `docs/IMG_6620.JPG` | JPG | 113 KB | **Ref. fotográfica** — Foto festa Danilo + Vinicius |
| 16 | `docs/2FD5F505...jpg` | JPG | 648 KB | **Ref. fotográfica** — Selfie noturna Danilo + Vinicius (bar) |
| 17 | `docs/904E5D91...jpg` | JPG | 980 KB | **Ref. fotográfica** — Vinicius sozinho (óculos, barba, bar) |
| 18 | `docs/AI_prompting_handbook...pdf` | PDF | 453 KB | **Documentação** — Handbook de prompting AI |
| 19 | `docs/Ai Promting Guide.pdf` | PDF | 33.5 MB | **Documentação** — Guia de prompting completo |
| 20 | `docs/HiggsfieldToolsGuide.pdf` | PDF | 14.7 MB | **Documentação** — Guia Higgsfield |
| 21 | `docs/Seedance 2.0 Handbook.pdf` | PDF | 11.4 MB | **Documentação** — Handbook Seedance |
| 22 | `output/old/reel_scene_1..8.mp4` | MP4 | 8x9.9 MB | **Saídas anteriores** — 8 cenas já geradas |
| 23 | `output/audit_logs.json` | JSON | 572 B | **Logs** — Audit de gerações |

### Personagens Identificados

**Character A — Danilo (o autor do projeto)**
- Cabelo castanho claro/warm, penteado para cima e para o lado
- Bigode neat castanho
- Sem óculos (nas versões 3D) / Óculos transparentes (fotos reais)
- Tatuagens nos braços
- Pele clara
- Build médio/slim

**Character B — Vinicius (aniversariante)**
- Cabelo escuro quase preto, sides mais curtos
- Barba curta escura + bigode
- Óculos retangulares/arredondados pretos
- Piercing nariz (fotos reais)
- Pele clara a média
- Build médio/slim

---

## Documentação Consultada via Context7

> [!NOTE]
> Toda a documentação foi consultada via MCP Context7 em tempo real:
> - **Google Flow API v1** (`/websites/useapi_net_api-google-flow-v1`) — Endpoints: `POST /videos`, `POST /videos/extend`, parâmetros `start_frame`, `end_frame`, `reference_images`, modelos `veo-3.1-quality`, `veo-3.1-fast`
> - **Veo 3 Master Prompting Guide** (`/snubroot/veo-3-prompting-guide`) — 8-component framework, character consistency template, camera movements, negative prompts, movement quality specs

---

## Proposed Changes

### 1. Nova Estrutura de Diretórios

```
project/
├── README.md
├── Workflow.md
├── Pipeline.md
├── StoryBoard.md
├── PromptGuide.md
├── AGENT/
│   └── orchestrator_config.json
├── CONFIG/
│   ├── project.json
│   ├── render.json
│   ├── camera_presets.json
│   ├── motion_presets.json
│   ├── negative_prompt.txt
│   └── validation_rules.json
├── CHARACTER/
│   ├── character_bible.json
│   ├── ref_danilo_01.jpg          ← docs/IMG_0996.JPG
│   ├── ref_danilo_02.jpg          ← docs/904E5D91...jpg
│   ├── ref_duo_01.jpeg            ← docs/IMG_1529.jpeg
│   ├── ref_duo_02.jpg             ← docs/IMG_3355.JPG
│   ├── ref_duo_03.jpg             ← docs/2FD5F505...jpg
│   └── ref_duo_04.jpg             ← docs/IMG_6620.JPG
├── ASSETS/
│   ├── mosaic_master.png          ← image/vina.png
│   ├── mosaic_master.psd          ← image/vina.psd (LINK, não mover)
│   ├── mosaic_vertical.jpg        ← image/vina3.jpg
│   ├── mosaic_variant_01.png      ← image/vine2.png
│   ├── mosaic_variant_02.png      ← image/vine4.png
│   ├── mosaic_variant_03.png      ← image/vine5.png
│   ├── test_video.mp4             ← image/af4c7dc0...mp4
│   └── soundtrack.wav             ← music/Vinaaaaa.wav
├── SCENES/
│   ├── scene01/                   (Mosaico — Slow Dolly In)
│   │   ├── first_frame.png
│   │   ├── last_frame.png
│   │   ├── prompt.json
│   │   ├── camera.json
│   │   ├── motion.json
│   │   ├── validation.json
│   │   └── notes.md
│   ├── scene02/                   (Close Amizade — Braço no ombro)
│   ├── scene03/                   (Cachorro — Golden Retriever)
│   ├── scene04/                   (Cozinhando — Farinha)
│   ├── scene05/                   (Celebração — Confetes)
│   ├── scene06/                   (Social — Ternos)
│   ├── scene07/                   (Emocional — Abraço/Lágrima)
│   └── scene08/                   (Final — Mosaico Vivo completo)
├── ROTEIRO/
│   ├── roteiro_original.md        ← roteiro/ROTEIRO-VINE.md
│   ├── prompts_veo3.json          ← roteiro/prompt_veo3_...json
│   └── reels_config_alt.json      ← roteiro/reels_roteiro.json
├── OUTPUT/
│   └── old/
│       └── reel_scene_1..8.mp4    ← mantidos como backup
├── POST/
│   └── post_production_notes.md
└── DOCS/
    ├── ai_prompting_handbook.pdf
    ├── ai_prompting_guide.pdf
    ├── higgsfield_tools_guide.pdf
    └── seedance_handbook.pdf
```

### 2. Arquivos de Configuração (CONFIG/)

#### [NEW] project.json
- Metadados completos do projeto: título, duração, formato 9:16, 1080x1920, 24fps
- Lista de 8 cenas com timecodes
- Modelo recomendado: `veo-3.1-quality` (first+last frame) com fallback para `veo-3.1-fast`
- Estratégia de consistência baseada no character consistency lock do roteiro

#### [NEW] render.json
- Resolução 1080x1920, 24fps, H.264/H.265
- Configurações de prompt adherence, creativity, motion intensity
- Seed strategy e retry strategy

#### [NEW] camera_presets.json
- 14 presets baseados na documentação Context7: Close Portrait, Medium Portrait, Wide Shot, Slow Dolly In, Slow Dolly Out, Orbit, Crane Up/Down, Whip Pan, Rack Focus, Steady Cam, Handheld Soft, Macro, Hero Shot

#### [NEW] motion_presets.json
- 13 presets: Idle, Breathing, Blinking, Laugh, Smile, Walking, Cooking, Hug, Celebration, Confetti, Puppy, Emotional, Business Pose

#### [NEW] negative_prompt.txt
- Negative prompt global expandido (35+ itens) baseado no universal negative prompt existente + itens da documentação Context7

#### [NEW] validation_rules.json
- 22 critérios de QA com thresholds de aprovação/reprovação

### 3. Character Bible (CHARACTER/)

#### [NEW] character_bible.json
- Descrições detalhadas de Character A (Danilo) e Character B (Vinicius)
- Atributos: face, hair, beard, glasses, body, tattoos, proportions
- Regras de identidade, wardrobe e performance extraídas do roteiro
- Mapeamento de todas as referências fotográficas

### 4. Scene Mapping (SCENES/)

Cada cena (01-08) terá seus arquivos preenchidos com dados do roteiro existente:

| Cena | First Frame (origem) | Tema | Camera Preset |
|------|---------------------|------|---------------|
| 01 | mosaic_master.png (inteiro) | Mosaico ganhando vida | Slow Dolly In |
| 02 | Crop do painel casual (mosaic) | Close amizade, braço no ombro | Medium Portrait + Push In |
| 03 | Crop do painel puppy (mosaic) | Cachorro golden retriever | Lateral Slide + Push In |
| 04 | Crop do painel cooking (mosaic) | Cozinhando, brincadeira de farinha | Arc Right + Crash Push |
| 05 | Crop do painel celebration (mosaic) | Confetes, pulo | Dolly Forward + Tilt Up |
| 06 | Crop do painel formal (mosaic) | Ternos elegantes | Slow Dolly In (Portrait) |
| 07 | Crop do painel emotional (mosaic) | Abraço emocional, lágrima | Intimate Push In (Handheld) |
| 08 | mosaic_master.png (inteiro) | Mosaico vivo completo | Super Dolly Out |

> [!IMPORTANT]
> **First/Last frames**: O roteiro especifica que frames devem ser **uploaded** individualmente. Os crops precisarão ser feitos manualmente do mosaico master. Por ora, `first_frame.png` e `last_frame.png` serão **placeholders simbólicos** (cópia do mosaico master) — as imagens reais de cada painel devem ser recortadas do PSD antes da geração.

### 5. Documentação (Root)

#### [NEW] README.md
- Overview do projeto, personagens, pipeline, instruções de uso

#### [NEW] Workflow.md
- Fluxo completo: Preparação → Cropping → Upload → Geração → QA → Post-Production

#### [NEW] Pipeline.md
- Pipeline técnico: Google Flow API endpoints, parâmetros, sequência de chamadas

#### [NEW] StoryBoard.md
- Storyboard visual com descrição de cada cena, timecodes, transições

#### [NEW] PromptGuide.md
- Guia de prompting Veo 3 baseado na documentação Context7 (8-component framework)

---

## Open Questions

> [!IMPORTANT]
> **Recorte de frames individuais**: O mosaico master (`vina.png`) contém todas as cenas numa grid. Para usar `start_frame` e `end_frame` na API Flow, cada cena precisa de frames individuais recortados. Devo criar um script de recorte automático ou você fará manualmente no Photoshop via `vina.psd`?

> [!IMPORTANT]
> **Arquivo `reels_roteiro.json`**: Este arquivo contém um roteiro completamente diferente (produto/garrafa com neon). Ele deve ser mantido no projeto reorganizado como referência alternativa, ou removido?

> [!IMPORTANT]
> **Vídeos antigos em `output/old/`**: Existem 8 vídeos pré-gerados (~9.9 MB cada). Devem ser mantidos como backup ou podem ser descartados?

---

## Verification Plan

### Automated Tests
```bash
# Verificar estrutura criada
find project/ -type f | sort

# Verificar que nenhum arquivo original foi alterado
md5sum image/* music/* roteiro/*

# Validar JSON syntax
for f in $(find project/ -name "*.json"); do python3 -c "import json; json.load(open('$f'))"; done
```

### Manual Verification
- ✔ Confirmar que todos os 23 assets originais foram mapeados
- ✔ Confirmar que nenhum conteúdo foi modificado
- ✔ Confirmar que Character Bible reflete as imagens analisadas
- ✔ Confirmar que Scene Mapping está alinhado com o roteiro
- ✔ Confirmar que configs estão preenchidos com valores válidos
