# 🔄 Workflow — Parabéns Vini | Nova Fase

> Documento completo do fluxo de trabalho para a produção do vídeo de aniversário usando Google Veo 3.

---

## 📊 Visão Geral do Fluxo

```
 FASE 1          FASE 2         FASE 3         FASE 4
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│Preparação│──▶│ Cropping  │──▶│  Upload   │──▶│ Geração  │
│          │   │           │   │           │   │          │
└──────────┘   └──────────┘   └──────────┘   └────┬─────┘
                                                   │
                                              ┌────▼─────┐
 FASE 8          FASE 7         FASE 6        │  FASE 5   │
┌──────────┐   ┌──────────┐   ┌──────────┐   │    QA     │
│  Export   │◀──│Pós-Prod  │◀──│Regeneração│◀──│ Validação │
│          │   │           │   │(se neces.)│   │          │
└──────────┘   └──────────┘   └──────────┘   └──────────┘
```

---

## 📌 Índice

1. [Fase 1 — Preparação](#fase-1--preparação)
2. [Fase 2 — Cropping dos Frames](#fase-2--cropping-dos-frames)
3. [Fase 3 — Upload na Plataforma](#fase-3--upload-na-plataforma)
4. [Fase 4 — Geração Cena por Cena](#fase-4--geração-cena-por-cena)
5. [Fase 5 — QA e Validação](#fase-5--qa-e-validação)
6. [Fase 6 — Regeneração (Se Necessário)](#fase-6--regeneração-se-necessário)
7. [Fase 7 — Pós-Produção](#fase-7--pós-produção)
8. [Fase 8 — Export Final](#fase-8--export-final)

---

## Fase 1 — Preparação

### 🎯 Objetivo
Garantir que todos os assets, configurações e referências estejam prontos antes de iniciar a geração.

### ✅ Checklist de Preparação

#### 1.1 — Assets Visuais
- [ ] Mosaico master (PSD) disponível em `ASSETS/`
- [ ] Imagens de referência dos personagens em `CHARACTER/`
- [ ] Trilha sonora `Vinaaaaa.wav` presente em `ASSETS/`

#### 1.2 — Character Bible
- [ ] `CHARACTER/character_bible.json` preenchido e validado
- [ ] Descrição de aparência do Danilo (Character A) completa
- [ ] Descrição de aparência do Vinicius (Character B) completa
- [ ] Roupas por cena definidas (casual, festa, formal, etc.)
- [ ] Expressões emocionais mapeadas por cena

#### 1.3 — Configurações
- [ ] `CONFIG/project.json` — configurações gerais validadas
- [ ] `CONFIG/render.json` — resolução 1080×1920, 24fps, H.265
- [ ] `CONFIG/camera_presets.json` — presets de câmera definidos
- [ ] `CONFIG/motion_presets.json` — presets de movimento definidos
- [ ] `CONFIG/negative_prompt.txt` — prompt negativo global revisado
- [ ] `CONFIG/validation_rules.json` — critérios de qualidade definidos

#### 1.4 — API e Credenciais
- [ ] Conta Google Flow ativa
- [ ] API Key configurada e testada
- [ ] Créditos Veo 3 suficientes (mínimo ~50 créditos recomendados)
- [ ] Endpoint testado com um ping de health check

#### 1.5 — Prompts
- [ ] `prompt.json` criado para cada cena (`SCENES/scene01..08/`)
- [ ] Cada prompt revisado contra o Character Bible
- [ ] Prompt negativo incorporado em cada request

### 🔍 Verificação Rápida via Terminal

```bash
# Verificar estrutura completa do projeto
echo "=== Verificando Assets ==="
ls -la ASSETS/Vinaaaaa.wav
ls -la ASSETS/*.png

echo "=== Verificando Character Bible ==="
python3 -c "import json; json.load(open('CHARACTER/character_bible.json')); print('✅ character_bible.json válido')"

echo "=== Verificando Configs ==="
for f in project.json render.json camera_presets.json motion_presets.json validation_rules.json; do
  python3 -c "import json; json.load(open('CONFIG/$f')); print('✅ $f válido')"
done

echo "=== Verificando Cenas ==="
for i in $(seq -w 1 8); do
  echo "--- scene$i ---"
  [ -f "SCENES/scene$i/prompt.json" ] && echo "  ✅ prompt.json" || echo "  ❌ prompt.json FALTANDO"
  [ -f "SCENES/scene$i/first_frame.png" ] && echo "  ✅ first_frame.png" || echo "  ❌ first_frame.png FALTANDO"
  [ -f "SCENES/scene$i/last_frame.png" ] && echo "  ✅ last_frame.png" || echo "  ❌ last_frame.png FALTANDO"
done
```

---

## Fase 2 — Cropping dos Frames

### 🎯 Objetivo
Extrair os first frames e last frames individuais de cada cena a partir do mosaico master (PSD).

### 📐 Processo de Cropping

#### 2.1 — Preparação do Mosaico

O mosaico master é um arquivo PSD contendo todas as cenas organizadas em grid. Cada célula do grid representa um momento-chave da cena.

```
┌──────┬──────┬──────┬──────┐
│ S01  │ S02  │ S03  │ S04  │
│first │first │first │first │
├──────┼──────┼──────┼──────┤
│ S01  │ S02  │ S03  │ S04  │
│last  │last  │last  │last  │
├──────┼──────┼──────┼──────┤
│ S05  │ S06  │ S07  │ S08  │
│first │first │first │first │
├──────┼──────┼──────┼──────┤
│ S05  │ S06  │ S07  │ S08  │
│last  │last  │last  │last  │
└──────┴──────┴──────┴──────┘
```

#### 2.2 — Especificações de Corte

| Propriedade | Valor |
|---|---|
| **Aspect Ratio** | 9:16 (vertical) |
| **Resolução de export** | 1080 × 1920 px |
| **Formato** | PNG (sem compressão com perdas) |
| **Color Profile** | sRGB |
| **Bit Depth** | 8-bit |

#### 2.3 — Passos no Photoshop

1. Abra o mosaico master PSD
2. Para cada cena (01 a 08):
   a. Selecione a área do **first frame** com a ferramenta de seleção retangular
   b. Copie para um novo documento (Ctrl/Cmd + N → Colar)
   c. Redimensione para exatamente **1080 × 1920 px**
   d. Salve como PNG: `SCENES/sceneNN/first_frame.png`
   e. Repita para o **last frame**
   f. Salve como PNG: `SCENES/sceneNN/last_frame.png`
3. Verifique que cada arquivo tem exatamente 1080×1920

#### 2.4 — Verificação Automatizada

```bash
# Verificar dimensões de todos os frames
for i in $(seq -w 1 8); do
  for frame in first_frame.png last_frame.png; do
    dims=$(sips -g pixelWidth -g pixelHeight "SCENES/scene$i/$frame" 2>/dev/null | grep pixel | awk '{print $2}')
    w=$(echo "$dims" | head -1)
    h=$(echo "$dims" | tail -1)
    if [ "$w" = "1080" ] && [ "$h" = "1920" ]; then
      echo "✅ scene$i/$frame — ${w}x${h}"
    else
      echo "❌ scene$i/$frame — ${w}x${h} (esperado 1080x1920)"
    fi
  done
done
```

### ⚠️ Dicas Importantes

- **Nunca use JPEG** para os frames âncora — a compressão com perdas pode afetar a geração
- **Mantenha consistência de cor** — use o mesmo color profile (sRGB) em todos os frames
- **Verifique os rostos** — os frames devem mostrar claramente os rostos dos personagens para a IA manter consistência
- **Evite texto nos frames** — texto renderizado nos frames pode confundir a geração

---

## Fase 3 — Upload na Plataforma

### 🎯 Objetivo
Carregar os first/last frames na plataforma Google Flow para uso na geração de vídeo.

### 📤 Processo de Upload

#### 3.1 — Via API (Recomendado)

Os frames são enviados diretamente no payload JSON como URLs ou base64. Consulte `Pipeline.md` para detalhes técnicos completos.

```bash
# Converter frame para base64 (se necessário)
base64 -i SCENES/scene01/first_frame.png -o /tmp/scene01_first.b64
```

#### 3.2 — Via Interface Web (Alternativa)

1. Acesse a plataforma Google Flow
2. Navegue até o projeto ou crie um novo
3. Faça upload de cada par de frames (first + last) para a cena correspondente
4. Anote os IDs/URLs retornados para uso no `prompt.json`

### 📋 Registro de Upload

Mantenha um log dos uploads para rastreabilidade:

| Cena | First Frame | Last Frame | Status |
|---|---|---|---|
| scene01 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene02 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene03 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene04 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene05 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene06 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene07 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |
| scene08 | `first_frame.png` | `last_frame.png` | ⬜ Pendente |

---

## Fase 4 — Geração Cena por Cena

### 🎯 Objetivo
Gerar cada cena de 4 segundos individualmente usando a API Google Flow com Veo 3.

### 🎬 Ordem de Geração Recomendada

A ordem de geração é estratégica — começar pelas cenas mais simples permite calibrar o processo:

```
PRIORIDADE 1 (Mais simples — calibração):
  └── Scene 01: Mosaic Awakens (movimento sutil, pouca ação)
  └── Scene 06: Formal/Social (poses mais estáticas)

PRIORIDADE 2 (Complexidade média):
  └── Scene 02: Close Friendship (interação entre personagens)
  └── Scene 07: Emotional (expressões faciais sutis)

PRIORIDADE 3 (Mais complexas):
  └── Scene 03: Puppy Scene (animal + personagens)
  └── Scene 04: Cooking (objetos + interação)

PRIORIDADE 4 (Máxima complexidade):
  └── Scene 05: Celebration (confete + pulo + múltiplos elementos)
  └── Scene 08: Living Mosaic Finale (composição complexa + fade)
```

### ⚙️ Parâmetros de Geração por Cena

Para cada cena, o payload segue o formato:

```json
{
  "prompt": "<prompt completo da cena>",
  "model": "veo-3.1-quality",
  "start_frame": "<URL ou base64 do first_frame>",
  "end_frame": "<URL ou base64 do last_frame>",
  "reference_images": ["<URL do character ref>"],
  "count": 1,
  "seed": 42
}
```

### 📊 Tracking de Geração

| Cena | Modelo | Seed | Tentativa | Status | mediaGenerationId |
|---|---|---|---|---|---|
| 01 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 02 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 03 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 04 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 05 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 06 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 07 | veo-3.1-quality | 42 | 1 | ⬜ | — |
| 08 | veo-3.1-quality | 42 | 1 | ⬜ | — |

### 💡 Dicas de Geração

- **Comece com `veo-3.1-fast`** para testes rápidos, depois mude para `veo-3.1-quality` para a versão final
- **Use seeds fixas** para reprodutibilidade — se uma geração ficou boa, anote a seed
- **Gere `count: 2`** para ter opções de escolha sem gastar muitos créditos
- **Espere o cooldown** entre requisições para evitar rate limiting
- **Salve o `mediaGenerationId`** — ele é necessário para usar o endpoint de extensão

---

## Fase 5 — QA e Validação

### 🎯 Objetivo
Verificar cada cena gerada contra os critérios de qualidade definidos em `CONFIG/validation_rules.json`.

### ✅ Critérios de Validação

#### 5.1 — Consistência de Personagens

| Critério | Verificação |
|---|---|
| Rosto do Danilo | Reconhecível e consistente com Character Bible |
| Rosto do Vinicius | Reconhecível e consistente com Character Bible |
| Roupas | Corretas para a cena específica |
| Proporções corporais | Naturais e consistentes entre cenas |
| Tom de pele | Constante ao longo de todas as cenas |

#### 5.2 — Qualidade Técnica

| Critério | Verificação |
|---|---|
| Resolução | 1080 × 1920 px |
| Aspect Ratio | 9:16 (vertical) |
| FPS | 24 fps |
| Duração | ~4 segundos (96 frames ± 2) |
| Artefatos visuais | Nenhum glitch, distorção ou flickering |
| Mãos/Dedos | Anatomia correta (comum falhar em IA) |
| Olhos | Sem cross-eye, sem olhos vazios |

#### 5.3 — Direção Artística

| Critério | Verificação |
|---|---|
| Câmera | Movimento correto (dolly, orbit, etc.) |
| Iluminação | Consistente com a cena e estilo |
| Estilo 3D | Premium, cartoon-style, feature-film quality |
| Emoção | Tom emocional correto para a cena |
| Composição | Elementos bem enquadrados no formato vertical |

### 📝 Template de Avaliação por Cena

```markdown
## Avaliação — Scene XX

**Data**: YYYY-MM-DD
**Versão**: vXX
**Seed**: XX
**Modelo**: veo-3.1-quality

### Personagens
- [ ] Danilo reconhecível: SIM / NÃO
- [ ] Vinicius reconhecível: SIM / NÃO
- [ ] Roupas corretas: SIM / NÃO
- [ ] Mãos/dedos OK: SIM / NÃO

### Técnico
- [ ] Resolução correta: SIM / NÃO
- [ ] Duração ~4s: SIM / NÃO
- [ ] Sem artefatos: SIM / NÃO
- [ ] FPS correto: SIM / NÃO

### Artístico
- [ ] Câmera correta: SIM / NÃO
- [ ] Estilo consistente: SIM / NÃO
- [ ] Emoção adequada: SIM / NÃO

### Veredicto
- [ ] ✅ APROVADO — seguir para pós-produção
- [ ] ⚠️ ACEITÁVEL — pode ser usado, mas não ideal
- [ ] ❌ REPROVADO — necessita regeneração

**Notas**: ___________________
```

### 🌳 Árvore de Decisão de Validação

```
Cena Gerada
    │
    ├── Personagens reconhecíveis? ──── NÃO ──▶ REPROVAR → Fase 6
    │         │
    │        SIM
    │         │
    ├── Mãos/dedos corretos? ──── NÃO ──▶ Avaliar gravidade
    │         │                              │
    │        SIM                        Grave? → REPROVAR
    │         │                        Menor? → ACEITÁVEL
    │         │
    ├── Sem artefatos visuais? ──── NÃO ──▶ REPROVAR → Fase 6
    │         │
    │        SIM
    │         │
    ├── Câmera/movimento correto? ──── NÃO ──▶ REPROVAR → Fase 6
    │         │
    │        SIM
    │         │
    ├── Emoção/estilo adequado? ──── NÃO ──▶ Ajustar prompt → Fase 6
    │         │
    │        SIM
    │         │
    └── ✅ APROVADO
```

---

## Fase 6 — Regeneração (Se Necessário)

### 🎯 Objetivo
Corrigir cenas que falharam na validação, ajustando parâmetros para obter melhor resultado.

### 🔄 Estratégias de Correção

#### 6.1 — Problemas e Soluções

| Problema | Solução |
|---|---|
| **Personagem irreconhecível** | Adicionar mais referências, reforçar descrição no prompt |
| **Mãos deformadas** | Adicionar ao prompt negativo: "deformed hands, extra fingers" |
| **Artefatos visuais** | Trocar seed, reduzir complexidade do prompt |
| **Movimento de câmera errado** | Simplificar instrução de câmera, ser mais explícito |
| **Duração incorreta** | Verificar parâmetro de duração na API |
| **Estilo inconsistente** | Reforçar "premium stylized 3D animated feature-film" no prompt |
| **Iluminação errada** | Especificar condição de luz explicitamente |
| **Emoção inadequada** | Detalhar expressão facial e linguagem corporal |

#### 6.2 — Estratégia de Seed

```
Seed original: 42
  │
  ├── Falhou? → Tentar seed 43
  │                │
  │                ├── Falhou? → Tentar seed 100
  │                │                │
  │                │                ├── Falhou? → Revisar prompt
  │                │                │                │
  │                │                │                └── Novo prompt → Seed 42 novamente
  │                │                │
  │                │                └── Sucesso ✅
  │                │
  │                └── Sucesso ✅
  │
  └── Sucesso ✅
```

#### 6.3 — Limite de Tentativas

| Tentativa | Ação |
|---|---|
| 1ª | Geração original com seed padrão |
| 2ª | Trocar seed (+1) |
| 3ª | Trocar seed (valor aleatório) |
| 4ª | Revisar e ajustar prompt |
| 5ª | Simplificar prompt + nova seed |
| 6ª+ | Reavaliar first/last frames — possivelmente recortar novamente |

### ⚠️ Regras de Regeneração

- **Máximo de 5 tentativas** por cena antes de escalar para revisão de frames
- **Documente cada tentativa** no `SCENES/sceneNN/notes.md`
- **Nunca delete** gerações anteriores — mova para `OUTPUT/old/`
- **Compare versões** lado a lado antes de decidir
- **Considere `veo-3.1-fast`** para iterações rápidas de teste

---

## Fase 7 — Pós-Produção

### 🎯 Objetivo
Montar o vídeo final juntando todas as 8 cenas, adicionando música, vocais e texto.

### 🎬 Sequência de Pós-Produção

#### 7.1 — Importação e Organização

1. Importe todas as 8 cenas aprovadas no editor de vídeo (DaVinci Resolve / Premiere Pro)
2. Organize na timeline em ordem: scene01 → scene08
3. Importe a trilha `Vinaaaaa.wav`
4. Importe as fontes e assets gráficos para o title card

#### 7.2 — Edição e Cortes

1. **Alinhe os cortes** entre cenas com as batidas da música
2. **Ajuste duração** se necessário (trim sutil nos pontos de corte)
3. **Adicione transições** suaves entre cenas (cross dissolve de ~0.3s)
4. **Verifique continuidade** de cor e estilo entre cenas adjacentes

#### 7.3 — Música e Áudio

1. Sincronize `Vinaaaaa.wav` com o início da timeline
2. Ajuste volume — a música deve ser envolvente mas não dominar
3. Adicione vocais/narração se aplicável
4. Aplique fade-in nos primeiros 0.5s
5. Aplique fade-out nos últimos 1.5s

#### 7.4 — Title Card Final

1. Na cena 08, nos últimos 2-3 segundos, sobreponha o texto:
   > **"Feliz aniversário, Vinicius Leal.**
   > **Boa sorte em Goiânia! ❤️"**
2. Fonte: elegante, legível, branca com sombra sutil
3. Animação: fade-in suave (0.5s)
4. Posição: centro da tela, terço inferior ou central

#### 7.5 — Color Grading

1. Aplique LUT/grade consistente em todas as cenas
2. Verifique que as cores do estilo 3D ficam vibrantes mas naturais
3. Ajuste saturação, contraste e brilho individualmente se necessário
4. Mantenha tons quentes para reforçar a sensação de amizade e carinho

### 📋 Checklist de Pós-Produção

- [ ] 8 cenas importadas e ordenadas
- [ ] Cortes sincronizados com a música
- [ ] Transições suaves entre cenas
- [ ] Música `Vinaaaaa.wav` sincronizada
- [ ] Volume da música equilibrado
- [ ] Vocais/narração adicionados (se aplicável)
- [ ] Fade-in no início
- [ ] Fade-out no final
- [ ] Title card com texto de parabéns
- [ ] Color grading aplicado
- [ ] Revisão completa do vídeo do início ao fim

---

## Fase 8 — Export Final

### 🎯 Objetivo
Renderizar o vídeo final pronto para publicação no Instagram.

### ⚙️ Configurações de Export

| Propriedade | Valor |
|---|---|
| **Codec** | H.265 (HEVC) |
| **Resolução** | 1080 × 1920 px |
| **FPS** | 24 fps |
| **Aspect Ratio** | 9:16 |
| **Bitrate** | 15-20 Mbps (CBR ou VBR high) |
| **Áudio Codec** | AAC |
| **Áudio Bitrate** | 320 kbps |
| **Áudio Sample Rate** | 48000 Hz |
| **Container** | .mp4 |
| **Duração** | ~32 segundos |
| **Tamanho Estimado** | ~60-80 MB |

### 📤 Export via FFmpeg (Alternativa)

```bash
# Concatenar cenas e adicionar música
ffmpeg -f concat -safe 0 -i scenes_list.txt \
  -i ASSETS/Vinaaaaa.wav \
  -c:v libx265 -preset slow -crf 18 \
  -c:a aac -b:a 320k -ar 48000 \
  -vf "scale=1080:1920" \
  -shortest \
  -movflags +faststart \
  OUTPUT/final_reel_$(date +%Y-%m-%d).mp4
```

### 🔍 Verificação Final

```bash
# Verificar specs do arquivo final
ffprobe -v quiet -print_format json -show_streams OUTPUT/final_reel_*.mp4
```

| Verificação | Esperado |
|---|---|
| Resolução | 1080×1920 |
| Codec vídeo | HEVC/H.265 |
| FPS | 24 |
| Duração | ~32s |
| Codec áudio | AAC |
| Tamanho | < 100 MB |

### 📱 Requisitos do Instagram Reels

| Propriedade | Requisito Instagram |
|---|---|
| Duração máxima | 90 segundos ✅ (nosso: 32s) |
| Aspect ratio | 9:16 ✅ |
| Resolução mínima | 720×1280 ✅ (nosso: 1080×1920) |
| Formato | .mp4 ✅ |
| Tamanho máximo | 4 GB ✅ |

### 🎉 Entrega

1. Revise o vídeo final uma última vez
2. Salve o arquivo em `OUTPUT/final_reel_YYYY-MM-DD.mp4`
3. Faça backup em cloud storage
4. Publique no Instagram como Reel
5. Envie diretamente para o Vinicius! 🎂

---

## 📊 Estimativa de Tempo por Fase

| Fase | Tempo Estimado | Dependência |
|---|---|---|
| 1. Preparação | 1-2 horas | — |
| 2. Cropping | 30-45 min | Fase 1 |
| 3. Upload | 15-30 min | Fase 2 |
| 4. Geração | 2-4 horas | Fase 3 |
| 5. QA/Validação | 30-60 min | Fase 4 |
| 6. Regeneração | 1-3 horas (se necessário) | Fase 5 |
| 7. Pós-Produção | 2-3 horas | Fase 5/6 |
| 8. Export | 15-30 min | Fase 7 |
| **Total estimado** | **7-14 horas** | — |

---

> 💡 **Dica Final**: Documente tudo. Cada decisão, cada seed que funcionou, cada ajuste de prompt. Isso facilita enormemente regenerações futuras e serve de referência para novos projetos.

---

*Última atualização: Julho 2026*
