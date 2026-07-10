---
description: # Workflow: Media Synchronization (/sync-storage)
---



Este fluxo automatiza a sincronização de mídias locais com o Supabase Storage.

## Slash Command Mapeado

* **Comando:** `/sync-storage`

## Fluxo Passo a Passo

1. **Varredura Local:** Identificar novos arquivos adicionados nos diretórios `image/` e `music/`.
2. **Preparação de Metadados:** Limpar nomes de arquivos, padronizar extensões para minúsculas e calcular hashes de integridade.
3. **Upload via CLI/API:** Disparar o comando de upload para o bucket correspondente:

    ```bash
    supabase storage upload vine-assets ./image/[arquivo]
    ```

4. **Recuperação de URL:** Obter a URL pública do asset hospedado no Supabase.
5. **Gravação no Banco de Dados:** Inserir a relação do arquivo no banco PostgreSQL local/remoto utilizando transações seguras e respeitando o RLS.
6. **Confirmação:** Apresentar logs concisos indicando quais arquivos foram sincronizados com sucesso.
