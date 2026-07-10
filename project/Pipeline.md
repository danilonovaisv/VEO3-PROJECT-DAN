# ⚙️ Pipeline Técnico de Integração — Google Flow API & Veo 3

> Este documento descreve as especificações técnicas da API Google Flow (endpoints, payloads, parâmetros) e as diretrizes de pipeline utilizadas para a renderização automatizada e sequenciamento das cenas do projeto de aniversário "Parabéns Vini — Nova Fase".

---

## 📡 1. Endpoints do Pipeline

Todas as chamadas da API devem apontar para a URL base definida no arquivo `.env` do backend da aplicação.

### 1.1 — Geração de Vídeo (First-Frame para Last-Frame)
Gera um segmento inicial de 4 segundos utilizando duas imagens de referência como âncoras de consistência.

- **Endpoint**: `POST /v1/google-flow/videos`
- **Headers**:
  ```http
  Authorization: Bearer <API_KEY>
  Content-Type: application/json
  ```
- **Corpo da Requisição (Payload)**:
  ```json
  {
    "model": "veo-3.1-quality",
    "prompt": "A complete vertical 9:16 mosaic of colorful friendship memories...",
    "negative_prompt": "Apply the universal negative prompt...",
    "aspect_ratio": "9:16",
    "resolution": "1080x1920",
    "duration_seconds": 4,
    "fps": 24,
    "seed": 42,
    "prompt_adherence": 0.85,
    "motion_intensity": 0.5,
    "reference_images": {
      "start_frame": "https://supabase-storage.url/project/SCENES/scene01/first_frame.png",
      "end_frame": "https://supabase-storage.url/project/SCENES/scene01/last_frame.png"
    }
  }
  ```

### 1.2 — Extensão de Vídeo (Transition / Continuous Flow)
Caso seja necessário suavizar a transição entre cenas ou estender o tempo cênico, a API de extensão utiliza o último frame gerado de uma cena como ponto inicial da próxima.

- **Endpoint**: `POST /v1/google-flow/videos/extend`
- **Headers**:
  ```http
  Authorization: Bearer <API_KEY>
  Content-Type: application/json
  ```
- **Corpo da Requisição (Payload)**:
  ```json
  {
    "video_id": "video_job_abc123",
    "model": "veo-3.1-quality",
    "prompt": "The same characters laughing and transitioning to...",
    "duration_seconds": 2,
    "start_frame_source": "video_end_frame"
  }
  ```

---

## 🔄 2. Fluxo de Polling e Status do Job

As requisições na API Google Flow são assíncronas. O pipeline do backend deve consultar o endpoint de status até que a renderização seja finalizada.

### 2.1 — Resposta da Requisição Inicial (HTTP 202 Accepted)
```json
{
  "job_id": "job_veo3_987654321",
  "status": "queued",
  "created_at": "2026-07-10T21:35:00Z",
  "estimated_time_seconds": 120
}
```

### 2.2 — Loop de Polling (GET /v1/google-flow/jobs/:id)
O loop do backend consulta o status a cada **5 segundos**:

```
[Cliente] ────▶ Envia prompt e imagens ────▶ [Google Flow API] (Retorna job_id)
   │
   ├─► (A cada 5s) GET /jobs/:id ──► [Pendente/Processando...]
   │
   └─► GET /jobs/:id ──────────────► [Sucesso] (Retorna download_url)
```

#### Payload de Retorno (Sucesso):
```json
{
  "job_id": "job_veo3_987654321",
  "status": "success",
  "progress_percentage": 100,
  "output": {
    "video_url": "https://api.google-flow.com/outputs/scene01_render.mp4",
    "thumbnail_url": "https://api.google-flow.com/outputs/scene01_thumbnail.jpg",
    "duration_seconds": 4.0,
    "size_bytes": 9832512
  }
}
```

---

## 🛡️ 3. Estratégia de Fallback e Resiliência

Para maximizar a eficiência e garantir a entrega rápida sem quebras no render:

1. **Tentativas Automáticas (Retries)**:
   - Se o job falhar com erro interno da API (`Internal Error`), o pipeline tenta novamente até **3 vezes** utilizando a mesma configuração de `seed`.
   
2. **Fallback de Modelo**:
   - Se a renderização com `veo-3.1-quality` falhar persistentemente devido a timeouts ou limitação de taxa, o sistema altera automaticamente o modelo para `veo-3.1-fast` para uma geração rápida.
   - O payload de fallback ajusta o parâmetro `prompt_adherence` de `0.85` para `0.70` para acomodar a velocidade de inferência.

3. **Validação de Conteúdo (Safety Policy)**:
   - Caso o job falhe no filtro de segurança (`safety_blocked`), o sistema alerta o usuário e sugere alterações nas roupas/expressões descritas no `character_bible.json` ou suavização no prompt principal.

---

## 💾 4. Download e Sincronização Local/Supabase

Após a conclusão com sucesso do vídeo:
1. O backend realiza o download do arquivo `.mp4` temporário da Google Flow.
2. O arquivo é salvo no diretório físico do projeto em `project/OUTPUT/sceneNN_vXX.mp4`.
3. O metadado é registrado na tabela do banco de dados `public.media_assets` do Supabase para auditoria.

```sql
INSERT INTO public.media_assets (scene_id, file_path, status, duration, render_model)
VALUES ('scene01', 'project/OUTPUT/scene01_v01.mp4', 'COMPLETED', 4.0, 'veo-3.1-quality');
```
