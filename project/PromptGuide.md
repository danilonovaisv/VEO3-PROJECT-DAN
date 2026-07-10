# ✍️ Guia de Prompting Veo 3 — Framework de 8 Componentes

> Diretrizes e melhores práticas para elaboração de prompts de alta fidelidade visual, focados em manter a consistência de personagens (character lock) e movimentos de câmera controlados no Google Veo 3.

---

## 📐 1. O Framework de 8 Componentes

Cada prompt de cena do projeto deve ser estruturado seguindo esta sequência lógica de 8 componentes para garantir que o modelo de difusão interprete corretamente todos os aspectos cênicos:

| # | Componente | Descrição | Exemplo no Projeto |
|---|---|---|---|
| **1** | **Formato & Proporção** | Especificar o enquadramento logo no início | `A vertical 9:16 cinematic video...` |
| **2** | **Estilo Visual** | Definir a estética e renderização do vídeo | `...stylized 3D animated film look, Pixar-style rendering...` |
| **3** | **Sujeitos & Consistência** | Descrever fisicamente os personagens de forma fixa | `...featuring the same two friends defined in the character lock...` |
| **4** | **Ação & Movimento** | Detalhar a dinâmica corporal e facial sem exageros | `...Character A gently pats the puppy while Character B smiles...` |
| **5** | **Cenário & Atmosfera** | Elementos de fundo, cores dominantes e partículas | `...against a warm peach bedroom background with floating dust particles...` |
| **6** | **Câmera & Lente** | Movimento de câmera, distância focal e profundidade de campo | `...camera performs a slow dolly in with shallow depth of field...` |
| **7** | **Iluminação** | Direcionamento e temperatura da luz | `...soft golden hour key light and warm rim lighting...` |
| **8** | **Áudio / SFX** | Efeitos sonoros sutis (foley) gerados pelo modelo | `...soft puppy panting and distant room tone when audio is supported.` |

---

## 🎭 2. Consistência de Personagem (Character Lock)

Para manter a identidade visual de **Danilo (Character A)** e **Vinicius (Character B)** idêntica ao longo de todas as 8 cenas, suas características físicas devem ser descritas de forma consistente nos prompts:

### Regras de Descrição Física:
* **Danilo (Character A)**:
  * *"Stylized 3D animated man, warm brown hair styled upward and to the side, neat brown mustache, fair skin, slim build, no glasses."*
* **Vinicius (Character B)**:
  * *"Stylized 3D animated man, dark black hair with shorter sides, short black beard and mustache, wearing black rectangular glasses, fair-to-medium skin, slim build."*

---

## 🚫 3. Prompt Negativo Global e Controle de Artefatos

O prompt negativo expandido deve ser anexado a todas as requisições para evitar distorções anatômicas, flutuação de estilo e textos indesejados.

### Prompt Negativo Recomendado (`project/CONFIG/negative_prompt.txt`):
```text
photorealistic, real life footage, flat 2D vector, sketch, watercolor, malformed hands, extra fingers, fused fingers, distorted facial features, warping faces, disappearing glasses, changing shirt patterns mid-scene, aggressive mouth distortion, laughing with open throat, floating objects, background morphing, text overlays, captions, watermarks, signatures, bad anatomy, extra limbs, jerky camera shakes, low resolution, compression artifacts.
```

---

## 📝 4. Exemplo de Template de Prompt de Cena

Use este template para novas cenas ou ajustes de regeneração:

```text
A vertical 9:16 stylized 3D animated video in a premium [ESTILO_RENDER]. 
The same two friends [DANILO_DESC] and [VINI_DESC] are in a [CENARIO_DESC]. 
They perform a controlled [PRESET_MOVIMENTO] where [DETALHE_DA_ACAO]. 
The camera executes a smooth [PRESET_CAMERA] from [POSICAO_INICIAL] to [POSICAO_FINAL] with [PROFUNDIDADE_CAMPO]. 
The scene is lit by [TIPO_DE_LUZ], casting soft shadows. 
Include [PARTICULAS_OU_ELEMENTOS] and [SFX_DESEJADO] when audio is supported. 
No text, no letters, no logos, and no speech.
```
