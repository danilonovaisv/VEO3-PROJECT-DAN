# 🗺️ Mapeamento de Assets por Cena (Scene Asset Mapping)

Este documento mapeia detalhadamente cada uma das 8 cenas aos seus respectivos arquivos de entrada, painéis e configurações de recorte do projeto **Parabéns Vini — Nova Fase**.

---

## 📋 Tabela de Mapeamento

| ID da Cena | Imagem de Origem | Uso da Imagem | Painel / Grid | Coordenadas do Crop (xmin, ymin, xmax, ymax) | Quadro Inicial | Quadro Final |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **scene01** | `image/vina3.jpg` | Imagem Completa | Mosaico Completo (2x5) | `[0.0, 0.0, 1.0, 1.0]` | `first_frame.png` | `last_frame.png` |
| **scene02** | `image/vine2.png` | Recorte do Painel | Coluna 1, Linha 1 | `[0.0, 0.0, 0.333333, 0.333333]` | `first_frame.png` | `last_frame.png` |
| **scene03** | `image/vine2.png` | Recorte do Painel | Coluna 1, Linha 2 | `[0.0, 0.333333, 0.333333, 0.666667]` | `first_frame.png` | `last_frame.png` |
| **scene04** | `image/vine2.png` | Recorte do Painel | Coluna 2, Linha 3 | `[0.333333, 0.666667, 0.666667, 1.0]` | `first_frame.png` | `last_frame.png` |
| **scene05** | `image/vine2.png` | Recorte do Painel | Coluna 3, Linha 2 | `[0.666667, 0.333333, 1.0, 0.666667]` | `first_frame.png` | `last_frame.png` |
| **scene06** | `image/vina3.jpg` | Recorte do Painel | Coluna 2, Linha 5 | `[0.5, 0.8, 1.0, 1.0]` | `first_frame.png` | `last_frame.png` |
| **scene07** | `image/vina3.jpg` | Recorte do Painel | Coluna 2, Linha 3 | `[0.5, 0.4, 1.0, 0.6]` | `first_frame.png` | `last_frame.png` |
| **scene08** | `image/vina3.jpg` | Imagem Completa | Mosaico Completo (2x5) | `[0.0, 0.0, 1.0, 1.0]` | `first_frame.png` | `last_frame.png` |

---

## 🎨 Especificações de Preparação de Assets
- **Resolução de Destino:** `1080x1920` (Vertical 9:16).
- **Consistência de Identidade:** Todos os recortes preservam os personagens originais descritos no Character Bible.
- **Evitação de Conflitos:** Cenas 2 a 7 isolam rigorosamente apenas o painel atribuído, removendo completamente quaisquer painéis vizinhos ou linhas de grade indesejadas.
