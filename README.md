# renault-design

Atlas de Interface: catálogo de conceitos de interface para sites, em um HTML autocontido que roda local (`atlas.html`).

## Estrutura
- `conceitos/<categoria>/<id>.json`: um registro por conceito (fonte da verdade)
- `schemas/registro.schema.json` e `schemas/taxonomia.json`: modelo do registro e categorias
- `fontes/fontes-prioritarias.csv`: fontes de referência, com alertas de licença
- `docs/banco/`: material original da pesquisa (proposta, prompt, schema inicial)
- `scripts/validar.mjs`: valida ids, categorias e relações
- `scripts/gerar.mjs`: valida e gera `atlas.html` (catálogo embutido, sem CDN)

## Uso
```bash
node scripts/validar.mjs
node scripts/gerar.mjs
```

## Estado
179 conceitos: 120 do PDF-base (`origem: pdf-base`) e 59 lacunas da pesquisa (`origem: banco-lacuna`), todos rascunho, exceto `voltar-ao-topo` (camada A, com propriedades editáveis). Meta v1: ~300.
