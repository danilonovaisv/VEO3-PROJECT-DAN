---
description: # Workflow: Diagnostic & Healing (/debug-mode)
---



Este fluxo é acionado para diagnosticar erros no processo de geração de mídias e restabelecer o ambiente generativo.

## Slash Command Mapeado

* **Comando:** `/debug-mode`

## Fluxo Passo a Passo

1. **Varredura de Logs:** Acessar logs de execução recente do Higgsfield CLI e arquivos na pasta `output/`.
2. **Identificação da Falha:** Executar a lógica de diagnóstico da skill `agent-self-healing-error-audit` para isolar falhas físicas, limitações de créditos ou rejeições de prompt.
3. **Auto-Recuperação (Self-Healing):**
    * *Falha física:* Alterar os parâmetros e ressubmeter.
    * *Falha de prompt:* Filtrar palavras sensíveis e ressubmeter.
    * *Erro de conexão:* Testar a conectividade MCP com o comando `higgsfield account status` e tentar reautenticar se expirado.
4. **Emissão de Relatório:** Gerar o log JSON formatado do Sentinel Prime e salvá-lo em `output/audit_logs.json`.
5. **Notificação:** Avisar o agente Antigravity sobre a resolução da falha.
