# Project Context - VINE (Higgsfield AI Workspace)

Este documento descreve o mapa estrutural, visão de produto e arquitetura técnica do projeto **VINE**.

## 1. Visão Geral
O projeto **VINE** é um ambiente de produção de mídia generativa profissional e orquestração de campanhas comerciais, estruturado em torno do ecossistema do **Higgsfield AI**. Ele fornece as bases para criar e gerenciar anúncios (Ads), criativos de redes sociais e websites interativos que usam esses ativos.

## 2. Arquitetura do Repositório
*   `image/`: Imagens estáticas originais de produtos, mockups ou rostos para consistência de identidade (ex: `vina.png`, `vine2.png`), e outputs gerados localmente.
*   `music/`: Arquivos de áudio originais (ex: `Vinaaaaa.wav`) para dublagem, efeitos sonoros (foley), lipsync ou trilha de fundo.
*   `output/`: Diretório de saída final de mídias processadas.
*   `docs/`: Manuais oficiais em PDF para modelos generativos e prompts específicos.
*   `.agents/`: Pasta de controle cognitivo da IDE contendo as skills, workflows e perfis dos agentes (Swarm).
*   `.context/`: Contém este documento e as convenções do time de desenvolvimento.
*   `install.sh`: Script instalador do Higgsfield CLI.

## 3. Fluxo de Trabalho Generativo
A geração de mídias segue um pipeline estrito:
1.  **Ingestão de Ativos Base:** Carregamento de imagens do produto ou faces de referência em `image/`.
2.  **Sincronização:** Sincronização com o Supabase Storage para gerar URLs públicas seguras.
3.  **Orquestração Higgsfield:** Execução de chamadas do Higgsfield CLI (`higgsfield generate create`) baseadas em parâmetros cinematográficos refinados.
4.  **Auto-Recuperação:** Varredura automática de falhas de física ou timeouts via Sentinel Prime.
5.  **Output e Consumo:** Exportação para `output/` e integração no website SSR (React 19 + TanStack Start).
