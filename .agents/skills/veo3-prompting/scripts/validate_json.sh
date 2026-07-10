#!/bin/bash
# Script de validação de schemas de roteiro JSON do VEO3

FILE=$1
if [ -z "$FILE" ]; then
  echo "Erro: Forneça o caminho do arquivo JSON. Uso: validate_json.sh [caminho]"
  exit 1
fi

if [ ! -f "$FILE" ]; then
  echo "Erro: Arquivo '$FILE' não encontrado."
  exit 1
fi

echo "Iniciando validação de: $FILE"

# Validação básica usando python para verificar sintaxe JSON e chaves necessárias
python3 -c "
import json, sys
try:
    with open('$FILE', 'r') as f:
        data = json.load(f)
    if 'veo3_config' not in data:
        print('Erro: Chave veo3_config não encontrada.')
        sys.exit(1)
    config = data['veo3_config']
    if 'aspect_ratio' not in config:
        print('Erro: Chave aspect_ratio não encontrada.')
        sys.exit(1)
    if config['aspect_ratio'] != '9:16':
        print('Erro: aspect_ratio incorreto. Deve ser 9:16.')
        sys.exit(1)
    if 'scenes' not in config or not isinstance(config['scenes'], list):
        print('Erro: A chave scenes deve ser uma lista de cenas.')
        sys.exit(1)
    print('Sintaxe e estrutura do JSON VEO3 válidas!')
    sys.exit(0)
except Exception as e:
    print(f'Erro de validação: {str(e)}')
    sys.exit(1)
"
exit $?
